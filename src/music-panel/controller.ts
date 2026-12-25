export type MusicProvider = "youtube" | "vk" | "vkAudio" | "spotify" | "yandex" | "unknown";

export type MusicItem = {
  id: string;
  provider: MusicProvider;
  url?: string | null;
  user?: string;
  title: string;
  status: "resolving" | "ready" | "playing" | "played" | "error" | "rejected" | string;
  error?: string;
  duration?: number;
  coverFilename?: string | null;
  redemptionId?: string | null;
  rewardId?: string | null;
  refund?: "none" | "pending" | "retry" | "returned" | string;
  refundError?: string;
  settled?: boolean;
  createdAt?: number;
  lane?: string;
  substituted?: boolean;
  [key: string]: unknown;
};

export type MusicSettings = {
  showVideo: boolean;
  autoPlay: boolean;
  volume: number;
  maxDuration: number;
  maxQueue: number;
  autoRefund: boolean;
  allowSearch: boolean;
  rewardTitle: string;
  rewardCost: number;
};

export type BackgroundStatus = {
  enabled: boolean;
  kind: string | null;
  title: string | null;
  index: number;
  total: number;
  generation: number;
  error: string | null;
  nextTitle: string | null;
};

export type TwitchStatus = {
  configured?: boolean;
  connected?: boolean;
  login?: string | null;
  rewardId?: string | null;
  error?: boolean | string | null;
  pending?: { userCode: string; verificationUri: string; expiresAt?: number } | null;
};

export type YandexStatus = {
  connected?: boolean;
  login?: string | null;
  hasPlus?: boolean;
  error?: string | null;
  pending?: { userCode: string; verificationUri: string; expiresAt?: number } | null;
};

export type VkStatus = {
  connected?: boolean;
  pending?: boolean;
  error?: string | null;
};

export type MusicState = {
  items: MusicItem[];
  settings: MusicSettings;
  current: MusicItem | null;
  playing: boolean;
  position: number;
  changedAt?: number;
  revision: number;
  epoch: number;
  background: BackgroundStatus;
  serverNow: number;
  playerConnected: boolean;
  playerKind?: string | null;
  overlayUrl: string;
  twitch: TwitchStatus;
  yandex: YandexStatus;
  vk: VkStatus;
  [key: string]: unknown;
};

export type PlaylistInfo = { key: string; title: string; count?: number | null; group?: string; owner?: string };
export type SearchTrack = { title: string; duration?: number; trackId: string; albumId: string };
export type SearchPlaylist = { title: string; count?: number | null; owner?: string; key: string };
export type RewardInfo = { id: string; title: string; cost: number };
export type FeedbackMessage = { text: string; error: boolean };
export type SearchScope = "track" | "playlist";

export type PanelSnapshot = {
  state: MusicState | null;
  messages: Record<string, FeedbackMessage>;
  monitor: { enabled: boolean; volume: number; owner: boolean };
  preview: { owner: boolean; showUnlock: boolean; status: string };
  library: { loaded: boolean; likesCount: number | null; playlists: PlaylistInfo[] };
  rewards: { loaded: boolean; list: RewardInfo[] };
  search: { scope: SearchScope; results: (SearchTrack | SearchPlaylist)[] };
  vkQrUrl: string;
};

const NAMES: Record<string, string> = {
  youtube: "YouTube",
  vk: "VK Видео",
  vkAudio: "VK Музыка",
  spotify: "Spotify",
  yandex: "Яндекс Музыка",
  unknown: "Twitch",
};

export const providerNames = NAMES;
export const itemStatuses: Record<string, string> = {
  resolving: "Подготовка",
  ready: "Готов",
  playing: "Играет",
  played: "Прослушан",
  error: "Не принят",
  rejected: "Отклонён",
};

export const searchScopeCopy: Record<SearchScope, { label: string; placeholder: string; empty: string; hint: string }> = {
  track: {
    label: "Поиск треков",
    placeholder: "Исполнитель или название",
    empty: "Треки не найдены",
    hint: "Выберите трек для фона. Один трек будет повторяться.",
  },
  playlist: {
    label: "Поиск плейлистов",
    placeholder: "Название или тема плейлиста",
    empty: "Плейлисты не найдены",
    hint: "Выберите плейлист для фона. Он будет повторяться по кругу.",
  },
};

