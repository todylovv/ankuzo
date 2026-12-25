export type SpeechRules = {
  enabled: boolean;
  showCounter: boolean;
  threshold: number;
  windowSeconds: number;
  cooldownSeconds: number;
  durationSeconds: number;
};

export type SpeechEvent = { id: string; at: number; words: string[]; added: number };

export type SpeechState = {
  count: number;
  rules: SpeechRules;
  events: SpeechEvent[];
  active: boolean;
  processing: boolean;
  health: { ready: boolean; failed: boolean; model?: string };
  lastText: string;
  lastMetrics: { audioMs: number; processingMs: number; corrections?: { heard: string; corrected: string }[] } | null;
};

export type SpeechSnapshot = {
  state: SpeechState | null;
  status: string;
  statusError: boolean;
  ruleFeedback: { text: string; error: boolean };
  link: { url: string; feedback: string; error: boolean; manual: boolean };
  resetConfirm: boolean;
  resetFeedback: { text: string; error: boolean };
  devices: { value: string; label: string }[];
  selectedDevice: string;
  sessionActive: boolean;
  connecting: boolean;
  stopping: boolean;
};

export class SpeechError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export class SpeechController {
  private listeners = new Set<() => void>();
  private snapshot: SpeechSnapshot;
  private state: SpeechState | null = null;
  private statusText = "Микрофон выключен. Звук не отправляется.";
  private statusError = false;
  private ruleFeedback = { text: "", error: false };
  private link = { url: "", feedback: "", error: false, manual: false };
  private resetConfirm = false;
  private resetFeedback = { text: "", error: false };
  private devices: { value: string; label: string }[] = [{ value: "", label: "Микрофон по умолчанию" }];
  private selectedDevice = "";
  private session = "";
  private connecting = false;
  private stopping = false;
  private ruleBusy = false;
  private resetBusy = false;
  private generation = 0;
  private pollGeneration = 0;
  private level = 0;
  private stream: MediaStream | undefined;
  private context: AudioContext | undefined;
  private source: MediaStreamAudioSourceNode | undefined;
  private worklet: AudioWorkletNode | undefined;
  private gain: GainNode | undefined;
  private heartbeat: number | undefined;
  private packets: { samples: Int16Array; offset: number }[] = [];
  private pre: { samples: Int16Array; offset: number }[] = [];
  private silence = 0;
  private voiced = 0;
  private sequence = 0;
  private queue: { body: ArrayBuffer; offset: number; sequence: number }[] = [];
  private sending = false;
  private pollTimer = 0;
  private started = false;

