/* oxlint-disable react/set-state-in-effect, react-hooks/exhaustive-deps -- local forms mirror server snapshots while editing */
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  FiCopy,
  FiExternalLink,
  FiPause,
  FiPlay,
  FiRefreshCw,
  FiSearch,
  FiSkipForward,
  FiX,
} from "react-icons/fi";
import {
  GlassButton,
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassCard,
  GlassTabs,
} from "@/components/liquid-glass";
import {
  GlassAccordion,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionTrigger,
} from "@/components/liquid-glass/glass-accordion";
import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import {
  itemStatuses,
  providerNames,
  searchScopeCopy,
  type FeedbackMessage,
  type MusicController,
  type MusicItem,
  type PanelSnapshot,
  type SearchPlaylist,
  type SearchScope,
  type SearchTrack,
} from "./controller";

function time(seconds: number) {
  const value = Math.max(0, seconds || 0);
  return Math.floor(value / 60) + ":" + String(Math.floor(value) % 60).padStart(2, "0");
}

function trackCountLabel(value: number | null | undefined) {
  if (!Number.isFinite(value)) return "Плейлист";
  const n = Math.max(0, Math.round(Number(value)));
  const mod10 = n % 10;
  const mod100 = n % 100;
  return (
    n +
    " " +
    (mod10 === 1 && mod100 !== 11 ? "трек" : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "трека" : "треков")
  );
}

const pluralTracks = (count: number) => {
  const n = Math.abs(count) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return "треков";
  if (n1 > 1 && n1 < 5) return "трека";
  if (n1 === 1) return "трек";
  return "треков";
};

function Msg({ id, message, className = "" }: { id: string; message?: FeedbackMessage; className?: string }) {
  return (
    <p id={id} className={`feedback${message?.error ? " error" : ""}${className ? " " + className : ""}`} role="status" aria-live="polite">
      {message?.text || ""}
    </p>
  );
}

function useBusy() {
  const [busy, setBusy] = useState<string | null>(null);
  const running = useRef<string | null>(null);
  const run = useCallback(async (key: string, action: () => Promise<unknown>, onError?: (message: string) => void) => {
    if (running.current) return false;
    running.current = key;
    setBusy(key);
    try {
      await action();
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      onError?.(message);
      return false;
    } finally {
      running.current = null;
      setBusy(null);
    }
  }, []);
  return { busy, run };
}