const COMMAND_LABELS: Record<string, string> = {
  play: "Воспроизведение запущено",
  pause: "Музыка на паузе",
  skip: "Трек пропущен",
  move: "Очередь изменена",
  remove: "Трек убран из очереди",
  refund: "Возврат баллов выполнен",
  complete: "Заказ отмечен выполненным",
  settings: "Настройки музыки сохранены",
  seek: "Позиция воспроизведения изменена",
  add: "Трек добавлен в очередь",
};

const MONITOR_ENABLED = "ankuzo.music.monitor";
const MONITOR_VOLUME = "ankuzo.music.personalVolume";
const MONITOR_LEASE = "ankuzo.music.monitorLease";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function readStorage<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : (JSON.parse(value) as T);
  } catch {
    return fallback;
  }
}

function saveStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private storage can be unavailable */
  }
}

export class MusicController {
  private listeners = new Set<() => void>();
  private state: MusicState | null = null;
  private snapshot: PanelSnapshot;
  private messages: Record<string, FeedbackMessage> = {};

  private previewOwner = false;
  private previewBusy = false;
  private previewSync = true;
  private previewEvent: { type: "progress" | "ended" | "error"; id: string; position?: number; epoch: number } | null = null;
  private previewError = "";
  private showUnlock = false;
  private lastPreviewEpoch: number | null = null;
  private pendingPreviewSeek: number | null = null;
  private previewPlayer = crypto.randomUUID();

  private progressAnchor: {
    position: number;
    at: number;
    playing: boolean;
    epoch: number | null;
    trackId: string | null;
    playerConnected: boolean;
    serverAge: number;
  } | null = null;
  private pendingSeek: { position: number; trackId: string | null; token: number; timer: number } | null = null;
  private seekToken = 0;
  private scrubValue: number | null = null;
  private scrubTimer = 0;

  private monitorEnabled = readStorage(MONITOR_ENABLED, true) === true;
  private monitorVolumeRaw = readStorage(MONITOR_VOLUME, 0.7);
  private monitorVolume = Number.isFinite(this.monitorVolumeRaw) && this.monitorVolumeRaw >= 0 && this.monitorVolumeRaw <= 1
    ? Number(this.monitorVolumeRaw)
    : 0.7;
  private monitorOwner = false;
  private monitorGeneration = 0;
  private monitorLock: AbortController | null = null;
  private monitorRelease: (() => void) | null = null;
  private monitorTimer: number | null = null;

  private video: HTMLVideoElement | null = null;
  private videoCleanup: (() => void) | null = null;

  private pollTimer = 0;
  private previewTimer = 0;
  private pollEpoch = 0;
  private pollFailures = 0;
  private pollBusy = false;
  private lastParentStatus: boolean | null = null;
  private lastParentTwitch = "";
  private started = false;
  private cleanup: (() => void) | null = null;

  private libraryLoaded = false;
  private libraryRetryAt = 0;
  private libraryLikes: number | null = null;
  private libraryPlaylists: PlaylistInfo[] = [];

  private rewardsLoaded = false;
  private rewardsRetryAt = 0;
  private rewards: RewardInfo[] = [];

  private searchScope: SearchScope = "track";
  private searchResults: (SearchTrack | SearchPlaylist)[] = [];
  private searchSerial = 0;

  private vkStamp = "";

  constructor() {
    this.snapshot = this.buildSnapshot();
  }

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = () => this.snapshot;

  private buildSnapshot(): PanelSnapshot {
    const state = this.state;
    const audible = this.isAudible();
    let status = "Личное прослушивание выключено · звук OBS не меняется";
    if (audible) status = state?.playerKind === "obs" ? "OBS воспроизводит · личное прослушивание включено" : "Личное прослушивание включено";
    else if (this.monitorEnabled) status = "Звук открыт в другой вкладке пульта";
    if (this.previewError) status = this.previewError;
    return {
      state,
      messages: { ...this.messages },
      monitor: { enabled: this.monitorEnabled, volume: this.monitorVolume, owner: this.monitorOwner },
      preview: { owner: this.previewOwner, showUnlock: this.showUnlock, status },
      library: { loaded: this.libraryLoaded, likesCount: this.libraryLikes, playlists: this.libraryPlaylists },
      rewards: { loaded: this.rewardsLoaded, list: this.rewards },
      search: { scope: this.searchScope, results: this.searchResults },
      vkQrUrl: this.state?.vk?.pending ? `api/vk/qr?t=${this.vkStamp || Math.floor(Date.now() / 10000)}` : "",
    };
  }

  private emit() {
    this.snapshot = this.buildSnapshot();
    for (const listener of this.listeners) listener();
  }

