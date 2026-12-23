import { useMemo, useState, type FormEvent } from "react";
import { Field, FieldLabel } from "@ui-sdk/react/field";
import {
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiCopy,
  FiExternalLink,
  FiLink,
  FiPause,
  FiPlay,
  FiRadio,
  FiSearch,
  FiSkipBack,
  FiSkipForward,
  FiX,
} from "react-icons/fi";
import {
  GlassBadge,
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

type Tone = "rose" | "violet" | "amber" | "teal";
type SearchScope = "track" | "playlist";

type QueueItem = {
  id: number;
  title: string;
  meta: string;
  tone: Tone;
  mark: string;
};

type ResultItem = {
  title: string;
  meta: string;
  tone: Tone;
  mark: string;
};

const TRACKS = [
  { title: "Ночной эфир", artist: "Ankuzo Radio", duration: 208, tone: "rose" as Tone },
  { title: "Slow Liquid", artist: "Glasswork", duration: 166, tone: "violet" as Tone },
];

const INITIAL_QUEUE: QueueItem[] = [
  { id: 1, title: "Северное сияние", meta: "заказ зрителя · 500 баллов", tone: "amber", mark: "01" },
  { id: 2, title: "After Hours", meta: "YouTube · ссылка из чата", tone: "violet", mark: "02" },
  { id: 3, title: "Тихий дождь", meta: "Яндекс Музыка · плейлист", tone: "teal", mark: "03" },
];

const COLLECTIONS = [
  { value: "likes", label: "Любимые треки" },
  { value: "wave", label: "Моя волна" },
  { value: "code", label: "Для кода" },
];

const SEARCH_SCOPES: { value: SearchScope; label: string }[] = [
  { value: "track", label: "Треки" },
  { value: "playlist", label: "Плейлисты" },
];

const SEARCH_CATALOG: Record<SearchScope, ResultItem[]> = {
  track: [
    { title: "Ночной эфир", meta: "Ankuzo Radio · 3:28", tone: "rose", mark: "22" },
    { title: "Slow Liquid", meta: "Glasswork · 2:46", tone: "violet", mark: "◇" },
    { title: "Городские огни", meta: "Северный ветер · 4:02", tone: "amber", mark: "☾" },
  ],
  playlist: [
    { title: "Для кода", meta: "42 трека · подборка", tone: "teal", mark: "{}" },
    { title: "Ночная смена", meta: "28 треков · от Ankuzo", tone: "violet", mark: "22" },
    { title: "Тихий эфир", meta: "18 треков · lo-fi", tone: "rose", mark: "~" },
  ],
};

const GRID_COLS = 13;
const GRID_ROWS = 7;

function gridFade(col: number, row: number) {
  const distance = Math.hypot(
    (col - (GRID_COLS - 1) / 2) / (GRID_COLS / 2),
    (row - (GRID_ROWS - 1) / 2) / (GRID_ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
}

function formatTime(totalSeconds: number) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function pluralTracks(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "трек";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "трека";
  return "треков";
}

function PlayerGrid() {
  return (
    <div className="lgm-player-grid" aria-hidden="true">
      {Array.from({ length: GRID_COLS * GRID_ROWS }, (_, index) => (
        <span key={index} style={{ opacity: gridFade(index % GRID_COLS, Math.floor(index / GRID_COLS)) }}>
          <i className="lgm-grid-line-h" />
          <i className="lgm-grid-line-v" />
        </span>
      ))}
    </div>
  );
}

export function LiquidGlassMusicDemo() {
  const [connected, setConnected] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [elapsed, setElapsed] = useState(102);
  const [localVolume, setLocalVolume] = useState(70);
  const [obsVolume, setObsVolume] = useState(70);

  const [queue, setQueue] = useState<QueueItem[]>(INITIAL_QUEUE);
  const [trackUrl, setTrackUrl] = useState("");
  const [showVideo, setShowVideo] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);

  const [copyNote, setCopyNote] = useState("");

  const [scope, setScope] = useState<SearchScope>("track");
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);
  const [collection, setCollection] = useState("likes");
  const [bgStatus, setBgStatus] = useState("Не включена");
  const [activeResult, setActiveResult] = useState<string | null>(null);

  const [spotifySearch, setSpotifySearch] = useState(false);
  const [autoRefund, setAutoRefund] = useState(true);

  const track = TRACKS[trackIndex];
  const bgOn = bgStatus !== "Не включена";
  const queueIsEmpty = queue.length === 0;

  const results = useMemo(() => {
    if (submittedQuery === null) return [];
    const needle = submittedQuery.toLocaleLowerCase("ru");
    if (!needle) return [];
    return SEARCH_CATALOG[scope].filter((item) =>
      `${item.title} ${item.meta}`.toLocaleLowerCase("ru").includes(needle),
    );
  }, [scope, submittedQuery]);

  const switchTrack = (direction: 1 | -1) => {
    setTrackIndex((index) => (index + direction + TRACKS.length) % TRACKS.length);
    setElapsed(0);
  };

  const addFromForm = () =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        const raw = trackUrl.trim();
        let title = "Трек по ссылке";
        if (raw) {
          try {
            title = new URL(raw).hostname.replace(/^www\./, "");
          } catch {
            title = raw.slice(0, 42);
          }
        }
        setQueue((previous) => [
          ...previous,
          {
            id: Date.now(),
            title,
            meta: "Только что · добавлено из формы",
            tone: "rose",
            mark: String(previous.length + 1).padStart(2, "0"),
          },
        ]);
        setTrackUrl("");
        resolve();
      }, 750);
    });

  const moveItem = (index: number, direction: -1 | 1) => {
    setQueue((previous) => {
      const target = index + direction;
      if (target < 0 || target >= previous.length) return previous;
      const next = [...previous];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removeItem = (id: number) => {
    setQueue((previous) => previous.filter((item) => item.id !== id));
  };

  const copyOverlayLink = () => {
    const value = "https://ankuzo.online/obs/overlay?token=demo";
    void navigator.clipboard?.writeText(value).catch(() => undefined);
    setCopyNote("Ссылка скопирована (демо)");
    window.setTimeout(() => setCopyNote(""), 2400);
  };

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (submittedQuery !== null) setSubmittedQuery(null);
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = query.trim();
    if (!next) return;
    setSubmittedQuery(next);
  };

  const pickCollection = () => {
    const found = COLLECTIONS.find((option) => option.value === collection);
    setBgStatus(found?.label ?? "Любимые треки");
    setActiveResult(null);
  };

  const pickResult = (item: ResultItem) => {
    const key = `${scope}:${item.title}`;
    setActiveResult(key);
    setBgStatus(item.title);
  };

  return (
    <div className="lgm-root">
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

      <a className="lgm-skip" href="#player">
        К содержанию
      </a>

      <header className="lgm-header">
        <a className="lgm-wordmark" href="#top" aria-label="Ankuzo — наверх">
          Ankuzo<span>.</span>
        </a>
        <nav className="lgm-nav" aria-label="Разделы пульта">
          <a href="#player">Плеер</a>
          <a href="#queue">Очередь</a>
          <a href="#background">Мой фон</a>
          <a href="#settings">Настройки</a>
        </nav>
        <div className="lgm-connection">
          <span
            className={`lgm-status${connected ? " is-on" : ""}`}
            role="status"
            aria-label={connected ? "Twitch подключён" : "Twitch не подключён"}
          >
            <i className="lgm-status-dot" aria-hidden="true" />
            <span className="lgm-status-full" aria-hidden="true">
              {connected ? "Twitch подключён" : "Twitch не подключён"}
            </span>
            <span className="lgm-status-short" aria-hidden="true">
              Twitch
            </span>
          </span>
          <GlassButton
            size="md"
            material={connected ? "clear" : "tinted"}
            className={connected ? "" : "bg-[#d6215a] text-white"}
            onClick={() => setConnected((value) => !value)}
          >
            {connected ? "Отключить" : "Подключить"}
          </GlassButton>
        </div>
      </header>

      <main id="top">
        <section className="lgm-hero" aria-labelledby="lgm-title">
          <p className="lgm-eyebrow">Концепт визуала · музыка · Liquid Glass</p>
          <h1 className="lgm-title" id="lgm-title">
            Музыка
            <br />
            <em>на стриме</em>
          </h1>
          <div className="lgm-hero-side">
            <p className="lgm-lede">
              Очередь заказов, фоновая Яндекс Музыка и звук для OBS — в одном стеклянном пульте.
            </p>
            <p className="lgm-hero-meta">Один экран · демо-данные</p>
          </div>
        </section>

        <div className="lgm-shell">
          <div className="lgm-layout">
            <section className="lgm-player" id="player" aria-label="Сейчас играет">
              <div className="lgm-player-aura" aria-hidden="true">
                <div className="lgm-aura-orb lgm-aura-a" />
                <div className="lgm-aura-orb lgm-aura-b" />
                <div className="lgm-aura-orb lgm-aura-c" />
                <span className="lgm-aura-ghost">22</span>
                <PlayerGrid />
              </div>

              <GlassCard className="lgm-player-card" tint={0.52} blur={2.5}>
                <GlassBadge
                  className="lgm-badge absolute -top-2.5 -right-2.5 z-10 bg-[#d6215a] !text-[10px] text-white"
                  dotColor="#ffd3df"
                >
                  Live
                </GlassBadge>
                <div className="lgm-now-head">
                  <span className="lgm-overline">Сейчас играет</span>
                </div>

                <div className="lgm-now-body">
                  <div className={`lgm-cover tone-${track.tone}`} aria-hidden="true">
                    <span className="lgm-cover-ring" />
                    <span className="lgm-cover-sun" />
                    <span className="lgm-cover-caption">ANKUZO RADIO</span>
                    <span className="lgm-cover-num">22</span>
                  </div>

                  <div className="lgm-now-info">
                    <p className="lgm-now-source">Яндекс Музыка · фоновая волна</p>
                    <h2 className="lgm-now-title">{track.title}</h2>
                    <p className="lgm-now-artist">{track.artist}</p>
                    <div className="lgm-seek">
                      <span className="lgm-time">{formatTime(elapsed)}</span>
                      <div className="lgm-seek-slider">
                        <RangeSlider
                          label=""
                          showValue={false}
                          value={elapsed}
                          max={track.duration}
                          onChange={setElapsed}
                          color="#ff6b93"
                          size="sm"
                        />
                      </div>
                      <span className="lgm-time">{formatTime(track.duration)}</span>
                    </div>
                  </div>
                </div>

                <div className="lgm-transport-row">
                  <GlassButtonGroup
                    aria-label="Управление воспроизведением"
                    size="md"
                    className="bg-[#d6215a] text-white"
                  >
                    <GlassButtonGroupItem aria-label="Предыдущий трек" onClick={() => switchTrack(-1)}>
                      <FiSkipBack aria-hidden="true" />
                    </GlassButtonGroupItem>
                    <GlassButtonGroupItem
                      aria-label={playing ? "Пауза" : "Воспроизвести"}
                      aria-pressed={playing}
                      onClick={() => setPlaying((value) => !value)}
                    >
                      {playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                    </GlassButtonGroupItem>
                    <GlassButtonGroupItem aria-label="Следующий трек" onClick={() => switchTrack(1)}>
                      <FiSkipForward aria-hidden="true" />
                    </GlassButtonGroupItem>
                  </GlassButtonGroup>
                  <p className="lgm-transport-meta">
                    Очередь: {queue.length} {pluralTracks(queue.length)} · {bgOn ? "фон включён" : "фон выключен"}
                  </p>
                </div>
              </GlassCard>

              <div className="lgm-levels" aria-label="Громкость">
                <div className="lgm-level">
                  <RangeSlider
                    label="Для меня, %"
                    value={localVolume}
                    onChange={setLocalVolume}
                    color="#ff6b93"
                    startIcon="volume"
                    size="md"
                  />
                  <p className="lgm-hint">Только в этом браузере</p>
                </div>
                <div className="lgm-level">
                  <RangeSlider
                    label="Для OBS, %"
                    value={obsVolume}
                    onChange={setObsVolume}
                    color="#ffb45e"
                    startIcon="volume"
                    size="md"
                  />
                  <p className="lgm-hint">Звук на трансляции</p>
                </div>
              </div>
            </section>

            <aside className="lgm-queue lgm-panel" id="queue" aria-labelledby="queue-title">
              <div className="lgm-panel-head">
                <div>
                  <p className="lgm-panel-kicker">Заказ зрителя</p>
                  <h2 className="lgm-panel-title" id="queue-title">
                    Добавить трек
                  </h2>
                </div>
                <span className="lgm-panel-index" aria-hidden="true">
                  01
                </span>
              </div>
              <p className="lgm-panel-sub">YouTube, VK, Spotify или Яндекс Музыка — одна ссылка.</p>

              <form className="lgm-add-form" onSubmit={(event) => event.preventDefault()}>
                <Field name="track-url" className="lgm-field">
                  <FieldLabel className="lgm-field-label">Ссылка</FieldLabel>
                  <GlassInput
                    size="lg"
                    type="url"
                    inputMode="url"
                    value={trackUrl}
                    onValueChange={setTrackUrl}
                    placeholder="https://music.yandex.ru/..."
                    clearable
                    clearLabel="Очистить ссылку"
                    className="w-full"
                  />
                </Field>
              </form>

              <GlassActionButton
                size="lg"
                material="tinted"
                className="lgm-add-action w-full bg-[#d6215a] text-white"
                pendingLabel="Добавляю"
                successLabel="Добавлено"
                resetAfter={1800}
                onAction={addFromForm}
              >
                Добавить в очередь
              </GlassActionButton>

              <div className="lgm-switch-list">
                <Switch
                  label="Показывать клип"
                  checked={showVideo}
                  onChange={setShowVideo}
                  size="md"
                  color="#d6215a"
                />
                <Switch
                  label="Автовоспроизведение очереди"
                  checked={autoPlay}
                  onChange={setAutoPlay}
                  size="md"
                  color="#d6215a"
                />
              </div>

              <div className="lgm-queue-head">
                <h3>Очередь</h3>
                <span className="lgm-count">
                  {queue.length} {pluralTracks(queue.length)}
                </span>
              </div>

              <ol className="lgm-queue-list">
                {queueIsEmpty ? (
                  <li className="lgm-empty">
                    <strong>Заказов пока нет</strong>
                    <span>Добавь ссылку выше или дождись заказа зрителя.</span>
                  </li>
                ) : (
                  queue.map((item, index) => (
                    <li key={item.id} className="lgm-queue-item">
                      <span className={`lgm-mini-cover tone-${item.tone}`} aria-hidden="true">
                        {item.mark}
                      </span>
                      <span className="lgm-queue-copy">
                        <strong>{item.title}</strong>
                        <span>{item.meta}</span>
                      </span>
                      <span className="lgm-queue-actions">
                        <button
                          type="button"
                          className="lgm-icon-btn"
                          aria-label={`Переместить «${item.title}» выше`}
                          disabled={index === 0}
                          onClick={() => moveItem(index, -1)}
                        >
                          <FiChevronUp aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="lgm-icon-btn"
                          aria-label={`Переместить «${item.title}» ниже`}
                          disabled={index === queue.length - 1}
                          onClick={() => moveItem(index, 1)}
                        >
                          <FiChevronDown aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="lgm-icon-btn"
                          aria-label={`Убрать «${item.title}» из очереди`}
                          onClick={() => removeItem(item.id)}
                        >
                          <FiX aria-hidden="true" />
                        </button>
                      </span>
                    </li>
                  ))
                )}
              </ol>
            </aside>

            <section className="lgm-obs" id="obs-link" aria-labelledby="obs-title">
              <div className="lgm-section-head">
                <div>
                  <p className="lgm-panel-kicker">OBS</p>
                  <h2 className="lgm-section-title" id="obs-title">
                    Ссылка для OBS
                  </h2>
                </div>
                <p className="lgm-section-note">960 × 640 · управлять аудио через OBS</p>
              </div>
              <div className="lgm-obs-row">
                <div className="lgm-obs-field">
                  <GlassInput
                    size="lg"
                    readOnly
                    defaultValue="https://ankuzo.online/obs/overlay?token=demo"
                    clearable={false}
                    start={<FiLink aria-hidden="true" />}
                    aria-label="Личная ссылка для OBS"
                    className="w-full"
                  />
                </div>
                <GlassButton
                  size="lg"
                  material="tinted"
                  className="bg-[#d6215a] text-white"
                  icon={<FiCopy aria-hidden="true" />}
                  iconPosition="start"
                  onClick={copyOverlayLink}
                >
                  Копировать
                </GlassButton>
                <GlassButton
                  size="lg"
                  asChild
                  icon={<FiExternalLink aria-hidden="true" />}
                  iconPosition="end"
                >
                  <a href="https://ankuzo.online/obs/music/" target="_blank" rel="noreferrer">
                    Открыть
                  </a>
                </GlassButton>
              </div>
              <p className="lgm-hint lgm-copy-note" role="status" aria-live="polite">
                {copyNote}
              </p>
            </section>

            <section className="lgm-background lgm-panel" id="background" aria-labelledby="bg-title">
              <div className="lgm-bg-head">
                <div>
                  <p className="lgm-panel-kicker">Фоновая музыка</p>
                  <h2 className="lgm-panel-title" id="bg-title">
                    Яндекс Музыка
                  </h2>
                </div>
                <span className={`lgm-state${bgOn ? " is-on" : ""}`} role="status">
                  <i aria-hidden="true" />
                  {bgStatus}
                </span>
              </div>

              <div className="lgm-bg-grid">
                <section className="lgm-bg-col" aria-label="Моя музыка">
                  <h3 className="lgm-col-title">Моя музыка</h3>
                  <div className="lgm-wave-row">
                    <GlassButton
                      size="md"
                      material="tinted"
                      className="bg-[#d6215a] text-white"
                      icon={<FiRadio aria-hidden="true" />}
                      iconPosition="start"
                      onClick={() => {
                        setBgStatus("Моя волна");
                        setActiveResult(null);
                      }}
                    >
                      Моя волна
                    </GlassButton>
                    <p className="lgm-hint">Поток по вашим вкусам</p>
                  </div>
                  <div className="lgm-library-row">
                    <div className="lgm-select-grow">
                      <GlassSelect
                        label="Моя коллекция"
                        value={collection}
                        onValueChange={(next) => setCollection(next ?? "likes")}
                        options={COLLECTIONS}
                        className="!w-full"
                      />
                    </div>
                    <GlassButton
                      size="lg"
                      icon={<FiPlay aria-hidden="true" />}
                      iconPosition="start"
                      onClick={pickCollection}
                    >
                      Слушать
                    </GlassButton>
                  </div>
                  <p className="lgm-hint lgm-bg-note">
                    Заказ дождётся конца фоновой песни. После очереди заказов продолжится выбранная музыка.
                  </p>
                </section>

                <section className="lgm-bg-col" aria-label="Поиск треков и плейлистов Яндекса">
                  <h3 className="lgm-col-title">Поиск треков и плейлистов</h3>
                  <GlassTabs
                    aria-label="Где искать"
                    size="md"
                    value={scope}
                    onValueChange={(next) => setScope(next)}
                    options={SEARCH_SCOPES}
                    highlightClassName="bg-[#c11e50]"
                  />
                  <form className="lgm-search-form" onSubmit={handleSearch}>
                    <div className="lgm-search-field">
                      <GlassInput
                        size="md"
                        type="search"
                        value={query}
                        onValueChange={handleQueryChange}
                        placeholder={scope === "track" ? "Исполнитель или трек" : "Название плейлиста"}
                        clearable
                        clearLabel="Очистить поиск"
                        start={<FiSearch aria-hidden="true" />}
                        aria-label="Поиск в Яндекс Музыке"
                        className="w-full"
                      />
                    </div>
                    <GlassButton type="submit" size="md" material="tinted" className="bg-[#d6215a] text-white">
                      Найти
                    </GlassButton>
                  </form>

                  {submittedQuery === null ? (
                    <p className="lgm-hint lgm-search-hint">
                      Демо-каталог: попробуйте «Ночной эфир» или «для кода».
                    </p>
                  ) : results.length === 0 ? (
                    <p className="lgm-empty-results">
                      В демо-каталоге ничего не нашлось. Попробуйте «Ночной эфир» или «для кода».
                    </p>
                  ) : (
                    <ul className="lgm-results" aria-label="Результаты поиска">
                      {results.map((item) => {
                        const active = activeResult === `${scope}:${item.title}`;
                        return (
                          <li key={item.title} className="lgm-result">
                            <span className={`lgm-mini-cover tone-${item.tone}`} aria-hidden="true">
                              {item.mark}
                            </span>
                            <span className="lgm-result-copy">
                              <strong>{item.title}</strong>
                              <span>{item.meta}</span>
                            </span>
                            <GlassButton
                              size="sm"
                              material="tinted"
                              className="bg-[#d6215a] text-white"
                              icon={active ? <FiCheck aria-hidden="true" /> : <FiPlay aria-hidden="true" />}
                              iconPosition="start"
                              onClick={() => pickResult(item)}
                            >
                              {active ? "В эфире" : "Слушать"}
                            </GlassButton>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              </div>
            </section>

            <section className="lgm-settings" id="settings" aria-labelledby="settings-title">
              <div className="lgm-settings-intro">
                <p className="lgm-panel-kicker">Настройки</p>
                <h2 className="lgm-section-title" id="settings-title">
                  Правила эфира
                </h2>
                <p className="lgm-hint">
                  Три коротких блока вместо длинной формы: лимит трека, подключения и награда за музыку.
                </p>
              </div>

              <GlassAccordion variant="tiles" defaultValue={["playback"]} className="lgm-accordion">
                <GlassAccordionItem value="playback">
                  <GlassAccordionTrigger>Воспроизведение</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p className="lgm-tile-copy">Лимит трека — 10 минут. В очереди до 40 заказов.</p>
                    <Switch
                      label="Искать версию Spotify на YouTube"
                      checked={spotifySearch}
                      onChange={setSpotifySearch}
                      size="md"
                      color="#e24678"
                    />
                  </GlassAccordionContent>
                </GlassAccordionItem>
                <GlassAccordionItem value="accounts">
                  <GlassAccordionTrigger>Подключения</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <div className="lgm-tile-rows">
                      <div className="lgm-tile-row">
                        <span>Яндекс Музыка</span>
                        <span>Не подключена</span>
                      </div>
                      <div className="lgm-tile-row">
                        <span>VK Музыка</span>
                        <span>Не подключена</span>
                      </div>
                    </div>
                    <p className="lgm-tile-copy">Вход откроется на странице сервиса, пароль останется у него.</p>
                  </GlassAccordionContent>
                </GlassAccordionItem>
                <GlassAccordionItem value="rewards">
                  <GlassAccordionTrigger>Награда за музыку</GlassAccordionTrigger>
                  <GlassAccordionContent>
                    <p className="lgm-tile-copy">«Заказать музыку» — 500 баллов. Возврат за неподходящие заявки включён.</p>
                    <Checkbox
                      label="Автовозврат за неподходящие заявки"
                      checked={autoRefund}
                      onChange={setAutoRefund}
                      color="#e24678"
                    />
                  </GlassAccordionContent>
                </GlassAccordionItem>
              </GlassAccordion>
            </section>
          </div>

          <footer className="lgm-footer">
            <span>Ankuzo · 2026</span>
            <span>Прототип визуала · Liquid Glass UI · демо-данные</span>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default LiquidGlassMusicDemo;