  constructor() {
    this.snapshot = this.build();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = () => this.snapshot;

  private build(): SpeechSnapshot {
    return {
      state: this.state,
      status: this.statusText,
      statusError: this.statusError,
      ruleFeedback: { ...this.ruleFeedback },
      link: { ...this.link },
      resetConfirm: this.resetConfirm,
      resetFeedback: { ...this.resetFeedback },
      devices: this.devices,
      selectedDevice: this.selectedDevice,
      sessionActive: Boolean(this.session),
      connecting: this.connecting,
      stopping: this.stopping,
    };
  }

  private emit() {
    this.snapshot = this.build();
    for (const listener of this.listeners) listener();
  }

  private setStatus(text: string, error = false) {
    this.statusText = text;
    this.statusError = error;
    this.emit();
  }

  getLevel() {
    return this.level;
  }

  setSelectedDevice(value: string) {
    this.selectedDevice = value;
    this.emit();
  }

  private async request<T = Record<string, any>>(
    route: string,
    { body, headers = {}, method, timeout = 6000, raw = false }: { body?: unknown; headers?: Record<string, string>; method?: string; timeout?: number; raw?: boolean } = {},
  ): Promise<T> {
    const verb = method || (body === undefined ? "GET" : "POST");
    let response: Response;
    try {
      response = await fetch(new URL(route, new URL(".", location.href)), {
        method: verb,
        cache: "no-store",
        signal: AbortSignal.timeout(timeout),
        headers: {
          ...(verb === "POST" ? { "X-Ankuzo-Control": "1", "Content-Type": raw ? "application/octet-stream" : "application/json" } : {}),
          ...headers,
        },
        ...(body !== undefined ? { body: raw ? (body as BodyInit) : JSON.stringify(body) } : {}),
      });
    } catch (error) {
      const name = error instanceof Error ? error.name : "";
      if (["TypeError", "TimeoutError", "AbortError"].includes(name)) throw new Error("Нет ответа от сервера. Проверь соединение и повтори.");
      throw error;
    }
    let result: Record<string, unknown>;
    try {
      result = (await response.json()) as Record<string, unknown>;
    } catch {
      throw new Error("Не удалось прочитать ответ сервера. Обнови пульт.");
    }
    if (!response.ok) {
      const failure = new SpeechError(response.status, (result.error as string) || "Нет доступа. Обнови пульт и войди заново.");
      throw failure;
    }
    return result as T;
  }

  private readable(error: unknown) {
    if (error instanceof SpeechError) return error.message;
    const name = error instanceof Error ? error.name : "";
    return ["TypeError", "TimeoutError", "AbortError"].includes(name)
      ? "Нет ответа от сервера. Проверь соединение и повтори."
      : error instanceof Error
        ? error.message
        : String(error);
  }

  private render(next: SpeechState) {
    this.state = next;
    if (!this.session && !this.connecting && !this.stopping && !this.statusError) {
      const text = next.active ? "Микрофон подключён в другой вкладке." : "Микрофон выключен. Звук не отправляется.";
      this.statusText = text;
    }
    this.emit();
  }

  async loadDevices() {
    try {
      if (!navigator.mediaDevices?.enumerateDevices) return;
      const list = (await navigator.mediaDevices.enumerateDevices()).filter((device) => device.kind === "audioinput");
      const options = [{ value: "", label: "Микрофон по умолчанию" }];
      list.forEach((device, index) => {
        if (device.deviceId) options.push({ value: device.deviceId, label: device.label || `Микрофон ${index + 1}` });
      });
      this.devices = options;
      if (!options.some((option) => option.value === this.selectedDevice)) this.selectedDevice = "";
      this.emit();
    } catch {
      this.setStatus("Не удалось получить устройства. Проверь разрешения браузера.", true);
    }
  }

  private clearCapture() {
    clearInterval(this.heartbeat);
    this.heartbeat = undefined;
    if (this.worklet) {
      this.worklet.port.onmessage = null;
      this.worklet.disconnect();
    }
    this.source?.disconnect();
    this.gain?.disconnect();
    this.stream?.getTracks().forEach((track) => {
      track.onended = null;
      track.stop();
    });
    if (this.context) {
      this.context.onstatechange = null;
      void this.context.close().catch(() => {});
    }
    this.stream = this.context = undefined;
    this.source = this.worklet = this.gain = undefined;
    this.level = 0;
  }

  private enqueue() {
    if (this.voiced < 5 || !this.packets.length) {
      this.packets = [];
      this.voiced = 0;
      this.silence = 0;
      return;
    }
    const audio = new Int16Array(this.packets.length * 320);
    this.packets.forEach((packet, index) => audio.set(packet.samples, index * 320));
    this.queue.push({ body: audio.buffer, offset: this.packets[0].offset / 16, sequence: this.sequence++ });
    this.packets = [];
    this.voiced = 0;
    this.silence = 0;
    if (this.queue.length > 3) {
      void this.stop("Сервер не успевает за речью. Передача остановлена; часть фраз не посчитана.", true, true);
      return;
    }
    void this.drain();
  }

  private packet(data: { samples: Int16Array; offset: number }) {
    if (!this.session || this.stopping) return;
    const samples = data.samples;
    let square = 0;
    for (const sample of samples) square += (sample / 32768) ** 2;
    const rms = Math.sqrt(square / samples.length);
    this.level = Math.min(1, rms * 5);
    const speaking = rms > 0.008;
    if (!this.packets.length) {
      if (!speaking) {
        this.pre.push(data);
        if (this.pre.length > 12) this.pre.shift();
        return;
      }
      this.packets = [...this.pre];
      this.pre = [];
    }
    this.packets.push(data);
    if (speaking) {
      this.voiced++;
      this.silence = 0;
    } else this.silence++;
    if (this.packets.length >= 400) {
      const overlap = this.packets.slice(-20);
      this.enqueue();
      if (this.session && !this.stopping) {
        this.packets = overlap;
        this.voiced = 0;
      }
    } else if (this.silence >= 35 && this.packets.length >= 300) this.enqueue();
  }

  private async drain() {
    if (this.sending || !this.session) return;
    this.sending = true;
    try {
      while (this.queue.length && this.session) {
        const chunk = this.queue[0];
        if (!this.stopping) this.setStatus(`Распознаём речь${this.queue.length > 1 ? ` · в очереди ${this.queue.length}` : ""}…`);
        let next: SpeechState | null = null;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            next = await this.request<SpeechState>("api/speech/audio", {
              body: chunk.body,
              raw: true,
              timeout: 29000,
              headers: {
                "X-Ankuzo-Speech-Session": this.session,
                "X-Audio-Start": String(chunk.offset),
                "X-Audio-Sequence": String(chunk.sequence),
              },
            });
            break;
          } catch (error) {
            if (attempt === 1 || (error instanceof SpeechError && [400, 401, 403, 409, 413, 415].includes(error.status))) throw error;
          }
        }
        this.queue.shift();
        this.pollGeneration++;
        if (next) this.render(next);
        if (!this.stopping) this.setStatus(`Слушаем: ${this.stream?.getAudioTracks()[0]?.label || "микрофон"}.`);
      }
    } catch (error) {
      this.queue = [];
      this.clearCapture();
      const old = this.session;
      this.session = "";
      this.stopping = false;
      if (old) void this.request("api/speech/stop", { body: {}, headers: { "X-Ankuzo-Speech-Session": old } }).catch(() => {});
      this.setStatus(this.readable(error) + " Передача звука остановлена; последняя фраза могла не посчитаться.", true);
    } finally {
      this.sending = false;
    }
  }

  async stop(text = "Микрофон выключен. Звук не отправляется.", error = false, discard = false) {
    this.generation++;
    this.connecting = false;
    if (this.stopping) return;
    this.stopping = true;
    this.emit();
    if (!discard) this.enqueue();
    else {
      this.packets = [];
      this.queue = [];
    }
    this.clearCapture();
    this.pre = [];
    this.setStatus("Микрофон выключен. Завершаем обработку отправленных фраз…");
    try {
      while (this.sending || this.queue.length) {
        if (!this.sending) await this.drain();
        if (this.sending) await new Promise((resolve) => setTimeout(resolve, 60));
      }
      if (this.session) {
        const next = await this.request<SpeechState>("api/speech/stop", { body: {}, headers: { "X-Ankuzo-Speech-Session": this.session } });
        this.session = "";
        this.pollGeneration++;
        this.render(next);
      }
      if (!this.statusError) this.setStatus(text, error);
    } catch (reason) {
      this.session = "";
      this.setStatus("Микрофон выключен. " + this.readable(reason), true);
    } finally {
      this.stopping = false;
      this.emit();
    }
  }

  async startMic() {
    if (this.connecting || this.session || this.stopping) return;
    if (!isSecureContext || !navigator.mediaDevices?.getUserMedia || !window.AudioWorkletNode) {
      this.setStatus("Открой пульт по HTTPS в актуальном Chrome или Edge.", true);
      return;
    }
    const current = ++this.generation;
    this.connecting = true;
    this.setStatus("Разреши доступ к микрофону в браузере.");
    let acquired: MediaStream | undefined;
    try {
      this.context = new AudioContext({ sampleRate: 16000 });
      await this.context.resume();
      acquired = await navigator.mediaDevices.getUserMedia({
        audio: {
          ...(this.selectedDevice ? { deviceId: { exact: this.selectedDevice } } : {}),
          channelCount: 1,
          echoCancellation: false,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });
      if (current !== this.generation) {
        acquired.getTracks().forEach((track) => track.stop());
        return;
      }
      this.stream = acquired;
      await this.loadDevices();
      await this.context.audioWorklet.addModule(new URL("mic-worklet.js", location.href));
      if (current !== this.generation) return;
      const next = await this.request<SpeechState & { session: string }>("api/speech/start", { body: {} });
      if (current !== this.generation) {
        void this.request("api/speech/stop", { body: {}, headers: { "X-Ankuzo-Speech-Session": next.session } }).catch(() => {});
        return;
      }
      this.session = next.session;
      this.sequence = 0;
      this.packets = [];
      this.pre = [];
      this.silence = 0;
      this.voiced = 0;
      this.queue = [];
      this.source = this.context.createMediaStreamSource(this.stream);
      this.worklet = new AudioWorkletNode(this.context, "ankuzo-pcm");
      this.gain = this.context.createGain();
      this.gain.gain.value = 0;
      this.worklet.port.onmessage = (event) => this.packet(event.data as { samples: Int16Array; offset: number });
      this.source.connect(this.worklet).connect(this.gain).connect(this.context.destination);
      this.stream.getAudioTracks()[0].onended = () => void this.stop("Микрофон отключён. Подключи его заново.", true);
      this.context.onstatechange = () => {
        if (this.context?.state === "suspended" && this.session && !this.stopping) {
          void this.stop("Браузер приостановил звук. Нажми «Подключить микрофон» ещё раз.", true);
        }
      };
      const session = this.session;
      this.heartbeat = window.setInterval(async () => {
        try {
          await this.request("api/speech/heartbeat", { body: {}, headers: { "X-Ankuzo-Speech-Session": session } });
        } catch (error) {
          if (this.session === session && !this.stopping) void this.stop(this.readable(error), true, true);
        }
      }, 5000);
      this.pollGeneration++;
      this.render(next);
      this.setStatus(`Слушаем: ${this.stream.getAudioTracks()[0]?.label || "микрофон"}.`);
    } catch (error) {
      acquired?.getTracks().forEach((track) => track.stop());
      this.clearCapture();
      if (this.session) {
        const old = this.session;
        this.session = "";
        void this.request("api/speech/stop", { body: {}, headers: { "X-Ankuzo-Speech-Session": old } }).catch(() => {});
      }
      if (current === this.generation) {
        const name = error instanceof Error ? error.name : "";
        const text =
          name === "NotAllowedError"
            ? "Нет разрешения на микрофон. Разреши доступ для ankuzo.online в настройках браузера и повтори."
            : name === "NotFoundError"
              ? "Микрофон не найден. Подключи устройство и обнови список."
              : name === "NotReadableError"
                ? "Микрофон недоступен. Проверь настройки устройства и монопольный доступ в Windows."
                : this.readable(error);
        this.setStatus(text, true);
      }
    } finally {
      if (current === this.generation) this.connecting = false;
      this.emit();
    }
  }

  async saveRules(rules: SpeechRules, onValidity?: (invalid: keyof SpeechRules | null, message: string) => void) {
    if (this.ruleBusy) return false;
    const bounds: Record<string, [number, number]> = {
      threshold: [2, 30],
      windowSeconds: [5, 120],
      cooldownSeconds: [10, 600],
      durationSeconds: [2, 20],
    };
    for (const [key, [min, max]] of Object.entries(bounds)) {
      const value = Number((rules as Record<string, unknown>)[key]);
      if (!Number.isInteger(value) || value < min || value > max) {
        const message = `Введи целое число от ${min} до ${max}.`;
        this.ruleFeedback = { text: message, error: true };
        this.emit();
        onValidity?.(key as keyof SpeechRules, message);
        return false;
      }
    }
    this.ruleBusy = true;
    this.ruleFeedback = { text: "Сохраняем правило…", error: false };
    this.emit();
    try {
      const next = await this.request<SpeechState>("api/speech/rules", {
        body: {
          enabled: rules.enabled,
          showCounter: rules.showCounter,
          threshold: Number(rules.threshold),
          windowSeconds: Number(rules.windowSeconds),
          cooldownSeconds: Number(rules.cooldownSeconds),
          durationSeconds: Number(rules.durationSeconds),
        },
      });
      this.pollGeneration++;
      this.render(next);
      this.ruleFeedback = { text: "Правило сохранено.", error: false };
      return true;
    } catch (error) {
      this.ruleFeedback = { text: this.readable(error), error: true };
      return false;
    } finally {
      this.ruleBusy = false;
      this.emit();
    }
  }

  setResetConfirm(open: boolean) {
    this.resetConfirm = open;
    if (open) this.resetFeedback = { text: "", error: false };
    this.emit();
  }

  async resetCounter() {
    if (this.resetBusy) return;
    this.resetBusy = true;
    this.resetFeedback = { text: "", error: false };
    this.emit();
    try {
      const next = await this.request<SpeechState>("api/speech/reset", { body: {} });
      this.pollGeneration++;
      this.render(next);
      this.resetConfirm = false;
      this.ruleFeedback = { ...this.ruleFeedback };
      this.setStatus("Счётчик мата и журнал сброшены.");
    } catch (error) {
      this.resetFeedback = { text: this.readable(error), error: true };
      this.setStatus(this.readable(error), true);
    } finally {
      this.resetBusy = false;
      this.emit();
    }
  }

  async copyLink() {
    this.link = { ...this.link, feedback: "Загружаем ссылку…", error: false };
    this.emit();
    try {
      const result = await this.request<{ url: string }>("api/obs-link?scene=rage");
      const url = new URL(result.url);
      if (url.origin !== location.origin || !url.pathname.startsWith(new URL(".", location.href).pathname + "view/")) {
        throw new Error("Некорректная ссылка. Обнови пульт.");
      }
      this.link = { url: url.href, feedback: "", error: false, manual: false };
      try {
        await navigator.clipboard.writeText(url.href);
        this.link = { ...this.link, feedback: "Ссылка скопирована. Вставь её в источник «Браузер» в OBS." };
      } catch {
        this.link = { ...this.link, manual: true, feedback: "Ссылка выделена. Скопируй её вручную: Ctrl+C." };
      }
    } catch (error) {
      this.link = { ...this.link, error: true, feedback: this.readable(error) };
    }
    this.emit();
  }

  private async poll() {
    if (document.hidden) return;
    const version = this.pollGeneration;
    try {
      const next = await this.request<SpeechState>("api/speech/state", { timeout: 6000 });
      if (version === this.pollGeneration) this.render(next);
    } catch (error) {
      this.statusText = this.readable(error);
      this.statusError = true;
      if (this.state) this.state = { ...this.state, health: { ...this.state.health, ready: false } };
      this.emit();
    } finally {
      if (this.started) this.pollTimer = window.setTimeout(() => void this.poll(), 2000);
    }
  }

  start() {
    if (this.started) return;
    this.started = true;
    const onHide = () => {
      if (document.hidden) {
        clearInterval(this.heartbeat);
        this.session = "";
      }
    };
    window.addEventListener("pagehide", onHide);
    void this.loadDevices();
    void this.poll();
  }

  dispose() {
    if (!this.started) return;
    this.started = false;
    clearTimeout(this.pollTimer);
    this.clearCapture();
    this.session = "";
  }
}

export function createSpeechController() {
  return new SpeechController();
}