  private isAudible() {
    return this.monitorEnabled && (this.previewOwner || (this.state?.playerKind === "obs" && this.monitorOwner));
  }

  say(key: string, text: string, error = false) {
    this.messages = { ...this.messages, [key]: { text, error } };
    this.emit();
  }

  private clearMessage(key: string) {
    if (!this.messages[key]?.text) return;
    this.messages = { ...this.messages, [key]: { text: "", error: false } };
  }

  private async api<T = Record<string, unknown>>(path: string, values?: unknown): Promise<T> {
    let response: Response;
    try {
      response = await fetch(`api/${path}`, {
        credentials: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(path === "preview-player" ? 4000 : path === "control" ? 8000 : 15000),
        ...(values !== undefined
          ? {
              method: "POST",
              headers: { "Content-Type": "application/json", "X-Ankuzo-Music": "1" },
              body: JSON.stringify(values),
            }
          : {}),
      });
    } catch (error) {
      const name = (error as { name?: string })?.name;
      throw Error(name === "TimeoutError" || name === "AbortError" ? "Сервер не ответил. Повторите действие." : "Нет связи с сервером. Проверьте соединение.");
    }
    let data: Record<string, unknown>;
    try {
      data = (await response.json()) as Record<string, unknown>;
    } catch {
      throw Error("Нет ответа сервера. Обновите страницу");
    }
    if (!response.ok) throw Error((data.error as string) || "Действие не выполнено");
    return data as T;
  }

  private notifyParent(online: boolean) {
    if (window.parent === window || this.lastParentStatus === online) return;
    this.lastParentStatus = online;
    try {
      window.parent.postMessage({ type: "ankuzo:panel-status", panel: "music", online }, location.origin);
    } catch {
      /* parent may be unavailable */
    }
  }

  private notifyLog(text: string, level: "info" | "ok" | "warn" | "error" = "info") {
    if (window.parent === window) return;
    try {
      window.parent.postMessage({ type: "ankuzo:panel-log", panel: "music", level, text: String(text).slice(0, 240) }, location.origin);
    } catch {
      /* parent may be unavailable */
    }
  }

  private notifyTwitch(twitch: TwitchStatus | undefined, force = false) {
    if (window.parent === window) return;
    const state = {
      connected: Boolean(twitch?.connected),
      error: Boolean(twitch?.error),
      pending: Boolean(twitch?.pending),
      login: String(twitch?.login || ""),
    };
    const key = JSON.stringify(state);
    if (!force && key === this.lastParentTwitch) return;
    this.lastParentTwitch = key;
    try {
      window.parent.postMessage({ type: "ankuzo:music-twitch", state }, location.origin);
    } catch {
      /* parent may be unavailable */
    }
  }

  private async command(action: string, values: Record<string, unknown> = {}) {
    try {
      const result = await this.api<MusicState>("control", { action, ...values });
      if (Array.isArray(result.items)) this.applyState(result);
      this.notifyLog(COMMAND_LABELS[action] || "Действие музыки выполнено", "ok");
      return result;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.notifyLog((COMMAND_LABELS[action] || "Действие музыки") + " — ошибка: " + message, "error");
      throw error;
    }
  }

  private isStale(next: MusicState, current: MusicState | null) {
    if (!current) return false;
    return (
      next.epoch < current.epoch ||
      next.revision < current.revision ||
      (next.epoch === current.epoch &&
        next.revision === current.revision &&
        Number.isFinite(next.serverNow) &&
        Number.isFinite(current.serverNow) &&
        (next.serverNow < current.serverNow ||
          (next.serverNow === current.serverNow &&
            Number.isFinite(next.changedAt) &&
            Number.isFinite(current.changedAt) &&
            Number(next.changedAt) < Number(current.changedAt))))
    );
  }

  private applyState(next: MusicState) {
    if (this.isStale(next, this.state)) return false;
    this.state = next;
    const current = next.current;
    const duration = Number(current?.duration) || 0;
    this.progressAnchor = {
      position: Math.max(0, Math.min(duration || Number(next.position) || 0, Number(next.position) || 0)),
      at: performance.now(),
      playing: Boolean(next.playing),
      epoch: next.epoch,
      trackId: current?.id || null,
      playerConnected: Boolean(next.playerConnected),
      serverAge: Math.max(0, Math.min(3000, Number(next.serverNow) - (Number(next.changedAt) || Number(next.serverNow) || 0))),
    };
    if (this.pendingSeek && this.pendingSeek.trackId !== (current?.id || null)) this.clearPendingSeek();
    if (next.vk?.pending) this.vkStamp = String(Math.floor(Date.now() / 10000));
    this.notifyTwitch(next.twitch);
    this.syncPreview();
    if (next.twitch?.connected && !this.rewardsLoaded && Date.now() >= this.rewardsRetryAt) void this.loadRewards();
    if (next.yandex?.connected && !this.libraryLoaded && Date.now() >= this.libraryRetryAt) void this.loadLibrary();
    this.emit();
    return true;
  }

