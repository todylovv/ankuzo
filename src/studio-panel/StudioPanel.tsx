/* oxlint-disable react/set-state-in-effect, react-hooks/exhaustive-deps -- form mirrors the server snapshot while not dirty */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiMic,
  FiMusic,
  FiRefreshCw,
  FiSkipForward,
  FiSquare,
  FiX,
} from "react-icons/fi";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import {
  createStudioController,
  logSources,
  sceneTitles,
  type SceneName,
  type StudioSnapshot,
} from "./StudioController";
import { createSpeechController } from "./SpeechController";
import { SpeechPanel } from "./SpeechPanel";

type View = "scenes" | "music" | "background" | "playback" | "rewards" | "alerts" | "speech";

const VIEWS: View[] = ["scenes", "music", "background", "playback", "rewards", "alerts", "speech"];
const MUSIC_VIEWS: View[] = ["music", "background", "playback", "rewards"];
const VIEW_TITLES: Record<View, { title: string; description: string }> = {
  scenes: { title: "Сцены и эфир", description: "Всё, что зрители видят в кадре." },
  music: { title: "Музыка", description: "Текущий трек, заказы зрителей и твой фон." },
  background: { title: "Фоновая музыка", description: "Моя волна, коллекция и поиск Яндекс Музыки." },
  playback: { title: "Настройки музыки", description: "Лимиты очереди, воспроизведение и музыкальные сервисы." },
  rewards: { title: "Баллы и награды", description: "Награды канала и правила возврата. Каждая механика настраивается отдельно." },
  alerts: { title: "Оповещения", description: "Фоллоу, подписки и донаты — в одном месте." },
  speech: { title: "Речь и реакции", description: "Микрофон, распознавание и счётчик мата." },
};

const NAV_ITEMS: { view: View; label: string; icon: React.ReactNode }[] = [
  { view: "scenes", label: "Сцены", icon: <ScenesIcon /> },
  { view: "music", label: "Музыка", icon: <FiMusic aria-hidden="true" /> },
  { view: "rewards", label: "Баллы", icon: <RewardsIcon /> },
  { view: "alerts", label: "Оповещения", icon: <BellIcon /> },
  { view: "speech", label: "Речь", icon: <FiMic aria-hidden="true" /> },
];

function ScenesIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 21h8m-4-4v4" />
    </svg>
  );
}

function RewardsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 9h5a3 3 0 0 1 0 6H9m0-8v10m-2-4h8" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
    </svg>
  );
}

type SceneFormState = {
  title: string;
  subtitle: string;
  timerLabel: string;
  minutes: string;
  finishText: string;
  motion: "full" | "light" | "off";
  overlayVisible: boolean;
  showCards: boolean;
  showSubtitle: boolean;
  showBackground: boolean;
  appearanceMode: "always" | "periodic";
  interval: string;
  visibleSeconds: string;
  position: string;
  size: string;
  opacity: string;
  marginX: string;
  marginY: string;
  shape: "square" | "circle" | "rectangle";
  width: string;
  height: string;
  x: string;
  y: string;
  coverVisible: boolean;
  chatEnabled: boolean;
  chatLines: "1" | "2";
  chatDuration: string;
};

function fromSettings(settings: Record<string, any> | undefined): SceneFormState {
  const s = settings || {};
  return {
    title: s.title ?? "Скоро начнём",
    subtitle: s.subtitle ?? "",
    timerLabel: s.timerLabel ?? "До начала эфира",
    minutes: String(s.minutes ?? 5),
    finishText: s.finishedText ?? "Начинаем",
    motion: !s.motion ? "off" : s.quality === "light" ? "light" : "full",
    overlayVisible: s.overlayVisible ?? true,
    showCards: s.showCards ?? true,
    showSubtitle: s.showSubtitle ?? true,
    showBackground: s.showBackground ?? false,
    appearanceMode: s.appearanceMode === "periodic" ? "periodic" : "always",
    interval: String((s.intervalSeconds ?? 300) / 60),
    visibleSeconds: String(s.visibleSeconds ?? 15),
    position: s.position ?? "bottom-left",
    size: s.size ?? "standard",
    opacity: String(s.opacity ?? 100),
    marginX: String(s.marginX ?? 40),
    marginY: String(s.marginY ?? 36),
    shape: ["square", "circle", "rectangle"].includes(s.shape) ? s.shape : "square",
    width: String(s.width ?? 360),
    height: String(s.height ?? 360),
    x: String(s.x ?? 0),
    y: String(s.y ?? 0),
    coverVisible: s.coverVisible ?? true,
    chatEnabled: s.chatEnabled ?? true,
    chatLines: String(s.chatLines ?? 2) === "1" ? "1" : "2",
    chatDuration: String(s.chatDuration ?? 15),
  };
}

function payloadFromForm(scene: SceneName, form: SceneFormState) {
  return {
    title: form.title,
    timerLabel: form.timerLabel,
    subtitle: form.subtitle,
    minutes: Number(form.minutes),
    finishedText: form.finishText,
    motion: form.motion !== "off",
    quality: form.motion === "light" ? "light" : "full",
    ...(scene === "overlay"
      ? {
          overlayVisible: form.overlayVisible,
          showCards: form.showCards,
          showSubtitle: form.showSubtitle,
          position: form.position,
          size: form.size,
          opacity: Number(form.opacity),
          marginX: Number(form.marginX),
          marginY: Number(form.marginY),
          showBackground: form.showBackground,
          appearanceMode: form.appearanceMode,
          intervalSeconds: Number(form.interval) * 60,
          visibleSeconds: Number(form.visibleSeconds),
        }
      : {}),
    ...(scene === "mapcover"
      ? {
          shape: form.shape,
          width: Number(form.width),
          height: Number(form.height),
          x: Number(form.x),
          y: Number(form.y),
          coverVisible: form.coverVisible,
          chatEnabled: form.chatEnabled,
          chatLines: Number(form.chatLines),
          chatDuration: Number(form.chatDuration),
        }
      : {}),
  };
}

function formatClock(ms: number) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function Tick({ children, interval = 250 }: { children: (now: number) => React.ReactNode; interval?: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), interval);
    return () => clearInterval(id);
  }, [interval]);
  return <>{children(now)}</>;
}