function HeroHeader({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const twitch = state?.twitch;
  const { busy, run } = useBusy();
  const connected = Boolean(twitch?.connected && !twitch?.error);
  const label = !state
    ? "Проверяем Twitch…"
    : twitch?.connected
      ? twitch.error
        ? "Twitch: нужна проверка"
        : "Twitch · " + (twitch.login || "")
      : "Twitch не подключён";
  return (
    <>
      <header className="lgm-header">
        <a className="lgm-wordmark" href="/obs/" aria-label="Ankuzo — студия">
          Ankuzo<span>.</span>
        </a>
        <nav className="lgm-nav" aria-label="Пульт стрима">
          <a href="/obs/">OBS</a>
          <a href="/obs/music/" aria-current="page">
            Музыка
          </a>
        </nav>
      </header>
      <section className="title-row mp-hero" aria-labelledby="mp-title">
        <div className="mp-hero-copy">
          <p className="lgm-eyebrow">Пульт музыки</p>
          <h1 className="mp-title" id="mp-title">
            Музыка <em>на стриме</em>
          </h1>
          <p className="lgm-lede">Очередь заказов, фоновая Яндекс Музыка и OBS-виджет в одном пульте.</p>
        </div>
        <GlassCard className="mp-connection-card" tint={0.5} blur={2.2}>
          <div className={`lgm-status${connected ? " is-on" : ""}`}>
            <i className="lgm-status-dot" aria-hidden="true" />
            <span id="twitch-status">{label}</span>
          </div>
          <GlassButton
            id="connect"
            size="md"
            material="tinted"
            className="bg-[#d6215a] text-white"
            disabled={busy === "connect"}
            onClick={() => void run("connect", () => controller.connectTwitch(), (message) => controller.say("feedback", message, true))}
          >
            {twitch?.connected ? "Переподключить" : "Подключить"}
          </GlassButton>
        </GlassCard>
      </section>
      <section id="device" className="device mp-device" hidden={!twitch?.pending} aria-label="Подключение Twitch">
        <p>Откройте Twitch и подтвердите подключение канала Ankuzo.</p>
        <div>
          <strong id="device-code">{twitch?.pending?.userCode || ""}</strong>
          <a id="device-link" className="lgm-button-link" href={twitch?.pending?.verificationUri || "#"} target="_blank" rel="noopener noreferrer">
            Открыть Twitch
          </a>
        </div>
      </section>
    </>
  );
}

function PlayerCard({ controller, snap, videoRef }: { controller: MusicController; snap: PanelSnapshot; videoRef: (el: HTMLVideoElement | null) => void }) {
  const state = snap.state;
  const current = state?.current || null;
  const settings = state?.settings;
  const queued = (state?.items || []).filter((item) => ["ready", "resolving"].includes(item.status));
  const { busy, run } = useBusy();
  const [, setTick] = useState(0);
  const [failedCover, setFailedCover] = useState<string | null>(null);
  const [obsVolume, setObsVolume] = useState(Math.round((settings?.volume ?? 0.7) * 100));
  const obsDragging = useRef(false);
  const obsTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const id = window.setInterval(() => setTick((value) => value + 1), 200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!obsDragging.current) setObsVolume(Math.round((settings?.volume ?? 0.7) * 100));
  }, [settings?.volume]);

  useEffect(() => () => clearTimeout(obsTimer.current), []);

  const showVideo = Boolean(current) && Boolean(settings?.showVideo) && !["yandex", "vkAudio"].includes(current?.provider || "");
  const position = controller.progressValue();
  const duration = Number(current?.duration) || 0;
  const hasCover = Boolean(current?.coverFilename) && failedCover !== current?.id;
  const compactUser = current
    ? [current.lane === "background" ? "Фоновая музыка" : "Заказал " + (current.user || ""), providerNames[current.provider] || current.provider, current.substituted ? "версия YouTube" : null]
        .filter(Boolean)
        .join(" · ")
    : "";
  const trackByline = current
    ? [current.user, providerNames[current.provider] || current.provider, current.substituted ? "версия YouTube" : null].filter(Boolean).join(" · ")
    : "";
  const playDisabled = !current && !queued.length && !state?.background?.total;
  const skipDisabled = !current;

  const commitObsVolume = (value: number) => {
    clearTimeout(obsTimer.current);
    obsTimer.current = window.setTimeout(() => {
      obsDragging.current = false;
      void controller.updateSetting({ volume: Math.round(value) / 100 });
    }, 180);
  };

  return (
    <section className="lgm-player player-column" aria-label="Текущий трек">
      <div className="lgm-player-aura" aria-hidden="true">
        <div className="lgm-aura-orb lgm-aura-a" />
        <div className="lgm-aura-orb lgm-aura-b" />
        <div className="lgm-aura-orb lgm-aura-c" />
        <span className="lgm-aura-ghost">22</span>
      </div>
      <GlassCard className="lgm-player-card mp-player-card" tint={0.5} blur={2.4}>
        <div id="player-surface" className="mp-player-surface">
          <div className={`preview mp-preview${current && !showVideo ? " audio-only" : ""}`}>
            <video
              id="preview-video"
              ref={videoRef}
              muted
              playsInline
              preload="metadata"
              hidden={!current || !showVideo}
              className="mp-video"
            />
            <div id="empty-preview" className="empty-preview mp-empty-preview" hidden={Boolean(current)}>
              <span className="mp-empty-icon" aria-hidden="true">
                <FiPlay />
              </span>
              <strong>Очередь пока пуста</strong>
              <span>Добавьте ссылку или подключите Twitch</span>
            </div>
            <div id="compact-preview" className="compact-preview mp-compact" hidden={!current || showVideo}>
              <img
                id="compact-cover"
                className="compact-cover mp-compact-cover"
                width={64}
                height={64}
                alt=""
                hidden={!hasCover}
                src={hasCover && current ? `cover/${current.id}` : undefined}
                onError={() => setFailedCover(current?.id || null)}
              />
              <span id="compact-mark" className="music-mark mp-compact-mark" aria-hidden="true" hidden={hasCover}>
                22
              </span>
              <div className="mp-compact-copy">
                <strong id="compact-title">{current?.title || ""}</strong>
                <span id="compact-user">{compactUser}</span>
              </div>
            </div>
          </div>

          <div className="mp-now-head">
            <div>
              <p className="mp-overline">Сейчас в эфире</p>
              <div id="now-playing" className="mp-now-playing" hidden={!current}>
                <strong id="track-title">{current?.title || ""}</strong>
                <span id="track-byline">{trackByline}</span>
              </div>
            </div>
            <span id="play-state" className={`mp-state-badge${state?.playing ? " is-playing" : ""}`} role="status">
              {state?.playing ? "В эфире" : "Пауза"}
            </span>
          </div>

          <div className="mp-seek" data-disabled={!current || undefined}>
            <output id="elapsed" className="mp-time">
              {time(position)}
            </output>
            <div
              className="mp-seek-slider"
              id="seek"
              onPointerUp={() => controller.commitScrub()}
              onPointerCancel={() => controller.commitScrub()}
              onBlur={() => controller.commitScrub()}
              onKeyUp={(event) => {
                if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key)) controller.commitScrub();
              }}
            >
              {current ? (
                <RangeSlider
                  label=""
                  showValue={false}
                  value={Math.round(position * 10) / 10}
                  min={0}
                  max={Math.max(1, duration)}
                  step={1}
                  onChange={(value) => controller.scrub(Number(value))}
                  color="#ff6b93"
                  size="sm"
                />
              ) : (
                <span className="mp-seek-empty" aria-hidden="true" />
              )}
            </div>
            <output id="duration" className="mp-time">
              {time(duration)}
            </output>
          </div>

          <div className="mp-transport-row">
            <GlassButtonGroup aria-label="Управление воспроизведением" size="md" className="mp-transport bg-[#d6215a] text-white">
              <GlassButtonGroupItem
                id="play"
                aria-label={state?.playing ? "Пауза" : "Воспроизвести"}
                disabled={playDisabled || busy === "play"}
                onClick={() => void run("play", () => controller.playPause(), (message) => controller.say("feedback", message, true))}
              >
                {state?.playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
              </GlassButtonGroupItem>
              <GlassButtonGroupItem
                id="skip"
                aria-label="Следующий трек"
                disabled={skipDisabled || busy === "skip"}
                onClick={() => void run("skip", () => controller.skipTrack(), (message) => controller.say("feedback", message, true))}
              >
                <FiSkipForward aria-hidden="true" />
              </GlassButtonGroupItem>
            </GlassButtonGroup>
            <p className="mp-transport-meta">
              Очередь: {queued.length} {pluralTracks(queued.length)} · {state?.background?.enabled ? "фон включён" : "фон выключен"}
            </p>
            <GlassButton
              id="current-refund"
              size="sm"
              hidden={!current?.redemptionId || Boolean(current?.settled)}
              disabled={busy === "refund-current" || current?.refund === "pending"}
              onClick={() => {
                if (!current) return;
                void run("refund-current", () => controller.itemAction("refund", current.id), (message) => controller.say("feedback", message, true));
              }}
            >
              Вернуть баллы
            </GlassButton>
          </div>

          <div className="mp-player-status-row">
            <p id="player-status" className="hint mp-player-status">
              {snap.preview.status}
            </p>
            <GlassButton
              id="enable-preview"
              size="sm"
              material="tinted"
              className="bg-[#d6215a] text-white"
              hidden={!snap.preview.showUnlock}
              onClick={() => controller.enablePreview()}
            >
              Включить звук в пульте
            </GlassButton>
          </div>
        </div>
      </GlassCard>

      <div className="mp-levels" aria-label="Громкость">
        <GlassCard className="mp-level-card" tint={0.36} blur={2}>
          <div className="mp-level-head">
            <span className="mp-level-title">Личное прослушивание</span>
            <Checkbox
              checked={snap.monitor.enabled}
              onChange={(checked) => controller.setMonitorEnabled(checked)}
              label="Для меня"
              size="sm"
              shape="rounded"
            />
          </div>
          <RangeSlider
            label="Личная громкость"
            value={Math.round(snap.monitor.volume * 100)}
            min={0}
            max={100}
            step={1}
            onChange={(value) => controller.setMonitorVolume(Number(value) / 100)}
            color="#ff6b93"
            size="md"
          />
          <p className="lgm-hint">
            <span id="local-volume-value">{Math.round(snap.monitor.volume * 100)}%</span> · только в этом браузере
          </p>
        </GlassCard>
        <GlassCard className="mp-level-card" tint={0.36} blur={2}>
          <div className="mp-level-head">
            <span className="mp-level-title">Звук для OBS</span>
            <span id="obs-volume-value" className="mp-level-value">
              {obsVolume}%
            </span>
          </div>
          <div
            onPointerDown={() => {
              obsDragging.current = true;
            }}
            onPointerUp={() => {
              obsDragging.current = false;
              clearTimeout(obsTimer.current);
              void controller.updateSetting({ volume: Math.round(obsVolume) / 100 });
            }}
            onPointerCancel={() => {
              obsDragging.current = false;
              clearTimeout(obsTimer.current);
              void controller.updateSetting({ volume: Math.round(obsVolume) / 100 });
            }}
            onBlur={() => {
              obsDragging.current = false;
              clearTimeout(obsTimer.current);
              void controller.updateSetting({ volume: Math.round(obsVolume) / 100 });
            }}
          >
            <RangeSlider
              label="Громкость OBS"
              value={obsVolume}
              min={0}
              max={100}
              step={1}
              onChange={(value) => {
                setObsVolume(Number(value));
                commitObsVolume(Number(value));
              }}
              color="#ffb45e"
              size="md"
            />
          </div>
          <p className="lgm-hint">Звук на трансляции</p>
        </GlassCard>
      </div>

      <div className="mp-bg-quick-slot" aria-hidden="true">
        <QuickBackgroundPortal controller={controller} />
      </div>
    </section>
  );
}