  // ── Polling ──────────────────────────────────────────────────────────────

  private async poll() {
    if (this.pollBusy) return true;
    if (document.hidden) return true;
    this.pollBusy = true;
    try {
      const next = await this.api<MusicState>("state");
      this.applyState(next);
      if (this.messages.feedback?.error) this.clearMessage("feedback");
      this.notifyParent(true);
      return true;
    } catch {
      this.say("feedback", "Нет связи с сервером. Переподключаемся…", true);
      this.notifyParent(false);
      return false;
    } finally {
      this.pollBusy = false;
    }
  }

  private async pollLoop(): Promise<void> {
    this.pollTimer = 0;
    const epoch = this.pollEpoch;
    if (document.hidden) return;
    const ok = await this.poll();
    if (epoch !== this.pollEpoch) return;
    this.pollFailures = ok ? 0 : Math.min(6, this.pollFailures + 1);
    if (!document.hidden) {
      this.pollTimer = window.setTimeout(() => void this.pollLoop(), Math.min(12000, 1500 * Math.pow(1.65, this.pollFailures)));
    }
  }

  private kickPoll() {
    this.pollEpoch += 1;
    clearTimeout(this.pollTimer);
    this.pollTimer = 0;
    if (!document.hidden) void this.pollLoop();
  }

  private async previewTick() {
    if (this.previewBusy) return;
    this.previewBusy = true;
    const video = this.video;
    const event =
      this.previewEvent ||
      (this.previewOwner && this.state?.current && video && !video.paused && !video.seeking && video.readyState >= 3
        ? { type: "progress" as const, id: this.state.current.id, position: video.currentTime, epoch: this.state.epoch }
        : null);
    try {
      const next = await this.api<MusicState & { owner: boolean }>("preview-player", { player: this.previewPlayer, event });
      if (this.previewEvent === event) this.previewEvent = null;
      if (this.previewOwner !== next.owner) this.previewSync = true;
      this.previewOwner = next.owner;
      this.previewError = "";
      this.applyState(next);
    } catch {
      this.previewOwner = false;
      this.previewError = "Нет связи с плеером. Переподключаемся…";
      if (video) {
        video.muted = true;
        video.pause();
      }
      this.emit();
    } finally {
      this.previewBusy = false;
    }
  }

  private previewLoop() {
    this.previewTimer = 0;
    if (document.hidden) return;
    void this.previewTick();
    this.previewTimer = window.setTimeout(() => this.previewLoop(), 750);
  }

  // ── Preview video & personal audio ───────────────────────────────────────

  attachVideo(video: HTMLVideoElement | null) {
    if (this.video === video) return;
    this.videoCleanup?.();
    this.video = video;
    if (!video) {
      this.videoCleanup = null;
      return;
    }
    const loadedMetadata = () => this.seekPreview();
    const ended = () => this.queuePreviewEvent("ended");
    const error = () => this.queuePreviewEvent("error");
    const pageHide = () => this.releasePreview();
    video.addEventListener("loadedmetadata", loadedMetadata);
    video.addEventListener("ended", ended);
    video.addEventListener("error", error);
    window.addEventListener("pagehide", pageHide);
    this.videoCleanup = () => {
      video.removeEventListener("loadedmetadata", loadedMetadata);
      video.removeEventListener("ended", ended);
      video.removeEventListener("error", error);
      window.removeEventListener("pagehide", pageHide);
    };
    this.syncPreview();
  }

  private queuePreviewEvent(type: "ended" | "error") {
    const video = this.video;
    const current = this.state?.current;
    if (!video || !this.previewOwner || !current || video.dataset.id !== current.id || !video.getAttribute("src")) return;
    this.previewEvent = { type, id: current.id, epoch: this.state!.epoch };
    void this.previewTick();
  }