function SceneView({ controller, snap }: { controller: ReturnType<typeof createStudioController>; snap: StudioSnapshot }) {
  const scene = snap.scene;
  const sceneState = snap.sceneState;
  const settings = sceneState?.settings;
  const widget = scene === "overlay" || scene === "mapcover";
  const [sourceMode, setSourceMode] = useState<"widget" | "canvas">("widget");
  const compact = widget && sourceMode === "widget";
  const [sourceMetrics, setSourceMetrics] = useState<{ width: number; height: number } | null>(null);
  const [form, setForm] = useState<SceneFormState>(() => fromSettings(settings));
  const [dirty, setDirty] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const [replaceConfirm, setReplaceConfirm] = useState(false);
  const [copied, setCopied] = useState(false);
  const previewFrame = useRef<HTMLIFrameElement>(null);
  const frameBox = useRef<HTMLDivElement>(null);
  const previewWrap = useRef<HTMLDivElement>(null);
  const copiedTimer = useRef<number | undefined>(undefined);
  const lastScene = useRef(scene);

  useEffect(() => {
    if (lastScene.current !== scene) {
      lastScene.current = scene;
      setDirty(false);
      setSourceMetrics(null);
      setShowLink(false);
      setReplaceConfirm(false);
      setForm(fromSettings(sceneState?.settings));
      return;
    }
    if (sceneState && !dirty) setForm(fromSettings(sceneState.settings));
  }, [scene, sceneState, dirty]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin || event.source !== previewFrame.current?.contentWindow) return;
      if (event.data?.type !== "ankuzo-widget-size" || event.data.scene !== scene) return;
      const { width, height } = event.data as { width: number; height: number };
      if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 2000 || height > 2000) return;
      setSourceMetrics({ width, height });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [scene]);

  useEffect(() => {
    setSourceMetrics(null);
  }, [scene, sourceMode]);

  const dimensions = useMemo(() => {
    if (!compact) return { width: 1920, height: 1080 };
    if (sourceMetrics) return sourceMetrics;
    if (scene === "mapcover" && settings) return { width: Number(settings.width) || 360, height: Number(settings.height) || 360 };
    return null;
  }, [compact, sourceMetrics, scene, settings]);

  useEffect(() => {
    const box = frameBox.current;
    const frame = previewFrame.current;
    const wrap = previewWrap.current;
    if (!box || !frame || !wrap) return;
    const fit = () => {
      if (!dimensions) return;
      const available = box.clientWidth;
      if (!available) return;
      frame.style.width = `${dimensions.width}px`;
      frame.style.height = `${dimensions.height}px`;
      frame.style.transform = `scale(${available / dimensions.width})`;
      wrap.style.aspectRatio = `${dimensions.width} / ${dimensions.height}`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    return () => observer.disconnect();
  }, [dimensions]);

  useEffect(() => () => clearTimeout(copiedTimer.current), []);

  const markDirty = (next: SceneFormState) => {
    setForm(next);
    setDirty(true);
    controller.setFeedback("Есть изменения — примени их к сцене.");
  };
  const update = <K extends keyof SceneFormState>(key: K, value: SceneFormState[K]) => markDirty({ ...form, [key]: value });

  const save = async () => {
    const ok = await controller.saveSettings(payloadFromForm(scene, form));
    if (ok) setDirty(false);
    return ok;
  };
  const saveIfDirty = async () => (dirty ? await save() : true);

  const page = scene === "starting" ? "scene.html" : scene === "break" ? "break.html" : scene === "overlay" ? "overlay.html" : "mapcover.html";
  const previewSrc = page + (compact ? "?widget=1" : "");
  const sceneLink = page + (compact ? "?widget=1" : "");
  const rawLink = snap.link.url;
  const effectiveLink = rawLink ? (() => { const url = new URL(rawLink); if (compact) url.searchParams.set("widget", "1"); else url.searchParams.delete("widget"); return url.href; })() : "";
  const linkText = rawLink ? (compact ? "Отдельный виджет · " + (dimensions ? `${dimensions.width} × ${dimensions.height}` : "…") : "Холст 1920 × 1080") : "Предпросмотр · 16:9";
  const connectionText = snap.connection === "ok" ? "Пульт подключён" : snap.connection === "error" ? "Нет связи с сервером · переподключаемся…" : "Загружаем сцену…";
  const periodic = scene === "overlay" && form.appearanceMode === "periodic";
  const rectangle = form.shape === "rectangle";

  const copyLink = async () => {
    if (!effectiveLink) return;
    try {
      await navigator.clipboard.writeText(effectiveLink);
      setCopied(true);
      controller.setLinkFeedback("Готово. Вставь URL в «Браузер»" + (dimensions ? ` и задай ${dimensions.width} × ${dimensions.height} px` : "") + ".");
      clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setShowLink(true);
      controller.setLinkFeedback("Ссылка выделена. Скопируй её вручную: Ctrl+C или удержание на телефоне.");
      requestAnimationFrame(() => (document.getElementById("scene-url") as HTMLInputElement | null)?.select());
    }
  };

  const switchScene = async (next: string) => {
    if (next === scene) return;
    if (!(await saveIfDirty())) return;
    controller.selectScene(next as SceneName);
  };

  const timerAction = async (action: "toggle" | "reset") => {
    if (!(await saveIfDirty())) return;
    if (action === "toggle") await controller.toggleTimer();
    else await controller.resetTimer();
  };

  return (
    <div className="sp-scenes">
      <div className="sp-scene-head">
        <div>
          <GlassTabs<SceneName>
            aria-label="Настраиваемая сцена"
            options={(["starting", "break", "overlay", "mapcover"] as SceneName[]).map((name) => ({ value: name, label: sceneTitles[name] }))}
            value={scene}
            onValueChange={(value) => void switchScene(value)}
            size="md"
            className="sp-scene-tabs"
          />
          <p className="sp-note">
            {scene === "overlay"
              ? "Текст, размещение и появление поверх игры."
              : scene === "mapcover"
                ? "Миникарта закрыта, чат — на обороте карты."
                : "Отдельные надписи и таймер для каждой сцены."}
          </p>
        </div>
      </div>

      <div className="sp-scene-grid">
        <div className="sp-scene-preview-column">
          <GlassCard className="sp-preview-card" tint={0.42} blur={2.2}>
            <div className={`sp-preview-frame preview-frame${widget ? " overlay-preview" : ""}`}>
              <div ref={frameBox} className={`sp-preview-box${compact ? " compact" : ""}`}>
                <div ref={previewWrap} className="sp-preview-wrap">
                  <iframe
                    ref={previewFrame}
                    id="preview"
                    title="Предпросмотр сцены Ankuzo"
                    src={previewSrc}
                    tabIndex={-1}
                  />
                </div>
              </div>
            </div>
            <div className="sp-preview-caption">
              <span id="preview-kind">{linkText}</span>
              <span id="connection" role="status" className={snap.connection === "error" ? "error" : ""}>
                {connectionText}
              </span>
            </div>
            <div className="sp-preview-links">
              <a className="sp-text-link" href={sceneLink} target="_blank" rel="noopener noreferrer">
                Открыть сцену <FiArrowUpRight aria-hidden="true" />
              </a>
              <a className="sp-text-link" id="layout-link" href="layout.html" target="_blank" rel="noopener noreferrer" hidden={!widget}>
                Макет стрима и размещение в OBS <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </GlassCard>

          <GlassCard className="sp-obs-link" id="obs-link-panel" tint={0.42} blur={2.2}>
            <div className="sp-card-head">
              <div>
                <p className="sp-kicker">OBS</p>
                <h2 className="sp-card-title" id="obs-title">
                  Подключить к OBS
                </h2>
              </div>
              <span className="sp-status-note" id="source-dimensions">
                {dimensions ? `${dimensions.width} × ${dimensions.height}` : "Определяем размер…"}
              </span>
            </div>
            <p className="sp-note">В свойствах «Браузера»: <strong id="obs-source-configuration">{dimensions ? `${dimensions.width} × ${dimensions.height}` : "Определяем размер…"} · 60 FPS</strong></p>
            {widget ? (
              <div className="sp-field">
                <span className="sp-caption">Размер источника</span>
                <GlassSelect
                  label="Формат источника"
                  options={[
                    { value: "widget", label: "По размеру элемента" },
                    { value: "canvas", label: "Весь холст — старый формат" },
                  ]}
                  value={sourceMode}
                  onValueChange={(value) => setSourceMode(value === "canvas" ? "canvas" : "widget")}
                />
              </div>
            ) : null}
            <div className="sp-url-row">
              <div className="sp-url-field">
                <GlassInput
                  id="scene-url"
                  readOnly
                  clearable={false}
                  value={showLink ? effectiveLink : effectiveLink ? "Личная ссылка скрыта" : "Готовим ссылку…"}
                  aria-label="Личная ссылка для OBS"
                  className="w-full"
                  inputClassName="text-[13px]"
                  disabled={!effectiveLink}
                  onFocus={(event) => event.currentTarget.select()}
                />
              </div>
              <GlassButton
                id="copy-url"
                size="md"
                material="tinted"
                className="bg-[#d6215a] text-white"
                disabled={!effectiveLink || snap.link.busy}
                onClick={() => void copyLink()}
              >
                {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />} {copied ? "Скопировано" : "Скопировать ссылку"}
              </GlassButton>
              <GlassButton id="show-url" size="md" disabled={!effectiveLink} aria-expanded={showLink} onClick={() => setShowLink((value) => !value)}>
                {showLink ? "Скрыть ссылку" : "Показать ссылку"}
              </GlassButton>
            </div>
            <p id="link-feedback" className={`feedback${snap.link.error ? " error" : ""}`} role="status" aria-live="polite">
              {snap.link.feedback}
            </p>
            <div className="sp-url-actions">
              <GlassButton
                id="retry-link"
                size="sm"
                hidden={!snap.link.error}
                disabled={snap.link.busy}
                onClick={() => void controller.loadLink()}
              >
                <FiRefreshCw aria-hidden="true" /> Повторить загрузку
              </GlassButton>
              <GlassButton
                id="replace-link"
                size="sm"
                disabled={!effectiveLink || snap.link.busy}
                aria-expanded={replaceConfirm}
                onClick={() => setReplaceConfirm(true)}
              >
                Заменить ссылку
              </GlassButton>
            </div>
            {replaceConfirm ? (
              <div id="replace-confirm" className="sp-confirm" role="region" aria-label="Замена OBS-ссылки">
                <p>Все старые ссылки начнут, перерыв, оверлей и миникарту перестанут работать. После замены скопируй новую ссылку и вставь её в OBS.</p>
                <div className="sp-buttons">
                  <GlassButton
                    size="sm"
                    onClick={() => {
                      setReplaceConfirm(false);
                      document.getElementById("replace-link")?.focus();
                    }}
                  >
                    Оставить текущую
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    material="tinted"
                    className="bg-[#d6215a] text-white"
                    disabled={snap.link.busy}
                    onClick={() => {
                      setReplaceConfirm(false);
                      void controller.loadLink(true);
                    }}
                  >
                    Заменить
                  </GlassButton>
                </div>
              </div>
            ) : null}
            <p className="sp-note">Ссылка открывает только выбранную сцену. Не публикуй её: любой, у кого она есть, сможет смотреть сцену.</p>
          </GlassCard>
        </div>

        <div className="sp-scene-side">
          {!widget ? (
            <GlassCard className="sp-timer-card" tint={0.42} blur={2.2}>
              <Tick interval={100}>
                {(now) => {
                  if (!sceneState) {
                    return (
                      <>
                        <div className="sp-timer-head">
                          <h2 className="sp-card-title">Таймер</h2>
                        </div>
                        <div className="sp-clock-row">
                          <output id="control-time" className="sp-clock">05:00</output>
                        </div>
                      </>
                    );
                  }
                  const remaining = sceneState.timer.running ? Math.max(0, sceneState.timer.endAt - now - controller.offsetMs) : sceneState.timer.remainingMs;
                  const running = sceneState.timer.running && remaining > 0;
                  const finished = remaining <= 0;
                  const status = finished ? "Время вышло" : running ? "Идёт отсчёт" : "Ожидает запуска";
                  const hint = settings?.showTimer ? "Таймер виден зрителям." : running ? "Отсчёт идёт, таймер скрыт от зрителей." : "Запуск автоматически покажет таймер в кадре.";
                  return (
                    <>
                      <div className="sp-timer-head">
                        <h2 className="sp-card-title">Таймер</h2>
                        <Switch
                          label="В кадре"
                          checked={Boolean(settings?.showTimer)}
                          onChange={(checked) => {
                            void (async () => {
                              if (await saveIfDirty()) await controller.setVisible(checked);
                            })();
                          }}
                          size="sm"
                          color="#d6215a"
                        />
                      </div>
                      <div className="sp-clock-row" data-state={finished ? "finished" : running ? "running" : "idle"}>
                        <output id="control-time" className="sp-clock">
                          {formatClock(remaining)}
                        </output>
                        <span id="timer-status" className="sp-status-note">
                          {status}
                        </span>
                      </div>
                      <div className="sp-buttons sp-timer-actions">
                        <GlassButton
                          id="toggle-timer"
                          material="tinted"
                          className="bg-[#d6215a] text-white"
                          onClick={() => void timerAction("toggle")}
                        >
                          {remaining <= 0 ? "Заново" : running ? "Пауза" : "Запустить"}
                        </GlassButton>
                        <GlassButton id="reset-timer" onClick={() => void timerAction("reset")}>
                          Сбросить
                        </GlassButton>
                        <GlassButton id="add-time" onClick={() => void controller.addMinute()}>
                          +1 минута
                        </GlassButton>
                      </div>
                      <p id="timer-hint" className="sp-note">
                        {hint}
                      </p>
                    </>
                  );
                }}
              </Tick>
            </GlassCard>
          ) : null}

          <GlassCard className="sp-settings-card" tint={0.42} blur={2.2}>
            <div className="sp-card-head">
              <div>
                <p className="sp-kicker">{scene === "overlay" ? "Оверлей" : scene === "mapcover" ? "Миникарта" : "Сцена"}</p>
                <h2 className="sp-card-title">{scene === "overlay" ? "Настройки оверлея" : scene === "mapcover" ? "Настройки миникарты" : "Содержимое"}</h2>
              </div>
            </div>
            <form
              id="settings-form"
              className="sp-form"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                void save();
              }}
            >
              {scene !== "mapcover" ? (
                <label className="sp-field" id="title-field">
                  <span className="sp-caption" id="title-label">
                    {widget ? "Ник на виджете" : "Текст заставки"}
                  </span>
                  <GlassInput
                    id="title"
                    value={form.title}
                    onValueChange={(value) => update("title", value)}
                    maxLength={widget ? 24 : 80}
                    required
                    clearable={false}
                    className="w-full"
                  />
                </label>
              ) : null}
              {scene === "break" || scene === "overlay" ? (
                <label className="sp-field" id="subtitle-field">
                  <span className="sp-caption" id="subtitle-label">
                    {scene === "overlay" ? "Подпись под ником" : "Текст под заголовком"}
                  </span>
                  <GlassInput
                    id="subtitle"
                    value={form.subtitle}
                    onValueChange={(value) => update("subtitle", value)}
                    maxLength={scene === "overlay" ? 60 : 80}
                    clearable={false}
                    className="w-full"
                  />
                </label>
              ) : null}

              {!widget ? (
                <div id="countdown-fields" className="sp-form-stack">
                  <label className="sp-field">
                    <span className="sp-caption">Подпись таймера</span>
                    <GlassInput
                      id="timer-label"
                      value={form.timerLabel}
                      onValueChange={(value) => update("timerLabel", value)}
                      maxLength={80}
                      required
                      clearable={false}
                      className="w-full"
                    />
                  </label>
                  <div className="sp-grid-2">
                    <label className="sp-field">
                      <span className="sp-caption">Длительность, мин.</span>
                      <GlassInput
                        id="minutes"
                        type="number"
                        min={1}
                        max={120}
                        step={0.5}
                        inputMode="decimal"
                        value={form.minutes}
                        onValueChange={(value) => update("minutes", value)}
                        required
                        clearable={false}
                        className="w-full"
                      />
                    </label>
                    <label className="sp-field">
                      <span className="sp-caption">Когда время вышло</span>
                      <GlassInput
                        id="finish-text"
                        value={form.finishText}
                        onValueChange={(value) => update("finishText", value)}
                        maxLength={80}
                        required
                        clearable={false}
                        className="w-full"
                      />
                    </label>
                  </div>
                  <p className="sp-note">Изменение длительности сбросит отсчёт. 1,5 мин. = 01:30.</p>
                </div>
              ) : null}

              {scene === "overlay" ? (
                <div id="overlay-fields" className="sp-form-stack">
                  <div className="sp-switch-grid">
                    <Switch label="Оверлей в кадре" checked={form.overlayVisible} onChange={(checked) => update("overlayVisible", checked)} size="sm" color="#d6215a" />
                    <Switch label="Карты" checked={form.showCards} onChange={(checked) => update("showCards", checked)} size="sm" color="#d6215a" />
                    <Switch label="Подпись под ником" checked={form.showSubtitle} onChange={(checked) => update("showSubtitle", checked)} size="sm" color="#d6215a" />
                    <Switch label="Тёмная подложка под ником" checked={form.showBackground} onChange={(checked) => update("showBackground", checked)} size="sm" color="#d6215a" />
                  </div>
                  <GlassSelect
                    label="Когда показывать"
                    options={[
                      { value: "always", label: "Постоянно" },
                      { value: "periodic", label: "Появляться периодически" },
                    ]}
                    value={form.appearanceMode}
                    onValueChange={(value) => update("appearanceMode", value === "periodic" ? "periodic" : "always")}
                  />
                  {periodic ? (
                    <div id="overlay-schedule-fields" className="sp-form-stack">
                      <div className="sp-grid-2">
                        <label className="sp-field">
                          <span className="sp-caption">Каждые, мин.</span>
                          <GlassInput
                            id="overlay-interval"
                            type="number"
                            min={0.5}
                            max={60}
                            step={0.5}
                            inputMode="decimal"
                            value={form.interval}
                            onValueChange={(value) => update("interval", value)}
                            required
                            clearable={false}
                            className="w-full"
                          />
                        </label>
                        <label className="sp-field">
                          <span className="sp-caption">Показывать, сек.</span>
                          <GlassInput
                            id="overlay-duration"
                            type="number"
                            min={3}
                            max={Math.min(120, Math.max(3, Number(form.interval) * 60 - 1))}
                            inputMode="numeric"
                            value={form.visibleSeconds}
                            onValueChange={(value) => update("visibleSeconds", value)}
                            required
                            clearable={false}
                            className="w-full"
                          />
                        </label>
                      </div>
                      <p className="sp-note">Интервал считается между появлениями. После включения или изменения времени первый показ начнётся сразу.</p>
                    </div>
                  ) : null}
                  <p id="overlay-cycle-status" className="sp-note" role="status">
                    <Tick interval={1000}>
                      {(now) => {
                        if (!sceneState || !settings) return "";
                        if (!settings.overlayVisible) return "Оверлей скрыт. Включи «Оверлей в кадре», чтобы возобновить показ.";
                        if (settings.appearanceMode !== "periodic") return "Оверлей показывается постоянно.";
                        const appearance = sceneState.appearance;
                        const remaining = appearance?.nextChangeAt
                          ? Math.max(0, Math.ceil((appearance.nextChangeAt - now - controller.offsetMs) / 1000))
                          : 0;
                        return appearance?.visible ? `В кадре · скроется через ${remaining} сек.` : `Следующее появление через ${formatClock(remaining * 1000)}.`;
                      }}
                    </Tick>
                  </p>
                  <div data-source-placement hidden={compact} className="sp-form-stack">
                    <GlassSelect
                      label="Размещение"
                      options={[
                        { value: "bottom-left", label: "Слева внизу" },
                        { value: "bottom-center", label: "По центру внизу" },
                        { value: "bottom-right", label: "Справа внизу" },
                        { value: "top-left", label: "Слева вверху" },
                        { value: "top-right", label: "Справа вверху" },
                      ]}
                      value={form.position}
                      onValueChange={(value) => update("position", value || "bottom-left")}
                    />
                    <div className="sp-grid-2">
                      <GlassSelect
                        label="Размер"
                        options={[
                          { value: "small", label: "Маленький" },
                          { value: "standard", label: "Обычный" },
                          { value: "large", label: "Крупный" },
                        ]}
                        value={form.size}
                        onValueChange={(value) => update("size", value || "standard")}
                      />
                      <label className="sp-field">
                        <span className="sp-caption">Непрозрачность, %</span>
                        <GlassInput
                          id="overlay-opacity"
                          type="number"
                          min={40}
                          max={100}
                          inputMode="numeric"
                          value={form.opacity}
                          onValueChange={(value) => update("opacity", value)}
                          required
                          clearable={false}
                          className="w-full"
                        />
                      </label>
                    </div>
                    <div className="sp-grid-2">
                      <label className="sp-field">
                        <span className="sp-caption">Отступ по X, px</span>
                        <GlassInput
                          id="overlay-x"
                          type="number"
                          min={0}
                          max={300}
                          inputMode="numeric"
                          value={form.marginX}
                          onValueChange={(value) => update("marginX", value)}
                          required
                          clearable={false}
                          className="w-full"
                        />
                      </label>
                      <label className="sp-field">
                        <span className="sp-caption">Отступ по Y, px</span>
                        <GlassInput
                          id="overlay-y"
                          type="number"
                          min={0}
                          max={250}
                          inputMode="numeric"
                          value={form.marginY}
                          onValueChange={(value) => update("marginY", value)}
                          required
                          clearable={false}
                          className="w-full"
                        />
                      </label>
                    </div>
                    <p className="sp-note">X — от бокового края, Y — от верхнего или нижнего. При размещении по центру X не используется.</p>
                  </div>
                </div>
              ) : null}

              {scene === "mapcover" ? (
                <div id="mapcover-fields" className="sp-form-stack">
                  <Switch label="Закрывать миникарту" checked={form.coverVisible} onChange={(checked) => update("coverVisible", checked)} size="sm" color="#d6215a" />
                  <p className="sp-note">Основа закрывает радар и во время переворота.</p>
                  <div className="sp-grid-2">
                    <GlassSelect
                      label="Форма"
                      options={[
                        { value: "square", label: "Квадрат" },
                        { value: "circle", label: "Круг" },
                        { value: "rectangle", label: "Прямоугольник" },
                      ]}
                      value={form.shape}
                      onValueChange={(value) => update("shape", (value || "square") as SceneFormState["shape"])}
                    />
                    <label className="sp-field">
                      <span className="sp-caption">{rectangle ? "Ширина, px" : "Сторона, px"}</span>
                      <GlassInput
                        id="cover-width"
                        type="number"
                        min={120}
                        max={800}
                        inputMode="numeric"
                        value={form.width}
                        onValueChange={(value) => {
                          const next = { ...form, width: value, height: form.shape === "rectangle" ? form.height : value };
                          markDirty(next);
                        }}
                        required
                        clearable={false}
                        className="w-full"
                      />
                    </label>
                  </div>
                  {rectangle ? (
                    <label className="sp-field">
                      <span className="sp-caption">Высота, px</span>
                      <GlassInput
                        id="cover-height"
                        type="number"
                        min={120}
                        max={800}
                        inputMode="numeric"
                        value={form.height}
                        onValueChange={(value) => update("height", value)}
                        required
                        clearable={false}
                        className="w-full"
                      />
                    </label>
                  ) : null}
                  <div data-source-placement hidden={compact} className="sp-form-stack">
                    <div className="sp-grid-2">
                      <label className="sp-field">
                        <span className="sp-caption">Слева, px</span>
                        <GlassInput
                          id="cover-x"
                          type="number"
                          min={0}
                          max={Math.max(0, 1920 - Number(form.width))}
                          inputMode="numeric"
                          value={form.x}
                          onValueChange={(value) => update("x", value)}
                          required
                          clearable={false}
                          className="w-full"
                        />
                      </label>
                      <label className="sp-field">
                        <span className="sp-caption">Сверху, px</span>
                        <GlassInput
                          id="cover-y"
                          type="number"
                          min={0}
                          max={Math.max(0, 1080 - Number(form.height))}
                          inputMode="numeric"
                          value={form.y}
                          onValueChange={(value) => update("y", value)}
                          required
                          clearable={false}
                          className="w-full"
                        />
                      </label>
                    </div>
                    <p className="sp-note">X/Y — на холсте 1920 × 1080. Подгони по радару с запасом.</p>
                  </div>
                  <Switch label="Сообщения Twitch поверх" checked={form.chatEnabled} onChange={(checked) => update("chatEnabled", checked)} size="sm" color="#d6215a" />
                  {form.chatEnabled ? (
                    <div id="cover-chat-fields" className="sp-form-stack">
                      <div className="sp-grid-2">
                        <GlassSelect
                          label="Сообщений"
                          options={[
                            { value: "1", label: "Одно" },
                            { value: "2", label: "Два" },
                          ]}
                          value={form.chatLines}
                          onValueChange={(value) => update("chatLines", value === "1" ? "1" : "2")}
                        />
                        <label className="sp-field">
                          <span className="sp-caption">Видны, сек.</span>
                          <GlassInput
                            id="cover-chat-duration"
                            type="number"
                            min={5}
                            max={60}
                            inputMode="numeric"
                            value={form.chatDuration}
                            onValueChange={(value) => update("chatDuration", value)}
                            required
                            clearable={false}
                            className="w-full"
                          />
                        </label>
                      </div>
                      <p className="sp-note">Чат ankuzo на обороте. Для текста лучше размер от 300 × 280 px.</p>
                      <GlassButton
                        id="cover-chat-preview"
                        size="sm"
                        onClick={() => previewFrame.current?.contentWindow?.postMessage({ type: "ankuzo-chat-preview" }, location.origin)}
                      >
                        Показать пример в предпросмотре
                      </GlassButton>
                      <p className="sp-note">Пример виден только здесь.</p>
                      <p id="cover-chat-status" className="sp-note" role="status">
                        {snap.chatText}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}

              <GlassSelect
                label="Анимация"
                options={[
                  { value: "full", label: "Полная атмосфера" },
                  { value: "light", label: "Лёгкий режим" },
                  { value: "off", label: "Без движения" },
                ]}
                value={form.motion}
                onValueChange={(value) => update("motion", (value || "full") as SceneFormState["motion"])}
              />
              <GlassButton type="submit" material="tinted" className="bg-[#d6215a] text-white" disabled={!sceneState}>
                Применить к сцене <FiArrowUpRight aria-hidden="true" />
              </GlassButton>
              <p id="feedback" className={`feedback${snap.feedback.error ? " error" : ""}`} role="status" aria-live="polite">
                {snap.feedback.text}
              </p>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

type FrameHealth = "unknown" | "online" | "offline";
type DockState = { title: string; label: string; cover: string; time: string; playLabel: string; playDisabled: boolean; skipDisabled: boolean; queued: number };

function emptyDock(): DockState {
  return { title: "", label: "", cover: "", time: "", playLabel: "Пауза / пуск", playDisabled: true, skipDisabled: true, queued: 0 };
}

export function StudioPanel() {
  const [controller] = useState(() => createStudioController());
  const snap = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const [speech] = useState(() => createSpeechController());
  const [view, setView] = useState<View>(() => {
    const hash = location.hash.slice(1) as View;
    return VIEWS.includes(hash) ? hash : "scenes";
  });
  const [frameLoaded, setFrameLoaded] = useState({ music: false, alerts: false });
  const [frameHealth, setFrameHealth] = useState<{ music: FrameHealth; alerts: FrameHealth }>({ music: "unknown", alerts: "unknown" });
  const [twitch, setTwitch] = useState<{ connected: boolean; error: boolean; pending: boolean; login: string } | null>(null);
  const [dock, setDock] = useState<DockState>(() => emptyDock());
  const musicFrame = useRef<HTMLIFrameElement>(null);
  const alertsFrame = useRef<HTMLIFrameElement>(null);
  const logDialog = useRef<HTMLDialogElement>(null);
  const [logFeedback, setLogFeedback] = useState("");
  const musicObserver = useRef<{ mutation?: MutationObserver; resize?: ResizeObserver }>({});
  const alertsObserver = useRef<{ resize?: ResizeObserver }>({});
  const musicPrepareTimer = useRef<number | undefined>(undefined);
  const alertsPrepareTimer = useRef<number | undefined>(undefined);
  const musicPrepareTries = useRef(0);
  const alertsPrepareTries = useRef(0);
  const viewRef = useRef(view);
  viewRef.current = view;
  const dockKey = useRef("");

  useEffect(() => {
    controller.start();
    speech.start();
    controller.appendLog("studio", "info", "Пульт студии открыт");
    return () => {
      controller.dispose();
      speech.dispose();
    };
  }, [controller, speech]);

  useEffect(() => {
    if (MUSIC_VIEWS.includes(view)) setFrameLoaded((current) => (current.music ? current : { ...current, music: true }));
    if (view === "alerts") setFrameLoaded((current) => (current.alerts ? current : { ...current, alerts: true }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const writeView = useCallback((next: View, writeHash = true) => {
    setView(next);
    if (writeHash && location.hash !== "#" + next) history.pushState(null, "", "#" + next);
    if (writeHash) window.scrollTo({ top: 0, behavior: "instant" });
    if (next === "alerts") setFrameLoaded((current) => (current.alerts ? current : { ...current, alerts: true }));
    if (MUSIC_VIEWS.includes(next)) setFrameLoaded((current) => (current.music ? current : { ...current, music: true }));
  }, []);

  useEffect(() => {
    const restore = () => {
      const hash = location.hash.slice(1) as View;
      writeView(VIEWS.includes(hash) ? hash : "scenes", false);
    };
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, [writeView]);

  // iff message bridge from embedded panels
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== location.origin) return;
      const fromMusic = event.source === musicFrame.current?.contentWindow;
      const fromAlerts = event.source === alertsFrame.current?.contentWindow;
      if (!fromMusic && !fromAlerts) return;
      const data = event.data;
      if (data?.type === "ankuzo:panel-log") {
        const panel = data.panel === "music" ? "music" : "alerts";
        const level = ["info", "ok", "warn", "error"].includes(data.level) ? data.level : "info";
        controller.appendLog(panel, level, String(data.text || ""));
      } else if (data?.type === "ankuzo:panel-status") {
        const panel = data.panel === "music" ? "music" : "alerts";
        setFrameHealth((current) => ({ ...current, [panel]: data.online ? "online" : "offline" }));
        if (panel === "music" && !data.online) setTwitch(null);
      } else if (data?.type === "ankuzo:music-twitch" && fromMusic) {
        const state = data.state || {};
        setTwitch({ connected: Boolean(state.connected), error: Boolean(state.error), pending: Boolean(state.pending), login: String(state.login || "") });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [controller]);

  const applyMusicPane = useCallback((target: View) => {
    const doc = musicFrame.current?.contentDocument;
    if (!doc?.body) return;
    const pane = MUSIC_VIEWS.includes(target) ? target : "music";
    doc.body.dataset.workspacePane = pane;
    musicFrame.current!.title = VIEW_TITLES[pane as View].title;
    const quick = doc.getElementById("bg-quick");
    const background = doc.getElementById("background-panel");
    const player = doc.querySelector(".player-column");
    if (quick && background && player) {
      if (pane === "background") {
        const title = background.querySelector(".workspace-section-title");
        if (title) title.after(quick);
        else background.prepend(quick);
      } else player.append(quick);
    }
  }, []);

  useEffect(() => {
    applyMusicPane(view);
  }, [view, frameLoaded.music, applyMusicPane]);

  const syncMusicDock = useCallback(() => {
    const doc = musicFrame.current?.contentDocument;
    if (!doc?.body) return;
    const title = doc.getElementById("track-title")?.textContent || "";
    const queued = Number(doc.getElementById("queue-count")?.textContent) || 0;
    const coverEl = doc.getElementById("compact-cover") as HTMLImageElement | null;
    let cover = "";
    if (coverEl && !coverEl.hidden && coverEl.getAttribute("src")) {
      try {
        cover = new URL(coverEl.getAttribute("src") || "", doc.baseURI).href;
      } catch {
        cover = "";
      }
    }
    const play = doc.getElementById("play") as HTMLButtonElement | null;
    const skip = doc.getElementById("skip") as HTMLButtonElement | null;
    const next: DockState = {
      title,
      label: queued > 0 ? `МУЗЫКА · ОЧЕРЕДЬ ${queued}` : "МУЗЫКА",
      cover,
      time: title ? `${doc.getElementById("elapsed")?.textContent || "0:00"} / ${doc.getElementById("duration")?.textContent || "0:00"}` : "",
      playLabel: play?.getAttribute("aria-label") || "Пауза / пуск",
      playDisabled: !play || play.disabled,
      skipDisabled: !skip || skip.disabled,
      queued,
    };
    const key = JSON.stringify(next);
    if (key === dockKey.current) return;
    dockKey.current = key;
    setDock(next);
  }, []);

  const prepareMusicFrame = useCallback(
    function prepareMusicFrame() {
      clearTimeout(musicPrepareTimer.current);
      const frame = musicFrame.current;
      const doc = frame?.contentDocument;
      if (!frame || !doc?.body || !doc.getElementById("play")) {
        musicPrepareTries.current += 1;
        if (musicPrepareTries.current < 100) {
          musicPrepareTimer.current = window.setTimeout(prepareMusicFrame, 100);
        } else {
          setFrameHealth((current) => ({ ...current, music: "offline" }));
          controller.appendLog("studio", "error", "Не удалось загрузить музыкальный пульт");
        }
        return;
      }
      musicPrepareTries.current = 0;
      doc.body.classList.add("workspace-embedded");
      musicObserver.current.mutation?.disconnect();
      musicObserver.current.resize?.disconnect();
      const mutation = new MutationObserver(() => syncMusicDock());
      mutation.observe(doc.body, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["disabled", "aria-label", "hidden", "src"],
      });
      musicObserver.current.mutation = mutation;
      const resize = new ResizeObserver(() => {
        const activeView = viewRef.current;
        if (activeView === "alerts" || activeView === "speech" || activeView === "scenes") return;
        const height = Math.ceil(doc.body.getBoundingClientRect().height);
        if (height > 0 && Math.abs(frame.getBoundingClientRect().height - height) > 3) frame.style.height = `${Math.max(480, height)}px`;
      });
      resize.observe(doc.body);
      musicObserver.current.resize = resize;
      setFrameLoaded((current) => (current.music ? current : { ...current, music: true }));
      setFrameHealth((current) => (current.music === "offline" ? { ...current, music: "unknown" } : current));
      applyMusicPane(viewRef.current);
      syncMusicDock();
    },
    [applyMusicPane, syncMusicDock, controller],
  );

  const prepareAlertsFrame = useCallback(
    function prepareAlertsFrame() {
      clearTimeout(alertsPrepareTimer.current);
      const frame = alertsFrame.current;
      const doc = frame?.contentDocument;
      if (!frame || !doc?.body || !doc.getElementById("alert-kind")) {
        alertsPrepareTries.current += 1;
        if (alertsPrepareTries.current < 100) {
          alertsPrepareTimer.current = window.setTimeout(prepareAlertsFrame, 100);
        } else {
          setFrameHealth((current) => ({ ...current, alerts: "offline" }));
          controller.appendLog("studio", "error", "Не удалось загрузить пульт оповещений");
        }
        return;
      }
      alertsPrepareTries.current = 0;
      doc.body.classList.add("workspace-embedded");
      alertsObserver.current.resize?.disconnect();
      const resize = new ResizeObserver(() => {
        if (viewRef.current !== "alerts") return;
        const height = Math.ceil(doc.body.getBoundingClientRect().height);
        if (height > 0 && Math.abs(frame.getBoundingClientRect().height - height) > 3) frame.style.height = `${Math.max(480, height)}px`;
      });
      resize.observe(doc.body);
      alertsObserver.current.resize = resize;
      setFrameLoaded((current) => (current.alerts ? current : { ...current, alerts: true }));
      setFrameHealth((current) => (current.alerts === "offline" ? { ...current, alerts: "unknown" } : current));
    },
    [controller],
  );

  useEffect(() => {
    const music = musicObserver.current;
    const alerts = alertsObserver.current;
    return () => {
      clearTimeout(musicPrepareTimer.current);
      clearTimeout(alertsPrepareTimer.current);
      music.mutation?.disconnect();
      music.resize?.disconnect();
      alerts.resize?.disconnect();
    };
  }, []);

  const toggleTwitch = () => {
    const frame = musicFrame.current;
    if (!frame?.contentWindow) return;
    frame.contentWindow.postMessage({ type: "ankuzo:music-twitch-action", action: "connect" }, location.origin);
  };

  const retryAll = () => {
    controller.appendLog("studio", "info", "Ручная проверка связи");
    controller.kickPoll();
    for (const frame of [musicFrame.current, alertsFrame.current]) {
      try {
        frame?.contentWindow?.postMessage({ type: "ankuzo:refresh" }, location.origin);
      } catch {
        /* ignore */
      }
    }
  };

  const offscreen = [
    snap.connection === "error" ? "Сцена" : null,
    frameHealth.music === "offline" ? "Музыка" : null,
    frameHealth.alerts === "offline" ? "Оповещения" : null,
  ].filter(Boolean) as string[];
  const isMusicView = MUSIC_VIEWS.includes(view);
  const title = VIEW_TITLES[view];
  const twitchLabel = !frameLoaded.music
    ? "Twitch не подключён"
    : frameHealth.music === "offline"
      ? "Twitch · нет связи"
      : twitch?.connected && !twitch.error
        ? "Twitch · " + (twitch.login || "ankuzo")
        : twitch?.connected && twitch.error
          ? "Twitch · нужна проверка"
          : "Twitch не подключён";
  const twitchConnected = Boolean(twitch?.connected && !twitch?.error);
  const musicPaneFor = (target: View) => {
    writeView(target);
    if (target === "music") {
      requestAnimationFrame(() => musicFrame.current?.contentDocument?.getElementById("queue-heading")?.scrollIntoView({ block: "start", behavior: "smooth" }));
    }
  };

  const openLog = () => {
    controller.markLogsRead();
    setLogFeedback("");
    if (logDialog.current && !logDialog.current.open) logDialog.current.showModal();
  };
  const closeLog = () => {
    logDialog.current?.close();
  };

  const copyLog = async () => {
    const lines = snap.logs.map((entry) => `${new Date(entry.time).toLocaleString("ru-RU")} · ${logSources[entry.source] || entry.source} · ${entry.text}`);
    const text = ["Ankuzo — журнал студии", ...(lines.length ? lines : ["Событий пока нет"])].join("\n");
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      ok = false;
    }
    setLogFeedback(ok ? "Журнал скопирован" : "Не удалось скопировать");
  };

  const frameHeightStyle = (kind: "music" | "alerts") => {
    const active = kind === "music" ? isMusicView : view === "alerts";
    return { display: active ? undefined : "none" };
  };

  return (
    <div className="st-root">
      <div className="st-backdrop" aria-hidden="true">
        <div className="st-orb st-orb-a" />
        <div className="st-orb st-orb-b" />
        <div className="st-orb st-orb-c" />
      </div>
      <a className="st-skip" href="#studio-main">
        К управлению
      </a>

      <aside className="st-rail" aria-label="Управление стримом">
        <a className="st-brand" href="/obs/" aria-label="Ankuzo — студия">
          Ankuzo<span>.</span>
        </a>
        <span className="st-kicker">Студия стрима</span>
        <nav className="st-nav" aria-label="Управление стримом">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.view}
              type="button"
              data-studio-view={item.view}
              aria-current={view === item.view ? "page" : undefined}
              onClick={() => writeView(item.view)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <nav className="st-music-links" aria-label="Разделы музыки" hidden={!isMusicView}>
          <button type="button" aria-current={view === "music" ? "page" : undefined} onClick={() => musicPaneFor("music")}>
            Плеер
          </button>
          <button type="button" aria-current={view === "background" ? "page" : undefined} onClick={() => writeView("background")}>
            Мой фон
          </button>
          <button type="button" aria-current={view === "playback" ? "page" : undefined} onClick={() => writeView("playback")}>
            Настройки и сервисы
          </button>
        </nav>
        <div className="st-rail-bottom">
          <button type="button" id="studio-log-open" className={snap.logUnread ? "has-alert" : ""} onClick={() => openLog()}>
            <span aria-hidden="true">≡</span> Журнал событий
          </button>
          <button type="button" id="studio-sources" onClick={() => { writeView("scenes"); requestAnimationFrame(() => document.getElementById("obs-link-panel")?.scrollIntoView({ block: "center", behavior: "smooth" })); }}>
            <span aria-hidden="true">↗</span> Источники OBS
          </button>
          <a href="/obs/auth/account">
            Аккаунт Twitch <span aria-hidden="true">↗</span>
          </a>
          <a className="st-back" href="/">
            На сайт Ankuzo <span aria-hidden="true">↗</span>
          </a>
        </div>
      </aside>

      <header className="st-top">
        <div className="st-breadcrumb">
          <span className="st-breadcrumb-root">Ankuzo</span>
          <span className="st-breadcrumb-sep" aria-hidden="true">
            /
          </span>
          <h1 id="studio-title" title={title.description}>
            {title.title}
          </h1>
        </div>
        <div className="st-top-right">
          <div id="studio-health" className="st-health" role="group" aria-label="Состояние сервисов">
            <span className="st-health-item" data-health="scenes" data-online={snap.connection === "ok" ? "true" : snap.connection === "error" ? "false" : "unknown"} role="status">
              <span>Сцена</span>
            </span>
            <span
              className="st-health-item"
              data-health="music"
              data-online={frameLoaded.music ? (frameHealth.music === "online" ? "true" : frameHealth.music === "offline" ? "false" : "unknown") : "unknown"}
              role="status"
              hidden={!frameLoaded.music}
            >
              <span>Музыка</span>
            </span>
            <span
              className="st-health-item"
              data-health="alerts"
              data-online={frameLoaded.alerts ? (frameHealth.alerts === "online" ? "true" : frameHealth.alerts === "offline" ? "false" : "unknown") : "unknown"}
              role="status"
              hidden={!frameLoaded.alerts}
            >
              <span>Оповещения</span>
            </span>
          </div>
          <div id="studio-twitch" className={`st-twitch${twitchConnected ? " is-on" : ""}`}>
            <span>{twitchLabel}</span>
            <button type="button" id="studio-twitch-connect" disabled={!frameLoaded.music || frameHealth.music !== "online"} onClick={toggleTwitch}>
              {twitchConnected ? "Переподключить" : "Подключить"}
            </button>
          </div>
          <details id="studio-more" className="st-more">
            <summary>Ещё</summary>
            <div>
              <button type="button" id="studio-mobile-twitch" disabled={!frameLoaded.music || frameHealth.music !== "online"} onClick={toggleTwitch}>
                {twitchConnected ? "Twitch · переподключить" : "Подключить Twitch"}
              </button>
              <button type="button" id="studio-mobile-log" onClick={() => openLog()}>
                Журнал событий
              </button>
              <button
                type="button"
                id="studio-mobile-sources"
                onClick={() => {
                  writeView("scenes");
                  requestAnimationFrame(() => document.getElementById("obs-link-panel")?.scrollIntoView({ block: "center", behavior: "smooth" }));
                }}
              >
                Источники OBS
              </button>
              <a href="/obs/auth/account">Аккаунт Twitch</a>
              <a href="/">На сайт Ankuzo</a>
            </div>
          </details>
        </div>
      </header>

      {offscreen.length ? (
        <div id="studio-offline" className="st-offline" role="alert">
          <span id="studio-offline-text">Нет связи: {offscreen.join(", ")}</span>
          <button type="button" id="studio-offline-retry" onClick={retryAll}>
            Проверить сейчас
          </button>
        </div>
      ) : null}

      <div className="st-dock" id="studio-dock" hidden={view === "music" || !dock.title || !frameLoaded.music}>
        <button
          type="button"
          className="st-dock-track"
          id="studio-dock-track"
          onClick={() => musicPaneFor("music")}
        >
          {dock.cover ? <img id="studio-dock-cover" className="st-dock-cover" src={dock.cover} alt="" width={38} height={38} /> : <span id="studio-dock-cover" className="st-dock-cover st-dock-mark" hidden>22</span>}
          <span className="st-dock-copy">
            <span id="studio-dock-label">{dock.label}</span>
            <strong id="studio-dock-title">{dock.title}</strong>
          </span>
          <span id="studio-dock-time" className="st-dock-time">
            {dock.time}
          </span>
        </button>
        <GlassButtonGroup aria-label="Управление текущим треком" size="sm">
          <GlassButtonGroupItem id="studio-dock-play" aria-label={dock.playLabel} disabled={dock.playDisabled} onClick={() => musicFrame.current?.contentDocument?.getElementById("play")?.click()}>
            <FiSquare aria-hidden="true" />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem id="studio-dock-skip" aria-label="Следующий трек" disabled={dock.skipDisabled} onClick={() => musicFrame.current?.contentDocument?.getElementById("skip")?.click()}>
            <FiSkipForward aria-hidden="true" />
          </GlassButtonGroupItem>
        </GlassButtonGroup>
      </div>

      <main id="studio-main" className="st-main" tabIndex={-1}>
        <section id="studio-scenes" className="st-view" hidden={view !== "scenes"} aria-label="Сцены и эфир">
          {view === "scenes" ? <SceneView controller={controller} snap={snap} /> : null}
        </section>

        <section className={`st-view st-embedded-view${isMusicView ? "" : " is-hidden"}`} hidden={!isMusicView} aria-label={title.title}>
          <div id="studio-music-loading" className="st-loading" role="status" hidden={frameLoaded.music}>
            Загружаем музыкальный пульт…
          </div>
          {frameLoaded.music ? (
            <iframe
              ref={musicFrame}
              id="studio-music-frame"
              title={title.title}
              src="music/?workspace=1"
              className="st-frame"
              style={frameHeightStyle("music")}
              onLoad={prepareMusicFrame}
            />
          ) : null}
        </section>

        <section id="studio-alerts" className="st-view st-embedded-view" hidden={view !== "alerts"} aria-label={title.title}>
          <div id="studio-alerts-loading" className="st-loading" role="status" hidden={frameLoaded.alerts}>
            Загружаем пульт оповещений…
          </div>
          {frameLoaded.alerts ? (
            <iframe
              ref={alertsFrame}
              id="studio-alerts-frame"
              title={title.title}
              src="follow-control.html?workspace=1"
              className="st-frame"
              style={frameHeightStyle("alerts")}
              onLoad={prepareAlertsFrame}
            />
          ) : null}
        </section>

        <section id="studio-speech" className="st-view" hidden={view !== "speech"} aria-label="Речь и реакции">
          {view === "speech" ? <SpeechPanel controller={speech} /> : null}
        </section>
      </main>

      <nav className="st-mobile-nav" aria-label="Разделы студии">
        {NAV_ITEMS.map((item) => (
          <button key={item.view} type="button" data-studio-view={item.view} aria-current={view === item.view ? "page" : undefined} onClick={() => writeView(item.view)}>
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <dialog
        id="studio-log-dialog"
        ref={logDialog}
        className="st-log-dialog"
        aria-labelledby="studio-log-title"
        onClose={() => setLogFeedback("")}
      >
        <GlassCard className="st-log-card" tint={0.5} blur={2.4}>
          <div className="st-log-head">
            <div>
              <p className="sp-kicker">Студия</p>
              <h2 id="studio-log-title" className="sp-card-title">
                Журнал событий
              </h2>
            </div>
            <GlassButton size="sm" aria-label="Закрыть журнал" onClick={closeLog}>
              <FiX aria-hidden="true" />
            </GlassButton>
          </div>
          <div className="st-log-list" role="log" aria-live="polite">
            {snap.logs.length === 0 ? (
              <p className="sp-note">Событий пока нет.</p>
            ) : (
              [...snap.logs].reverse().map((entry, index) => (
                <article key={entry.time + ":" + index} className={`st-log-entry is-${entry.level}`}>
                  <time dateTime={new Date(entry.time).toISOString()}>
                    {new Date(entry.time).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                  </time>
                  <span className="st-log-source">{logSources[entry.source] || entry.source}</span>
                  <span className="st-log-text">{entry.text}</span>
                </article>
              ))
            )}
          </div>
          <div className="st-log-actions">
            <GlassButton
              size="sm"
              id="studio-log-copy"
              onClick={() => void copyLog()}
            >
              <FiCopy aria-hidden="true" /> Копировать
            </GlassButton>
            <GlassButton
              size="sm"
              id="studio-log-clear"
              onClick={() => {
                controller.clearLogs();
                setLogFeedback("Журнал очищен");
              }}
            >
              Очистить
            </GlassButton>
            <span id="studio-log-feedback" className="sp-note" role="status">
              {logFeedback}
            </span>
          </div>
        </GlassCard>
      </dialog>
    </div>
  );
}