function QuickBackground({ controller }: { controller: MusicController }) {
  const snap = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const background = snap.state?.background;
  const [busy, setBusy] = useState<string | null>(null);
  if (!background?.total) return null;
  const run = async (key: string, action: string) => {
    if (busy) return;
    setBusy(key);
    try {
      await controller.background(action);
    } catch (error) {
      controller.say("bg", error instanceof Error ? error.message : String(error), true);
    } finally {
      setBusy(null);
    }
  };
  return (
    <div id="bg-quick" className="bg-quick mp-bg-quick">
      <span>
        <span className="hint">Фон</span>
        <strong id="bg-current-source">{background.title || "Яндекс Музыка"}</strong>
      </span>
      <div>
        <GlassButton
          id="bg-previous"
          size="sm"
          aria-label="Предыдущий фоновый трек"
          disabled={!background.enabled || busy !== null}
          onClick={() => void run("previous", "previous")}
        >
          ‹
        </GlassButton>
        <GlassButton
          id="bg-next"
          size="sm"
          aria-label="Следующий фоновый трек"
          disabled={!background.enabled || busy !== null}
          onClick={() => void run("next", "next")}
        >
          ›
        </GlassButton>
        <GlassButton
          id="bg-toggle"
          size="sm"
          disabled={busy !== null}
          onClick={() => void run("toggle", background.enabled ? "stop" : "resume")}
        >
          {background.enabled ? "Выключить фон" : "Включить фон"}
        </GlassButton>
      </div>
    </div>
  );
}

function QuickBackgroundPortal({ controller }: { controller: MusicController }) {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const element = document.createElement("div");
    element.id = "bg-quick";
    element.className = "bg-quick mp-bg-quick";
    host.appendChild(element);
    const root = createRoot(element);
    root.render(<QuickBackground controller={controller} />);
    return () => {
      root.unmount();
      element.remove();
    };
  }, [controller]);
  return <div ref={hostRef} className="mp-bg-quick-host" />;
}

function QueueRow({
  item,
  controller,
  draggable,
  first,
  last,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  dragging,
  over,
}: {
  item: MusicItem;
  controller: MusicController;
  draggable?: boolean;
  first?: boolean;
  last?: boolean;
  onDragStart?: (event: React.DragEvent<HTMLLIElement>) => void;
  onDragOver?: (event: React.DragEvent<HTMLLIElement>) => void;
  onDrop?: (event: React.DragEvent<HTMLLIElement>) => void;
  onDragEnd?: () => void;
  dragging?: boolean;
  over?: boolean;
}) {
  const [busy, setBusy] = useState<string | null>(null);
  const [coverFailed, setCoverFailed] = useState(false);
  const run = async (key: string, action: () => Promise<unknown>, errorKey = "feedback") => {
    if (busy) return;
    setBusy(key);
    try {
      await action();
    } catch (error) {
      controller.say(errorKey, error instanceof Error ? error.message : String(error), true);
    } finally {
      setBusy(null);
    }
  };
  const meta = [
    item.user,
    providerNames[item.provider] || item.provider,
    item.substituted ? "версия YouTube" : null,
    item.duration ? time(item.duration) : null,
    itemStatuses[item.status] || item.status,
    item.refund === "returned" ? "Баллы возвращены" : item.settled ? "Закрыта" : null,
  ]
    .filter(Boolean)
    .join(" · ");
  const canRefund = Boolean(item.redemptionId && !item.settled);
  return (
    <li
      className={`mp-queue-item${dragging ? " dragging" : ""}${over ? " drop-before" : ""}`}
      data-id={item.id}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      title={draggable ? "Перетащите трек или используйте стрелки" : undefined}
    >
      <div className={`mp-queue-copy${item.coverFilename && !coverFailed ? " with-cover" : ""}`}>
        {item.coverFilename && !coverFailed ? (
          <img
            className="mp-queue-cover"
            src={`cover/${item.id}`}
            alt=""
            width={36}
            height={36}
            loading="lazy"
            onError={() => setCoverFailed(true)}
          />
        ) : null}
        <div>
          <strong>{item.title}</strong>
          <span className="meta">{meta}</span>
          {item.error || item.refundError ? <span className="reason">{item.refundError || item.error}</span> : null}
        </div>
      </div>
      <div className="mp-row-actions">
        {draggable ? (
          <>
            <GlassButton
              size="sm"
              aria-label={`Выше: ${item.title}`}
              disabled={first || busy !== null}
              onClick={() => void run("up", () => controller.moveTrack(item.id, -1))}
            >
              ↑
            </GlassButton>
            <GlassButton
              size="sm"
              aria-label={`Ниже: ${item.title}`}
              disabled={last || busy !== null}
              onClick={() => void run("down", () => controller.moveTrack(item.id, 1))}
            >
              ↓
            </GlassButton>
          </>
        ) : null}
        {canRefund ? (
          <GlassButton
            size="sm"
            disabled={item.refund === "pending" || busy !== null}
            onClick={() => void run("refund", () => controller.itemAction("refund", item.id))}
          >
            {item.refund === "pending" ? "Возвращаем…" : item.refund === "retry" ? "Повторить возврат" : "Вернуть баллы"}
          </GlassButton>
        ) : draggable ? (
          <GlassButton
            size="sm"
            aria-label={`Убрать: ${item.title}`}
            disabled={busy !== null}
            onClick={() => void run("remove", () => controller.itemAction("remove", item.id))}
          >
            <FiX aria-hidden="true" />
          </GlassButton>
        ) : null}
      </div>
    </li>
  );
}

function QueuePanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const [url, setUrl] = useState("");
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const { run } = useBusy();
  const queued = (state?.items || []).filter((item) => ["ready", "resolving"].includes(item.status));
  const add = async () => {
    const ok = await run("add", () => controller.addTrack(url), (message) => controller.say("add", message, true));
    if (ok) setUrl("");
  };
  return (
    <GlassCard className="lgm-queue lgm-panel queue-column mp-queue-card" tint={0.46} blur={2.2}>
      <div className="lgm-panel-head mp-panel-head">
        <div>
          <p className="lgm-panel-kicker">Заказ зрителя</p>
          <h2 className="lgm-panel-title" id="queue-title">
            Добавить трек
          </h2>
        </div>
        <span id="queue-count" className="mp-count-badge">
          {queued.length}
        </span>
      </div>
      <p className="lgm-panel-sub">YouTube, VK, Spotify или Яндекс Музыка — одна ссылка.</p>

      <form
        id="add-form"
        className="lgm-add-form mp-add-form"
        onSubmit={(event) => {
          event.preventDefault();
          void add();
        }}
      >
        <Field name="track-url" className="lgm-field">
          <FieldLabel className="lgm-field-label">Ссылка</FieldLabel>
          <GlassInput
            id="url"
            size="lg"
            type="url"
            inputMode="url"
            value={url}
            onValueChange={setUrl}
            placeholder="https://music.yandex.ru/..."
            required
            autoComplete="off"
            spellCheck={false}
            clearable
            clearLabel="Очистить ссылку"
            className="w-full"
          />
        </Field>
        <GlassActionButton
          id="add"
          type="submit"
          size="lg"
          material="tinted"
          className="lgm-add-action w-full bg-[#d6215a] text-white"
          pendingLabel="Добавляю"
          successLabel="Добавлено"
          resetAfter={1800}
          disabled={!url.trim()}
          onAction={add}
        >
          Добавить в очередь
        </GlassActionButton>
        <Msg id="add-feedback" message={snap.messages.add} />
      </form>

      <div className="lgm-switch-list mp-switch-list">
        <Switch
          label="Показывать клип"
          checked={Boolean(state?.settings.showVideo)}
          onChange={(checked) => void controller.updateSetting({ showVideo: checked })}
          size="md"
          color="#d6215a"
        />
        <Switch
          label="Автовоспроизведение очереди"
          checked={Boolean(state?.settings.autoPlay)}
          onChange={(checked) => void controller.updateSetting({ autoPlay: checked })}
          size="md"
          color="#d6215a"
        />
        <p id="autoplay-hint" className="lgm-hint">
          Выключите, чтобы каждый следующий трек ждал нажатия ▶.
        </p>
        <p id="source-hint" className="lgm-hint">
          Только один трек. Альбомы и плейлисты не принимаются.
        </p>
      </div>

      <section className="mp-queue-section" aria-labelledby="queue-heading">
        <div className="mp-section-heading">
          <h2 id="queue-heading">Очередь</h2>
          <span>{queued.length}</span>
        </div>
        <div id="empty-queue" className="mp-empty-queue" hidden={queued.length > 0}>
          <strong>Заказов пока нет</strong>
          <p>Добавь ссылку выше или дождись заказа зрителя.</p>
        </div>
        <ol
          id="queue"
          className="mp-track-list"
          onDragOver={(event) => {
            if (dragId) event.preventDefault();
          }}
          onDrop={(event) => {
            if (!dragId) return;
            event.preventDefault();
            const target = (event.target as HTMLElement).closest("li");
            const beforeId = target?.dataset.id || null;
            if (beforeId !== dragId) void controller.moveBefore(dragId, beforeId);
            setDragId(null);
            setOverId(null);
          }}
        >
          {queued.map((item, index) => (
            <QueueRow
              key={item.id}
              item={item}
              controller={controller}
              draggable
              first={index === 0}
              last={index === queued.length - 1}
              dragging={dragId === item.id}
              over={overId === item.id && dragId !== item.id}
              onDragStart={(event) => {
                setDragId(item.id);
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", item.id);
              }}
              onDragOver={(event) => {
                if (!dragId) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setOverId(item.id);
              }}
              onDrop={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (dragId && dragId !== item.id) void controller.moveBefore(dragId, item.id);
                setDragId(null);
                setOverId(null);
              }}
              onDragEnd={() => {
                setDragId(null);
                setOverId(null);
              }}
            />
          ))}
        </ol>
      </section>
    </GlassCard>
  );
}

function ObsPanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const overlayUrl = snap.state?.overlayUrl || "";
  const fullUrl = overlayUrl ? new URL(overlayUrl, location.href).href : "";
  const masked = fullUrl ? new URL(overlayUrl, location.href).origin + "/obs/view/music/…" : "Готовим ссылку…";
  return (
    <GlassCard className="lgm-obs obs-setup mp-obs-card" tint={0.42} blur={2}>
      <div className="mp-section-head">
        <div>
          <p className="lgm-panel-kicker">OBS</p>
          <h2 className="lgm-section-title" id="obs-heading">
            Ссылка для OBS
          </h2>
        </div>
        <p className="lgm-section-note">960 × 640 · Управлять аудио через OBS</p>
      </div>
      <div className="lgm-obs-row mp-obs-row">
        <div className="lgm-obs-field mp-obs-field">
          <GlassInput
            id="overlay-url"
            readOnly
            clearable={false}
            value={masked}
            aria-label="Личная ссылка для OBS"
            className="w-full"
            inputClassName="text-[13px]"
          />
        </div>
        <GlassButton
          id="copy"
          type="button"
          size="md"
          material="tinted"
          className="bg-[#d6215a] text-white"
          disabled={!overlayUrl}
          onClick={() => void controller.copyOverlayLink()}
        >
          <FiCopy aria-hidden="true" /> Копировать
        </GlassButton>
        <GlassButton asChild size="md">
          <a
            id="open-overlay"
            href={fullUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!overlayUrl}
            onClick={(event) => {
              if (!overlayUrl) event.preventDefault();
            }}
          >
            <FiExternalLink aria-hidden="true" /> Открыть
          </a>
        </GlassButton>
      </div>
      <Msg id="copy-feedback" message={snap.messages.copy} className="lgm-copy-note" />
    </GlassCard>
  );
}

function BackgroundPanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const bg = state?.background;
  const yandex = state?.yandex || {};
  const [libraryValue, setLibraryValue] = useState("likes");
  const [query, setQuery] = useState("");
  const [bgBusy, setBgBusy] = useState<string | null>(null);
  const scope = snap.search.scope;
  const libraryOptions = useMemo(
    () => [
      { value: "likes", label: `Любимые треки${Number.isFinite(snap.library.likesCount) ? " · " + snap.library.likesCount : ""}` },
      ...snap.library.playlists.map((playlist) => ({
        value: playlist.key,
        label: `${playlist.group === "saved" ? "Сохранённый · " : ""}${playlist.title}${Number.isFinite(playlist.count) ? " · " + playlist.count : ""}`,
      })),
    ],
    [snap.library],
  );
  const bgState = bg?.enabled ? bg.title || "Подготовка…" : bg?.total ? "Выключена" : "Не включена";
  const runBackground = async (key: string, action: string, extra: Record<string, unknown> = {}) => {
    if (bgBusy) return;
    setBgBusy(key);
    try {
      await controller.background(action, extra);
    } catch (error) {
      controller.say("bg", error instanceof Error ? error.message : String(error), true);
    } finally {
      setBgBusy(null);
    }
  };
  const runSearch = () => {
    void controller.search(query);
  };
  return (
    <GlassCard className="lgm-background lgm-panel mp-background-card" id="background-panel" tint={0.42} blur={2}>
      <div className="mp-section-head">
        <div>
          <p className="lgm-panel-kicker">Фоновая музыка</p>
          <h2 className="lgm-panel-title workspace-section-title" id="bg-title">
            Фоновая Яндекс Музыка
          </h2>
        </div>
        <span className="mp-state-pill" id="bg-state">
          {bgState}
        </span>
      </div>
      <div className="lgm-bg-grid mp-bg-grid">
        <section className="lgm-bg-col mp-bg-col" aria-label="Моя музыка">
          <h3 className="lgm-col-title">Моя музыка</h3>
          <div className="lgm-wave-row mp-wave-row">
            <GlassButton
              id="bg-wave"
              size="md"
              material="tinted"
              className="bg-[#d6215a] text-white"
              disabled={!yandex.connected || bgBusy !== null}
              onClick={() => void runBackground("wave", "source", { kind: "wave" })}
            >
              Моя волна
            </GlassButton>
            <p className="lgm-hint">Поток по вашим вкусам</p>
          </div>
          <div className="mp-library-block">
            <span className="mp-field-caption">Моя коллекция</span>
            <div className="lgm-library-row mp-library-row">
              <div className="lgm-select-grow mp-select-grow">
                <GlassSelect
                  label="Коллекция"
                  options={libraryOptions}
                  value={libraryValue}
                  onValueChange={(value) => setLibraryValue(value || "likes")}
                  disabled={!yandex.connected}
                />
              </div>
              <GlassButton
                id="bg-library-play"
                size="md"
                material="tinted"
                className="bg-[#d6215a] text-white"
                disabled={!yandex.connected || bgBusy !== null}
                onClick={() =>
                  void runBackground(
                    "library",
                    "source",
                    libraryValue === "likes" ? { kind: "likes" } : { kind: "playlist", key: libraryValue },
                  )
                }
              >
                Слушать
              </GlassButton>
            </div>
          </div>
          <p className="lgm-hint lgm-bg-note">
            Заказ дождётся конца фоновой песни. После очереди заказов продолжится выбранная музыка.
          </p>
          <p className="lgm-hint">Смена источника и кнопки назад/вперёд не прерывают уже играющий заказ.</p>
        </section>

        <section className="lgm-bg-col mp-bg-col" aria-label="Поиск треков и плейлистов Яндекса">
          <h3 className="lgm-col-title">Поиск треков и плейлистов</h3>
          <GlassTabs<SearchScope>
            aria-label="Где искать"
            options={[
              { value: "track", label: "Треки" },
              { value: "playlist", label: "Плейлисты" },
            ]}
            value={scope}
            onValueChange={(value) => {
              controller.setSearchScope(value);
              if (query.trim()) void controller.search(query);
            }}
            size="sm"
            className="mp-search-tabs"
          />
          <form
            id="bg-search-form"
            className="lgm-search-form mp-search-form"
            onSubmit={(event) => {
              event.preventDefault();
              runSearch();
            }}
          >
            <Field name="bg-search" className="lgm-search-field mp-search-field">
              <FieldLabel className="mp-field-caption">{searchScopeCopy[scope].label}</FieldLabel>
              <GlassInput
                id="bg-query"
                type="search"
                maxLength={120}
                required
                value={query}
                onValueChange={(value) => setQuery(value)}
                placeholder={searchScopeCopy[scope].placeholder}
                aria-label={searchScopeCopy[scope].label}
                clearable
                clearLabel="Очистить поиск"
                className="w-full"
              />
            </Field>
            <GlassButton
              id="bg-search"
              type="submit"
              size="md"
              material="tinted"
              className="bg-[#d6215a] text-white"
              disabled={!yandex.connected}
            >
              <FiSearch aria-hidden="true" /> Найти
            </GlassButton>
          </form>
          <ol id="bg-results" className="mp-track-list mp-search-results" aria-label="Результаты поиска">
            {snap.search.results.map((item) => {
              const playlist = "key" in item;
              const result = item as SearchTrack & SearchPlaylist;
              return (
                <li key={playlist ? result.key : result.trackId + ":" + result.albumId} className="mp-result">
                  <div className="mp-result-copy">
                    <strong>{result.title}</strong>
                    <span className="meta">
                      {playlist
                        ? [trackCountLabel(result.count), result.owner].filter(Boolean).join(" · ")
                        : time(result.duration || 0)}
                    </span>
                  </div>
                  <GlassButton
                    size="sm"
                    aria-label={playlist ? "Фоном плейлист: " + result.title : "Фоном: " + result.title}
                    disabled={!yandex.connected || bgBusy !== null}
                    onClick={() =>
                      void runBackground(
                        playlist ? "playlist-" + result.key : "track-" + result.trackId,
                        "source",
                        playlist ? { kind: "playlist", key: result.key } : { kind: "track", key: result.trackId + ":" + result.albumId },
                      )
                    }
                  >
                    Слушать
                  </GlassButton>
                </li>
              );
            })}
          </ol>
          <Msg id="bg-search-feedback" message={snap.messages.bgSearch} />
        </section>
      </div>
      <Msg id="bg-feedback" message={snap.messages.bg} />
      <p className="lgm-hint lgm-bg-note">
        «Для меня» меняет только ваше прослушивание. «Для OBS» — звук виджета. Личное прослушивание не должно повторно попадать в захват звука
        рабочего стола OBS.
      </p>
    </GlassCard>
  );
}

function SettingsPanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const settings = state?.settings;
  const yandex = state?.yandex || {};
  const vk = state?.vk || {};
  const { busy, run } = useBusy();
  const [duration, setDuration] = useState(String(settings ? settings.maxDuration / 60 : 10));
  const [maxQueue, setMaxQueue] = useState(String(settings?.maxQueue ?? 40));
  const [allowSearch, setAllowSearch] = useState(Boolean(settings?.allowSearch));

  useEffect(() => {
    setDuration(String(settings ? settings.maxDuration / 60 : 10));
    setMaxQueue(String(settings?.maxQueue ?? 40));
    setAllowSearch(Boolean(settings?.allowSearch));
  }, [settings?.maxDuration, settings?.maxQueue, settings?.allowSearch]);

  return (
    <GlassCard className="lgm-settings mp-settings-card" id="settings" tint={0.4} blur={2}>
      <div className="mp-section-head">
        <div>
          <p className="lgm-panel-kicker">Настройки</p>
          <h2 className="lgm-panel-title workspace-section-title" id="settings-title">
            Настройки и сервисы
          </h2>
        </div>
      </div>
      <GlassAccordion variant="tiles" defaultValue={["playback"]} className="lgm-accordion mp-accordion">
        <GlassAccordionItem value="playback">
          <GlassAccordionTrigger>Воспроизведение</GlassAccordionTrigger>
          <GlassAccordionContent>
            <form
              id="settings-form"
              className="mp-form"
              onSubmit={(event) => {
                event.preventDefault();
                void run(
                  "settings",
                  () =>
                    controller.saveSettings({
                      maxDuration: Number(duration) * 60,
                      maxQueue: Number(maxQueue),
                      allowSearch,
                    }),
                  (message) => controller.say("settings", message, true),
                );
              }}
            >
              <div className="mp-field-pair">
                <Field name="max-duration" className="mp-field">
                  <FieldLabel className="mp-field-caption">Лимит, мин</FieldLabel>
                  <GlassInput
                    id="max-duration"
                    type="number"
                    min={1}
                    max={30}
                    step={1}
                    value={duration}
                    onValueChange={(value) => setDuration(value)}
                    required
                    className="w-full"
                  />
                </Field>
                <Field name="max-queue" className="mp-field">
                  <FieldLabel className="mp-field-caption">Мест в очереди</FieldLabel>
                  <GlassInput
                    id="max-queue"
                    type="number"
                    min={1}
                    max={100}
                    value={maxQueue}
                    onValueChange={(value) => setMaxQueue(value)}
                    required
                    className="w-full"
                  />
                </Field>
              </div>
              <Checkbox
                checked={allowSearch}
                onChange={setAllowSearch}
                label="Искать версию Spotify на YouTube"
                size="sm"
                shape="rounded"
              />
              <p className="lgm-hint">
                Найденная версия помечается в очереди. Яндекс Музыка и VK проверяются по исходной ссылке.
              </p>
              <GlassButton
                id="save-settings"
                type="submit"
                material="tinted"
                className="bg-[#d6215a] text-white"
                disabled={busy === "settings"}
              >
                Сохранить настройки
              </GlassButton>
              <Msg id="settings-feedback" message={snap.messages.settings} />
            </form>
          </GlassAccordionContent>
        </GlassAccordionItem>

        <GlassAccordionItem value="accounts">
          <GlassAccordionTrigger>Аккаунты музыкальных сервисов</GlassAccordionTrigger>
          <GlassAccordionContent>
            <section className="mp-accounts" aria-labelledby="sources-heading">
              <div className="mp-provider-row">
                <div>
                  <strong>Яндекс Музыка</strong>
                  <span id="yandex-status">
                    {yandex.connected
                      ? (yandex.login || "Аккаунт подключён") + (yandex.hasPlus ? " · Плюс" : "")
                      : yandex.error || "Не подключена"}
                  </span>
                </div>
                <GlassButton
                  id="connect-yandex"
                  size="sm"
                  disabled={busy === "yandex"}
                  onClick={() =>
                    void run(
                      "yandex",
                      () => controller.connectYandex(),
                      (message) => controller.say("yandex", message, true),
                    )
                  }
                >
                  {yandex.connected ? "Переподключить" : "Подключить Яндекс"}
                </GlassButton>
              </div>
              <p className="lgm-hint">Используется ваш аккаунт с Плюсом. Пароль вводится только на странице Яндекса.</p>
              <div id="yandex-device" className="device mp-device" hidden={!yandex.pending}>
                <p>Подтвердите вход для Ankuzo OBS на странице Яндекса.</p>
                <div>
                  <strong id="yandex-code">{yandex.pending?.userCode || ""}</strong>
                  <a
                    id="yandex-link"
                    className="lgm-button-link"
                    href={yandex.pending?.verificationUri || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Открыть Яндекс
                  </a>
                </div>
              </div>
              <Msg id="yandex-feedback" message={snap.messages.yandex} />

              <div className="mp-provider-row">
                <div>
                  <strong>VK Музыка</strong>
                  <span id="vk-status">
                    {vk.connected ? "Аккаунт подключён" : vk.pending ? "Ожидаем подтверждение в VK" : "Для полных треков подключите аккаунт"}
                  </span>
                </div>
                <GlassButton
                  id="connect-vk"
                  size="sm"
                  disabled={busy === "vk"}
                  onClick={() =>
                    void run(
                      "vk",
                      () => controller.connectVk(),
                      (message) => controller.say("vk", message, true),
                    )
                  }
                >
                  {vk.connected ? "Проверить подключение" : "Подключить VK"}
                </GlassButton>
              </div>
              <div id="vk-device" className="vk-device mp-vk-device" hidden={!vk.pending}>
                {vk.pending ? <img id="vk-qr" width={250} height={220} alt="QR-код входа в VK на сервере Ankuzo" src={snap.vkQrUrl} /> : null}
                <div>
                  <strong>Вход в VK на сервере Ankuzo</strong>
                  <p className="lgm-hint">Отсканируйте код в приложении VK и подтвердите вход. Сеанс сохраняется только на вашем сервере.</p>
                  <GlassButton
                    id="refresh-vk"
                    size="sm"
                    disabled={busy === "vk"}
                    onClick={() =>
                      void run(
                        "vk",
                        () => controller.connectVk(),
                        (message) => controller.say("vk", message, true),
                      )
                    }
                  >
                    <FiRefreshCw aria-hidden="true" /> Обновить QR-код
                  </GlassButton>
                </div>
              </div>
              <Msg id="vk-feedback" message={snap.messages.vk} />
            </section>
          </GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
      <p className="lgm-hint obs-help mp-obs-help">
        В OBS добавьте источник «Браузер»: 960 × 640, ссылка выше. Включите «Управлять аудио через OBS». Галочка клипа меняет вид: видео или компактная
        карточка.
      </p>
    </GlassCard>
  );
}

function PointsPanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const twitch = state?.twitch;
  const settings = state?.settings;
  const { busy, run } = useBusy();
  const [selectedReward, setSelectedReward] = useState<string | null>(twitch?.rewardId || "");
  const [rewardTitle, setRewardTitle] = useState(settings?.rewardTitle || "Заказать музыку");
  const [rewardCost, setRewardCost] = useState(String(settings?.rewardCost ?? 500));
  const [autoRefund, setAutoRefund] = useState(Boolean(settings?.autoRefund));

  useEffect(() => setSelectedReward(twitch?.rewardId || ""), [twitch?.rewardId]);
  useEffect(() => {
    setRewardTitle(settings?.rewardTitle || "Заказать музыку");
    setRewardCost(String(settings?.rewardCost ?? 500));
    setAutoRefund(Boolean(settings?.autoRefund));
  }, [settings?.rewardTitle, settings?.rewardCost, settings?.autoRefund]);

  const hint = twitch?.rewardId
    ? "Награда выбрана. Новые заказы проверяются автоматически."
    : twitch?.connected
      ? "Создайте награду с вводом ссылки или выберите существующую."
      : "Подключите канал кнопкой вверху страницы.";

  return (
    <section id="points-settings" className="mp-points" aria-label="Баллы и награды">
      <GlassCard className="mp-points-card" tint={0.4} blur={2}>
        <div className="mp-section-head">
          <div>
            <p className="lgm-panel-kicker">Баллы</p>
            <h2 className="lgm-panel-title" id="rewards-title">
              Награда за музыку
            </h2>
          </div>
        </div>
        <p id="reward-hint" className="lgm-hint">
          {hint}
        </p>
        <div id="reward-select-wrap" className="mp-reward-select" hidden={!twitch?.connected || !snap.rewards.list.length}>
          <GlassSelect
            label="Используемая награда приложения"
            options={snap.rewards.list.map((reward) => ({ value: reward.id, label: `${reward.title} · ${reward.cost} баллов` }))}
            value={selectedReward}
            onValueChange={(value) => setSelectedReward(value || "")}
            placeholder="Выберите награду"
            disabled={!twitch?.connected}
          />
          <GlassButton
            id="select-reward"
            size="sm"
            disabled={busy === "select-reward" || !twitch?.connected}
            onClick={() =>
              void run(
                "select-reward",
                () => controller.selectReward(selectedReward || ""),
                (message) => controller.say("reward", message, true),
              )
            }
          >
            Использовать награду
          </GlassButton>
        </div>
        <h3 className="mp-subheading">Создать новую награду</h3>
        <p className="lgm-hint">Название и стоимость ниже применятся к новой награде.</p>
        <form
          id="reward-form"
          className="mp-form"
          onSubmit={(event) => {
            event.preventDefault();
            void run(
              "create-reward",
              () => controller.createReward(rewardTitle, Number(rewardCost)),
              (message) => controller.say("reward", message, true),
            );
          }}
        >
          <Field name="reward-title" className="mp-field">
            <FieldLabel className="mp-field-caption">Название</FieldLabel>
            <GlassInput
              id="reward-title"
              maxLength={45}
              value={rewardTitle}
              onValueChange={setRewardTitle}
              required
              className="w-full"
            />
          </Field>
          <Field name="reward-cost" className="mp-field">
            <FieldLabel className="mp-field-caption">Стоимость в баллах</FieldLabel>
            <GlassInput
              id="reward-cost"
              type="number"
              min={1}
              max={1000000}
              value={rewardCost}
              onValueChange={setRewardCost}
              required
              className="w-full"
            />
          </Field>
          <GlassButton
            id="create-reward"
            type="submit"
            material="tinted"
            className="bg-[#d6215a] text-white"
            disabled={!twitch?.connected || !twitch?.configured || busy === "create-reward"}
          >
            Создать новую награду
          </GlassButton>
          <Msg id="reward-feedback" message={snap.messages.reward} />
        </form>
      </GlassCard>

      <GlassCard className="mp-points-card" tint={0.4} blur={2}>
        <form
          id="refund-policy-form"
          className="mp-form mp-refund-form"
          onSubmit={(event) => {
            event.preventDefault();
            void run(
              "refund-policy",
              () => controller.saveRefundPolicy(autoRefund),
              (message) => controller.say("refund", message, true),
            );
          }}
        >
          <h2 className="lgm-panel-title">Возврат баллов</h2>
          <Checkbox
            checked={autoRefund}
            onChange={setAutoRefund}
            label="Автовозврат за неподходящие заявки"
            size="sm"
            shape="rounded"
          />
          <p className="lgm-hint">Ошибочная ссылка или недоступный трек — баллы за заявку вернутся зрителю.</p>
          <GlassButton
            id="save-refund-policy"
            type="submit"
            material="tinted"
            className="bg-[#d6215a] text-white"
            disabled={busy === "refund-policy"}
          >
            Сохранить правило возврата
          </GlassButton>
          <Msg id="refund-policy-feedback" message={snap.messages.refund} />
        </form>
      </GlassCard>
    </section>
  );
}