  private releasePreview() {
    const video = this.video;
    if (!video) return;
    video.pause();
    try {
      void fetch("api/preview-player", {
        method: "POST",
        keepalive: true,
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-Ankuzo-Music": "1" },
        body: JSON.stringify({ player: this.previewPlayer, type: "release" }),
      });
    } catch {
      /* ignore unload failures */
    }
  }

  private seekPreview() {
    const video = this.video;
    if (this.pendingPreviewSeek !== null && video && Number.isFinite(video.duration)) {
      const position = this.pendingPreviewSeek;
      this.pendingPreviewSeek = null;
      if (Math.abs(video.currentTime - position) > 0.4) video.currentTime = Math.max(0, Math.min(position, video.duration));
    }
  }

  private applyPersonalAudio(video: HTMLVideoElement) {
    const audible = this.isAudible();
    video.volume = this.monitorVolume;
    video.muted = !audible;
    return audible;
  }

  private syncPreview() {
    const video = this.video;
    const state = this.state;
    const current = state?.current;
    if (!video) {
      this.emit();
      return;
    }
    const showVideo = Boolean(current) && Boolean(state?.settings.showVideo) && !["yandex", "vkAudio"].includes(current?.provider || "");
    if (current) {
      const changed = video.dataset.id !== current.id;
      if (changed) {
        video.dataset.id = current.id;
        video.src = "media/" + current.id;
        video.load();
      }
      if (changed || this.lastPreviewEpoch !== state!.epoch || this.previewSync) {
        this.pendingPreviewSeek = state!.position;
        this.previewSync = false;
      } else if (!this.previewOwner && Number.isFinite(video.duration) && Math.abs(video.currentTime - state!.position) > 2) {
        this.pendingPreviewSeek = state!.position;
      }
      this.lastPreviewEpoch = state!.epoch;
      this.seekPreview();
      const canHear = this.applyPersonalAudio(video);
      if (state!.playing && (this.previewOwner || showVideo || canHear)) {
        if (video.paused) {
          void video
            .play()
            .then(() => {
              if (this.showUnlock) {
                this.showUnlock = false;
                this.emit();
              }
            })
            .catch(() => {
              if (canHear && !this.showUnlock) {
                this.showUnlock = true;
                this.emit();
              }
            });
        }
      } else {
        video.pause();
        if (this.showUnlock) this.showUnlock = false;
      }
      if (!canHear && this.showUnlock) this.showUnlock = false;
    } else if (video.dataset.id) {
      video.pause();
      video.removeAttribute("src");
      delete video.dataset.id;
      video.load();
      this.showUnlock = false;
    }
    if (!current && this.showUnlock) this.showUnlock = false;
  }

  enablePreview() {
    const video = this.video;
    if (!video) return;
    void video
      .play()
      .then(() => {
        this.showUnlock = false;
        this.emit();
      })
      .catch(() => this.say("feedback", "Браузер не смог включить звук. Повторите запуск", true));
  }

  // ── Personal monitor ─────────────────────────────────────────────────────

  private reserveMonitor() {
    this.stopMonitor();
    if (!this.monitorEnabled) {
      this.emit();
      return;
    }
    const generation = this.monitorGeneration;
    const locks = (navigator as Navigator & { locks?: { request: (name: string, options: { signal: AbortSignal }, callback: () => Promise<void>) => Promise<void> } }).locks;
    if (locks) {
      const controller = new AbortController();
      this.monitorLock = controller;
      void locks
        .request("ankuzo-music-monitor", { signal: controller.signal }, async () => {
          if (generation !== this.monitorGeneration) return;
          this.monitorOwner = true;
          this.emit();
          await new Promise<void>((resolve) => {
            this.monitorRelease = resolve;
          });
          if (generation === this.monitorGeneration) {
            this.monitorOwner = false;
            this.emit();
          }
        })
        .catch(() => {});
    } else {
      const claim = () => {
        const lease = readStorage<{ player?: string; until?: number } | null>(MONITOR_LEASE, null);
        if (!lease || !lease.until || lease.until < Date.now() || lease.player === this.monitorPlayerId) {
          saveStorage(MONITOR_LEASE, { player: this.monitorPlayerId, until: Date.now() + 2500 });
          this.monitorOwner = readStorage<{ player?: string } | null>(MONITOR_LEASE, null)?.player === this.monitorPlayerId;
        } else {
          this.monitorOwner = false;
        }
        this.emit();
      };
      claim();
      this.monitorTimer = window.setInterval(claim, 1000);
    }
  }

  private monitorPlayerId = crypto.randomUUID();

