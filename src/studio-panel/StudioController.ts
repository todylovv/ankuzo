export type SceneName = "starting" | "break" | "overlay" | "mapcover";

export type SceneSettings = Record<string, unknown>;

export type SceneState = {
  scene: string;
  settings: Record<string, any>;
  revision: number;
  appearance?: { visible: boolean; nextChangeAt: number | null };
  requiresControlKey?: boolean;
  serverNow: number;
  timer: { remainingMs: number; endAt: number; running: boolean; finished: boolean };
};

export type StudioLogEntry = {
  time: number;
  source: "studio" | "scenes" | "music" | "alerts" | "speech";
  level: "info" | "ok" | "warn" | "error";
  text: string;
};

export type LinkSnapshot = {
  url: string;
  loading: boolean;
  error: boolean;
  feedback: string;
  busy: boolean;
};

export type StudioSnapshot = {
  scene: SceneName;
  sceneState: SceneState | null;
  connection: "loading" | "ok" | "error";
  feedback: { text: string; error: boolean };
  link: LinkSnapshot;
  logs: StudioLogEntry[];
  logUnread: boolean;
  chatText: string;
};

const LOG_KEY = "ankuzo-studio-log-v1";

function readLogs(): StudioLogEntry[] {
  try {
    const raw = localStorage.getItem(LOG_KEY);
    const list = raw ? (JSON.parse(raw) as StudioLogEntry[]) : [];
    return Array.isArray(list) ? list.slice(-80) : [];
  } catch {
    return [];
  }
}

function sceneFromLocation(): SceneName {
  const value = new URLSearchParams(location.search).get("scene");
  return value === "break" || value === "overlay" || value === "mapcover" ? value : "starting";
}

export const sceneTitles: Record<SceneName, string> = {
  starting: "Начало стрима",
  break: "Перерыв",
  overlay: "Игровой оверлей",
  mapcover: "Миникарта и чат",
};

export const logSources: Record<string, string> = {
  studio: "Студия",
  scenes: "Сцены",
  music: "Музыка",
  alerts: "Оповещения",
  speech: "Речь",
};

const actionLabels: Record<string, string> = {
  settings: "Настройки сцены сохранены",
  start: "Таймер запущен",
  pause: "Таймер на паузе",
  reset: "Таймер сброшен",
  add: "Добавлена минута",
  visibility: "Показ таймера переключён",
};

export class StudioController {
  private listeners = new Set<() => void>();
  private snapshot: StudioSnapshot;
  private scene: SceneName = sceneFromLocation();
  private sceneState: SceneState | null = null;
  private connection: "loading" | "ok" | "error" = "loading";
  private offset = 0;
  private feedback: { text: string; error: boolean } = { text: "", error: false };
  private link: LinkSnapshot = { url: "", loading: false, error: false, feedback: "", busy: false };
  private logs: StudioLogEntry[] = readLogs();
  private logUnread = false;
  private chatText = "Подключаем чат…";
  private pollTimer = 0;
  private pollDelay = 500;
  private polling = false;
  private inFlight = false;
  private started = false;
  private cleanup: (() => void) | null = null;
  private linkBusy = false;
  private linkRequest = 0;
  private retryTimer = 0;