function HistoryPanel({ controller, snap }: { controller: MusicController; snap: PanelSnapshot }) {
  const state = snap.state;
  const items = (state?.items || []).filter((item) => ["played", "error", "rejected"].includes(item.status)).slice(-30).reverse();
  const [busy, setBusy] = useState<string | null>(null);
  const formatter = useMemo(
    () => new Intl.DateTimeFormat("ru-RU", { timeZone: "Europe/Moscow", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    [],
  );
  const run = async (key: string, action: () => Promise<unknown>) => {
    if (busy) return;
    setBusy(key);
    try {
      await action();
    } catch (error) {
      controller.say("feedback", error instanceof Error ? error.message : String(error), true);
    } finally {
      setBusy(null);
    }
  };
  return (
    <GlassCard className="mp-history-card" id="history-details" tint={0.36} blur={2} hidden={items.length === 0}>
      <div className="mp-section-head">
        <div>
          <p className="lgm-panel-kicker">Архив заказов</p>
          <h2 className="lgm-panel-title">
            История и возврат баллов <span id="history-count">{items.length}</span>
          </h2>
        </div>
      </div>
      <p className="lgm-hint mp-history-hint">На узком экране таблицу можно прокрутить по горизонтали.</p>
      <div className="mp-history-wrap" tabIndex={0} role="region" aria-label="История музыкальных заказов">
        <table className="mp-history-table">
          <caption className="mp-sr-only">Последние музыкальные заказы и возврат баллов</caption>
          <thead>
            <tr>
              <th scope="col">Время, МСК</th>
              <th scope="col">Трек</th>
              <th scope="col">Зритель</th>
              <th scope="col">Статус</th>
              <th scope="col">Баллы</th>
              <th scope="col">Действия</th>
            </tr>
          </thead>
          <tbody id="history">
            {items.length === 0 ? (
              <tr>
                <td colSpan={6}>Заказов пока нет. Здесь появятся прослушанные и отклонённые треки.</td>
              </tr>
            ) : (
              items.map((item) => {
                const date = item.createdAt ? new Date(item.createdAt) : null;
                const canRefund = Boolean(item.redemptionId && !item.settled);
                const points = !item.redemptionId
                  ? "Не списывались"
                  : item.refund === "returned"
                    ? "Возвращены"
                    : item.refund === "pending"
                      ? "Возвращаем…"
                      : item.settled
                        ? "Закрыты в Twitch"
                        : "Возврат доступен";
                return (
                  <tr key={item.id} data-id={item.id}>
                    <td>
                      {date && Number.isFinite(date.getTime()) ? <time dateTime={date.toISOString()}>{formatter.format(date)}</time> : "—"}
                    </td>
                    <td>
                      <strong>{item.title}</strong>
                      <span className="mp-history-meta">
                        {[providerNames[item.provider] || item.provider, item.duration ? time(item.duration) : null, item.substituted ? "версия YouTube" : null]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                      {item.error || item.refundError ? <span className="mp-history-reason">{item.refundError || item.error}</span> : null}
                    </td>
                    <td>{item.user || "—"}</td>
                    <td>
                      <span className={`mp-history-status${["error", "rejected"].includes(item.status) ? " is-error" : ""}`}>
                        {itemStatuses[item.status] || "—"}
                      </span>
                    </td>
                    <td>{points}</td>
                    <td>
                      {canRefund ? (
                        <div className="mp-history-actions">
                          <GlassButton
                            size="sm"
                            disabled={item.refund === "pending" || busy !== null}
                            onClick={() => void run("refund:" + item.id, () => controller.itemAction("refund", item.id))}
                          >
                            {item.refund === "pending" ? "Возвращаем…" : item.refund === "retry" ? "Повторить возврат" : "Вернуть баллы"}
                          </GlassButton>
                          {item.status === "played" ? (
                            <GlassButton
                              size="sm"
                              disabled={busy !== null}
                              onClick={() => void run("complete:" + item.id, () => controller.itemAction("complete", item.id))}
                            >
                              Выполнено
                            </GlassButton>
                          ) : null}
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <p className="lgm-hint">Заказы остаются доступными для возврата, пока вы не нажмёте «Выполнено» или не завершите их в Twitch.</p>
    </GlassCard>
  );
}

export function MusicPanel({ controller }: { controller: MusicController }) {
  const snap = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const videoRef = useCallback(
    (element: HTMLVideoElement | null) => {
      controller.attachVideo(element);
    },
    [controller],
  );
  return (
    <div className="lgm-root mp-root">
      <div className="lgm-backdrop" aria-hidden="true">
        <div className="lgm-bg-base" />
        <div className="lgm-orb lgm-orb-one" />
        <div className="lgm-orb lgm-orb-two" />
        <div className="lgm-orb lgm-orb-three" />
        <div className="lgm-orb lgm-orb-four" />
        <div className="lgm-beam lgm-beam-one" />
        <div className="lgm-beam lgm-beam-two" />
        <span className="lgm-bg-ghost">22</span>
      </div>
      <a className="lgm-skip" href="#main">
        К управлению
      </a>
      <HeroHeader controller={controller} snap={snap} />
      <main id="main" className="mp-main">
        <Msg id="feedback" message={snap.messages.feedback} className="mp-feedback" />
        <PlayerCard controller={controller} snap={snap} videoRef={videoRef} />
        <QueuePanel controller={controller} snap={snap} />
        <ObsPanel controller={controller} snap={snap} />
        <BackgroundPanel controller={controller} snap={snap} />
        <SettingsPanel controller={controller} snap={snap} />
        <PointsPanel controller={controller} snap={snap} />
        <HistoryPanel controller={controller} snap={snap} />
      </main>
      <footer className="lgm-footer">
        <span>ANKUZO · музыка на стриме</span>
        <span>{snap.preview.owner ? "Плеер: этот пульт" : "Плеер: OBS или другой пульт"}</span>
      </footer>
    </div>
  );
}