  private stopMonitor() {
    this.monitorGeneration += 1;
    this.monitorLock?.abort();
    this.monitorLock = null;
    this.monitorRelease?.();
    this.monitorRelease = null;
    if (this.monitorTimer !== null) {
      clearInterval(this.monitorTimer);
      this.monitorTimer = null;
    }
    this.monitorOwner = false;
  }

  setMonitorEnabled(value: boolean) {
    this.monitorEnabled = value;
    saveStorage(MONITOR_ENABLED, value);
    this.reserveMonitor();
    this.syncPreview();
    this.emit();
  }

  setMonitorVolume(value: number) {
    this.monitorVolume = clamp(value, 0, 1);
    saveStorage(MONITOR_VOLUME, this.monitorVolume);
    this.syncPreview();
    this.emit();
  }

  // ── Progress & seek ──────────────────────────────────────────────────────

  private clearPendingSeek() {
    if (this.pendingSeek) {
      clearTimeout(this.pendingSeek.timer);
      this.pendingSeek = null;
    }
  }

  progressValue() {
    const state = this.state;
    const duration = Number(state?.current?.duration) || 0;
    if (this.pendingSeek) return Math.max(0, Math.min(duration || this.pendingSeek.position, this.pendingSeek.position));
    if (this.scrubValue !== null) return Math.max(0, Math.min(duration || this.scrubValue, this.scrubValue));
    const video = this.video;
    const local =
      this.previewOwner &&
      state?.playing &&
      state?.current &&
      video &&
      video.dataset.id === state.current.id &&
      !video.seeking &&
      Number.isFinite(video.currentTime) &&
      video.readyState >= 1;
    if (local && video) return Math.max(0, Math.min(duration || video.currentTime, video.currentTime));
    const anchor = this.progressAnchor;
    if (!anchor || anchor.trackId !== (state?.current?.id || null)) {
      return Math.max(0, Math.min(duration, Number(state?.position) || 0));
    }
    let position = anchor.position;
    if (anchor.playing && state?.playing && anchor.epoch === state.epoch && state.playerConnected !== false) {
      const budget = Math.max(0, 3000 - anchor.serverAge);
      position += Math.min(budget, Math.max(0, performance.now() - anchor.at)) / 1000;
    }
    return Math.max(0, Math.min(duration, position));
  }

  scrub(value: number) {
    if (!this.state?.current) return;
    const duration = Number(this.state.current.duration) || 0;
    this.scrubValue = Math.max(0, Math.min(duration || value, value));
    clearTimeout(this.scrubTimer);
    this.scrubTimer = window.setTimeout(() => this.commitScrub(), 320);
  }

  commitScrub() {
    if (this.scrubValue === null) return;
    const target = this.scrubValue;
    this.scrubValue = null;
    clearTimeout(this.scrubTimer);
    this.startSeek(target);
  }

  private startSeek(target: number) {
    const state = this.state;
    if (!state?.current) return;
    const duration = Number(state.current.duration) || 0;
    const position = Math.max(0, Math.min(duration || target, target));
    const trackId = state.current.id;
    if (this.pendingSeek) clearTimeout(this.pendingSeek.timer);
    const token = ++this.seekToken;
    this.pendingSeek = {
      position,
      trackId,
      token,
      timer: window.setTimeout(() => {
        if (this.pendingSeek?.token !== token) return;
        this.pendingSeek = null;
        this.say("feedback", "Перемотка не подтверждена. Проверяем состояние…", true);
        this.kickPoll();
      }, 5000),
    };
    const video = this.video;
    if (this.previewOwner && video && video.dataset.id === trackId && Number.isFinite(video.duration) && Math.abs(video.currentTime - position) > 0.2) {
      try {
        video.currentTime = Math.max(0, Math.min(position, video.duration));
      } catch {
        /* metadata may be unavailable */
      }
    }
    void this.command("seek", { position })
      .then(() => {
        if (this.pendingSeek?.token !== token) return;
        clearTimeout(this.pendingSeek.timer);
        this.pendingSeek = null;
        this.emit();
      })
      .catch((error: unknown) => {
        if (this.pendingSeek?.token === token) {
          clearTimeout(this.pendingSeek.timer);
          this.pendingSeek = null;
        }
        this.say("feedback", error instanceof Error ? error.message : String(error), true);
        void this.poll();
      });
  }

  // ── Actions ──────────────────────────────────────────────────────────────