  constructor() {
    this.snapshot = this.build();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = () => this.snapshot;

  private build(): StudioSnapshot {
    return {
      scene: this.scene,
      sceneState: this.sceneState,
      connection: this.connection,
      feedback: { ...this.feedback },
      link: { ...this.link },
      logs: this.logs,
      logUnread: this.logUnread,
      chatText: this.chatText,
    };
  }

  private emit() {
    this.snapshot = this.build();
    for (const listener of this.listeners) listener();
  }

  get offsetMs() {
    return this.offset;
  }

  timerRemaining() {
    const state = this.sceneState;
    if (!state) return 0;
    return state.timer.running ? Math.max(0, state.timer.endAt - Date.now() - this.offset) : state.timer.remainingMs;
  }

  setFeedback(text: string, error = false) {
    this.feedback = { text, error };
    this.emit();
  }

  appendLog(source: StudioLogEntry["source"], level: StudioLogEntry["level"], text: string) {
    const entry: StudioLogEntry = { time: Date.now(), source, level, text: String(text).slice(0, 240) };
    this.logs = [...this.logs, entry].slice(-80);
    try {
      localStorage.setItem(LOG_KEY, JSON.stringify(this.logs));
    } catch {
      /* private storage can be unavailable */
    }
    this.logUnread = true;
    this.emit();
  }

  markLogsRead() {
    if (!this.logUnread) return;
    this.logUnread = false;
    this.emit();
  }

  clearLogs() {
    this.logs = [];
    this.logUnread = false;
    try {
      localStorage.removeItem(LOG_KEY);
    } catch {
      /* ignore */
    }
    this.emit();
  }

  private apiUrl(route: string, scene = this.scene) {
    const url = new URL(route, new URL(".", location.href));
    url.username = "";
    url.password = "";
    if (scene !== "starting") url.searchParams.set("scene", scene);
    return url;
  }

  private applyState(next: SceneState) {
    this.sceneState = next;
    this.offset = next.serverNow - Date.now();
    this.connection = "ok";
    this.emit();
  }

  private async poll() {
    clearTimeout(this.pollTimer);
    this.pollTimer = 0;
    if (document.hidden || this.polling) return;
    this.polling = true;
    const requested = this.scene;
    try {
      const response = await fetch(this.apiUrl("api/state", requested), { cache: "no-store", signal: AbortSignal.timeout(4000) });
      if (!response.ok) throw new Error("Connection failed");
      const next = (await response.json()) as SceneState;
      if (!this.inFlight && requested === this.scene) {
        this.applyState(next);
        this.pollDelay = 500;
      }
    } catch {
      if (requested === this.scene) {
        this.connection = "error";
        this.pollDelay = Math.min(5000, Math.max(1000, this.pollDelay * 2));
        this.emit();
      }
    } finally {
      this.polling = false;
      clearTimeout(this.pollTimer);
      this.pollTimer = 0;
      if (!document.hidden && this.started) this.pollTimer = window.setTimeout(() => void this.poll(), this.pollDelay);
    }
  }

  kickPoll() {
    if (document.hidden) return;
    this.pollDelay = 500;
    if (this.polling) return;
    clearTimeout(this.pollTimer);
    this.pollTimer = 0;
    void this.poll();
  }

  async command(action: string, extra: Record<string, unknown> = {}) {
    if (this.inFlight) return null;
    this.inFlight = true;
    const requested = this.scene;
    try {
      const response = await fetch(new URL("api/control", new URL(".", location.href)), {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Ankuzo-Control": "1" },
        body: JSON.stringify({ action, scene: requested, ...extra }),
        signal: AbortSignal.timeout(4000),
      });
      if (response.status === 401) throw new Error("Нужна авторизация. Обнови пульт и войди заново.");
      if (!response.ok) throw new Error("Не удалось сохранить настройки на сервере. Повтори действие.");
      const next = (await response.json()) as SceneState;
      if (requested === this.scene) this.applyState(next);
      this.appendLog("scenes", "ok", actionLabels[action] || "Действие сцены выполнено");
      return next;
    } catch (error) {
      const name = error instanceof Error ? error.name : "";
      const network = name === "TypeError" || name === "TimeoutError" || name === "AbortError";
      const message = network ? "Сервер временно недоступен. Проверь соединение и повтори действие." : error instanceof Error ? error.message : String(error);
      this.appendLog("scenes", "error", (actionLabels[action] || "Действие сцены") + " — " + (network ? "сервер временно недоступен" : message));
      this.setFeedback(message, true);
      return null;
    } finally {
      this.inFlight = false;
    }
  }

  async saveSettings(settings: Record<string, unknown>) {
    const next = await this.command("settings", { settings });
    if (next) {
      this.setFeedback("Изменения уже в сцене. Настройки сохранены.");
      return true;
    }
    return false;
  }

  async toggleTimer() {
    const state = this.sceneState;
    if (!state) return;
    await this.command(state.timer.running && state.timer.endAt > Date.now() + this.offset ? "pause" : "start");
  }

  async resetTimer() {
    const next = await this.command("reset");
    if (next) this.setFeedback("Отсчёт сброшен и ждёт запуска.");
  }

  async addMinute() {
    await this.command("add");
  }

  async setVisible(visible: boolean) {
    const next = await this.command("visibility", { visible });
    if (!next && this.sceneState) this.sceneState = { ...this.sceneState, settings: { ...this.sceneState.settings } };
    return next;
  }

  selectScene(next: SceneName) {
    if (next === this.scene) return;
    this.scene = next;
    this.sceneState = null;
    this.connection = "loading";
    this.feedback = { text: "", error: false };
    this.link = { url: "", loading: false, error: false, feedback: "", busy: false };
    this.linkRequest += 1;
    clearTimeout(this.retryTimer);
    const url = new URL(location.href);
    if (next === "starting") url.searchParams.delete("scene");
    else url.searchParams.set("scene", next);
    history.replaceState(null, "", url);
    this.emit();
    void this.loadLink();
    this.kickPoll();
  }

  async loadLink(replace = false, retries = 1) {
    if (this.linkBusy) return;
    const requested = this.scene;
    const requestId = ++this.linkRequest;
    clearTimeout(this.retryTimer);
    let retryRead = false;
    this.linkBusy = true;
    this.link = { url: replace ? "" : this.link.url, loading: true, error: false, feedback: replace ? "Меняем ссылку…" : "Загружаем ссылку…", busy: true };
    try {
      const response = await fetch(this.apiUrl("api/obs-link", requested), {
        method: replace ? "POST" : "GET",
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
        ...(replace ? { headers: { "Content-Type": "application/json", "X-Ankuzo-Control": "1" }, body: "{}" } : {}),
      });
      if (response.status === 401) throw new Error("Обнови пульт и войди заново, чтобы получить ссылку.");
      if (!response.ok) throw new Error(replace ? "Не удалось заменить ссылку. Текущая ссылка продолжает работать." : "Не удалось загрузить ссылку. Проверь соединение и повтори.");
      const data = (await response.json()) as { url: string };
      if (requested !== this.scene || requestId !== this.linkRequest) return;
      const parsed = new URL(data.url);
      if (parsed.origin !== location.origin || !parsed.pathname.startsWith(new URL(".", location.href).pathname + "view/")) {
        throw new Error("Не удалось получить ссылку. Повтори загрузку.");
      }
      this.link = {
        url: parsed.href,
        loading: false,
        error: false,
        feedback: replace ? "Ссылка заменена. Скопируй новую и вставь в OBS." : "Ссылка готова. Скопируй её один раз — она сохранится для следующих эфиров.",
        busy: false,
      };
      if (replace) this.appendLog("scenes", "ok", "OBS-ссылка заменена");
    } catch (error) {
      if (requested !== this.scene || requestId !== this.linkRequest) return;
      if (replace) this.link.url = "";
      const network = error instanceof Error && ["TypeError", "TimeoutError", "AbortError"].includes(error.name);
      retryRead = network && !replace && retries > 0;
      this.link = {
        url: replace ? "" : this.link.url,
        loading: false,
        error: true,
        feedback: network ? (retryRead ? "Нет ответа от сервера. Повторяем загрузку ссылки…" : "Нет ответа от сервера. Повтори загрузку, чтобы получить действующую ссылку.") : error instanceof Error ? error.message : String(error),
        busy: false,
      };
      if (!retryRead) this.appendLog("scenes", "error", "OBS-ссылка: " + (network ? "нет ответа сервера" : error instanceof Error ? error.message : String(error)));
    } finally {
      if (requested === this.scene && requestId === this.linkRequest) {
        this.linkBusy = false;
        this.link.busy = false;
        this.emit();
        if (retryRead) this.retryTimer = window.setTimeout(() => void this.loadLink(false, retries - 1), 1000);
      }
    }
  }

  setLinkFeedback(text: string, error = false) {
    this.link = { ...this.link, feedback: text, error };
    this.emit();
  }

  async pollChat() {
    if (document.hidden || this.scene !== "mapcover") return;
    try {
      const response = await fetch(new URL("api/chat", new URL(".", location.href)), { cache: "no-store", signal: AbortSignal.timeout(4000) });
      if (!response.ok) throw new Error("chat unavailable");
      const data = (await response.json()) as { status?: string };
      this.chatText = data.status === "connected" ? "Чат ankuzo подключён. Ждём сообщения зрителей." : "Чат переподключается; миникарта остаётся закрытой.";
    } catch {
      this.chatText = "Чат временно недоступен; миникарта остаётся закрытой.";
    }
    this.emit();
  }

  start() {
    if (this.started) return;
    this.started = true;
    const onVisible = () => {
      if (document.hidden) {
        clearTimeout(this.pollTimer);
        this.pollTimer = 0;
      } else this.kickPoll();
    };
    const onOnline = () => this.kickPoll();
    const onRetry = () => {
      this.kickPoll();
      if (!this.link.url && !this.link.busy) void this.loadLink();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", onOnline);
    window.addEventListener("ankuzo:retry", onRetry as EventListener);
    const chatTimer = window.setInterval(() => void this.pollChat(), 3000);
    this.cleanup = () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("ankuzo:retry", onRetry as EventListener);
      clearInterval(chatTimer);
    };
    if (document.hidden) return;
    void this.poll();
    void this.loadLink();
    void this.pollChat();
  }

  dispose() {
    if (!this.started) return;
    this.started = false;
    this.cleanup?.();
    this.cleanup = null;
    clearTimeout(this.pollTimer);
    clearTimeout(this.retryTimer);
  }
}

export function createStudioController() {
  return new StudioController();
}