  async addTrack(url: string) {
    if (!url.trim()) throw Error("Вставьте ссылку на трек");
    await this.command("add", { url: url.trim() });
    this.say("add", "Добавлено. Готовим трек на сервере");
  }

  async playPause() {
    if (!this.state) return;
    await this.command(this.state.playing ? "pause" : "play");
  }

  async skipTrack() {
    await this.command("skip");
  }

  async itemAction(action: string, id: string) {
    await this.command(action, { id });
    if (action === "refund" || action === "complete") this.say("feedback", action === "refund" ? "Баллы возвращены" : "Готово");
  }

  async moveTrack(id: string, direction: -1 | 1) {
    const state = this.state;
    if (!state) return;
    const items = state.items.filter((item) => ["ready", "resolving"].includes(item.status));
    const index = items.findIndex((item) => item.id === id);
    if (index < 0) return;
    const beforeId = direction < 0 ? items[index - 1]?.id : items[index + 2]?.id || null;
    if (direction < 0 && !beforeId) return;
    await this.command("move", { id, beforeId });
    this.say("feedback", "Порядок очереди сохранён");
  }

  async moveBefore(id: string, beforeId: string | null) {
    if (beforeId === id) return;
    try {
      await this.command("move", { id, beforeId });
      this.say("feedback", "Порядок очереди сохранён");
    } catch (error) {
      this.say("feedback", error instanceof Error ? error.message : String(error), true);
      void this.poll();
    }
  }

  async updateSetting(patch: Partial<MusicSettings>) {
    try {
      await this.command("settings", { settings: patch });
    } catch (error) {
      this.say("feedback", error instanceof Error ? error.message : String(error), true);
      void this.poll();
    }
  }

  async saveSettings(settings: { maxDuration: number; maxQueue: number; allowSearch: boolean }) {
    await this.command("settings", { settings });
    this.say("settings", "Настройки сохранены");
  }

  async saveRefundPolicy(autoRefund: boolean) {
    await this.command("settings", { settings: { autoRefund } });
    this.say("refund", "Правило возврата сохранено");
  }

  async connectTwitch() {
    try {
      await this.api("twitch/connect", {});
      this.notifyLog("Twitch: запрос подключения выполнен", "info");
    } catch (error) {
      this.notifyLog("Twitch: ошибка подключения — " + (error instanceof Error ? error.message : String(error)), "error");
      throw error;
    }
    await this.poll();
    if (this.state) this.notifyTwitch(this.state.twitch, true);
  }

  private async loadRewards() {
    this.rewardsLoaded = true;
    try {
      const { rewards } = await this.api<{ rewards: RewardInfo[] }>("twitch/rewards");
      this.rewards = Array.isArray(rewards) ? rewards : [];
      this.emit();
    } catch (error) {
      this.say("reward", error instanceof Error ? error.message : String(error), true);
      this.rewardsLoaded = false;
      this.rewardsRetryAt = Date.now() + 30000;
    }
  }

  async selectReward(id: string) {
    if (!id) throw Error("Выберите награду");
    await this.api("twitch/reward", { id });
    this.notifyLog("Награда Twitch выбрана", "ok");
    this.say("reward", "Награда подключена");
    await this.poll();
  }

  async createReward(title: string, cost: number) {
    await this.command("settings", { settings: { rewardTitle: title.trim(), rewardCost: Number(cost) } });
    await this.api("twitch/reward", {});
    this.notifyLog("Награда Twitch создана", "ok");
    this.say("reward", "Награда создана. Зрители могут заказывать треки");
    this.rewardsLoaded = false;
    await this.poll();
  }

  async connectYandex() {
    await this.api("yandex/connect", {});
    this.notifyLog("Яндекс Музыка: запрос подключения выполнен", "info");
    await this.poll();
  }

  async connectVk() {
    await this.api("vk/connect", {});
    this.notifyLog("VK: запрос подключения выполнен", "info");
    this.vkStamp = "";
    await this.poll();
  }

  async background(action: string, extra: Record<string, unknown> = {}) {
    const next = await this.api<MusicState>("background", { action, ...extra });
    this.applyState(next);
    this.say("bg", action === "source" ? "Готовим музыку. Заказы дождутся конца фонового трека." : "Готово");
  }

  private async loadLibrary() {
    this.libraryLoaded = true;
    try {
      const data = await this.api<{ likesCount?: number; playlists?: PlaylistInfo[] }>("yandex/library");
      this.libraryLikes = Number.isFinite(data.likesCount) ? Number(data.likesCount) : null;
      this.libraryPlaylists = Array.isArray(data.playlists) ? data.playlists : [];
      this.emit();
    } catch (error) {
      this.libraryLoaded = false;
      this.libraryRetryAt = Date.now() + 30000;
      this.say("bg", error instanceof Error ? error.message : String(error), true);
    }
  }

  setSearchScope(scope: SearchScope) {
    this.searchScope = scope;
    this.searchSerial += 1;
    this.searchResults = [];
    this.clearMessage("bgSearch");
    this.emit();
  }

  clearSearchResults() {
    this.searchResults = [];
    this.emit();
  }

  async search(query: string) {
    const trimmed = query.trim();
    if (!trimmed) {
      this.say("bgSearch", "Введите запрос", true);
      return;
    }
    const serial = ++this.searchSerial;
    const scope = this.searchScope;
    this.say("bgSearch", scope === "playlist" ? "Ищем плейлисты…" : "Ищем треки…");
    try {
      const data = await this.api<{ tracks?: SearchTrack[]; playlists?: SearchPlaylist[] }>(
        "yandex/search?q=" + encodeURIComponent(trimmed) + "&type=" + scope,
      );
      if (serial !== this.searchSerial) return;
      const results = scope === "playlist" ? data.playlists || [] : data.tracks || [];
      this.searchResults = results;
      this.say("bgSearch", results.length ? searchScopeCopy[scope].hint : searchScopeCopy[scope].empty);
    } catch (error) {
      if (serial === this.searchSerial) {
        this.searchResults = [];
        this.say("bgSearch", error instanceof Error ? error.message : String(error), true);
      }
    }
  }

  async copyOverlayLink() {
    const url = this.state?.overlayUrl;
    if (!url) return;
    const full = new URL(url, location.href).href;
    try {
      await navigator.clipboard.writeText(full);
      this.say("copy", "Ссылка скопирована. Вставьте её в источник «Браузер» OBS");
      return;
    } catch {
      /* fallback below */
    }
    const area = document.createElement("textarea");
    area.value = full;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    this.say("copy", ok ? "Ссылка скопирована. Вставьте её в источник «Браузер» OBS" : "Скопируйте ссылку из поля вручную");
  }

  // ── Lifecycle ────────────────────────────────────────────────────────────

  start() {
    if (this.started) return;
    this.started = true;
    const onVisibility = () => {
      clearTimeout(this.pollTimer);
      clearTimeout(this.previewTimer);
      this.pollTimer = 0;
      this.previewTimer = 0;
      this.pollEpoch += 1;
      if (document.hidden) return;
      this.pollFailures = 0;
      void this.pollLoop();
      this.previewLoop();
      this.syncPreview();
    };
    const onOnline = () => {
      if (document.hidden) return;
      this.pollFailures = 0;
      this.kickPoll();
    };
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== window.parent) return;
      if (event.data?.type === "ankuzo:refresh") {
        this.pollFailures = 0;
        this.kickPoll();
      } else if (event.data?.type === "ankuzo:music-twitch-action" && event.data.action === "connect") {
        void this.connectTwitch().catch((error: unknown) => this.say("feedback", error instanceof Error ? error.message : String(error), true));
      }
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === MONITOR_ENABLED) {
        this.monitorEnabled = readStorage(MONITOR_ENABLED, true) === true;
        this.reserveMonitor();
        this.syncPreview();
        this.emit();
      }
      if (event.key === MONITOR_VOLUME) {
        const value = Number(readStorage(MONITOR_VOLUME, 0.7));
        this.monitorVolume = Number.isFinite(value) ? clamp(value, 0, 1) : 0.7;
        this.syncPreview();
        this.emit();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("online", onOnline);
    window.addEventListener("message", onMessage);
    window.addEventListener("storage", onStorage);
    this.cleanup = () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("message", onMessage);
      window.removeEventListener("storage", onStorage);
    };
    this.reserveMonitor();
    this.pollLoop();
    this.previewLoop();
  }

  dispose() {
    if (!this.started) return;
    this.started = false;
    this.cleanup?.();
    this.cleanup = null;
    clearTimeout(this.pollTimer);
    clearTimeout(this.previewTimer);
    clearTimeout(this.scrubTimer);
    clearTimeout(this.pendingSeek?.timer);
    this.stopMonitor();
    this.videoCleanup?.();
    this.videoCleanup = null;
    this.video = null;
  }
}

export function createMusicController() {
  return new MusicController();
}
