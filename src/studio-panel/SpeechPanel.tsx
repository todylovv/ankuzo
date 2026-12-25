/* oxlint-disable react/set-state-in-effect, react-hooks/exhaustive-deps -- form mirrors the server snapshot while not dirty */
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { FiMic, FiRefreshCw, FiRotateCcw, FiSquare } from "react-icons/fi";
import { GlassButton, GlassCard } from "@/components/liquid-glass";
import { GlassInput } from "@/components/liquid-glass/glass-input";
import { GlassSelect } from "@/components/liquid-glass/glass-select";
import { Switch } from "@/components/liquid-glass/controls/Switch";
import type { SpeechController, SpeechRules } from "./SpeechController";

type RuleField = "threshold" | "windowSeconds" | "cooldownSeconds" | "durationSeconds";

const DEFAULT_RULES: SpeechRules = { enabled: true, showCounter: true, threshold: 5, windowSeconds: 15, cooldownSeconds: 30, durationSeconds: 5 };

export function SpeechPanel({ controller }: { controller: SpeechController }) {
  const snap = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
  const state = snap.state;
  const [rules, setRules] = useState<SpeechRules>(DEFAULT_RULES);
  const [dirty, setDirty] = useState(false);
  const [invalid, setInvalid] = useState<RuleField | null>(null);
  const [meter, setMeter] = useState(0);
  const preview = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!state || dirty) return;
    setRules({ ...state.rules });
  }, [state, dirty]);

  useEffect(() => {
    const id = window.setInterval(() => setMeter(controller.getLevel()), 100);
    return () => clearInterval(id);
  }, [controller]);

  const bounds: Record<RuleField, [number, number]> = {
    threshold: [2, 30],
    windowSeconds: [5, 120],
    cooldownSeconds: [10, 600],
    durationSeconds: [2, 20],
  };
  const setRule = (key: keyof SpeechRules, value: boolean | string) => {
    setDirty(true);
    if (key !== "threshold" && key !== "windowSeconds" && key !== "cooldownSeconds" && key !== "durationSeconds") {
      setRules((current) => ({ ...current, [key]: Boolean(value) }));
      return;
    }
    setRules((current) => ({ ...current, [key]: value === "" ? 0 : Number(value) }));
    setInvalid(null);
  };
  const saveRules = () => {
    setInvalid(null);
    void controller
      .saveRules(rules, (field) => {
        setInvalid(field as RuleField);
        setDirty(true);
      })
      .then((ok) => {
        if (ok) {
          setDirty(false);
          setInvalid(null);
        }
      });
  };
  const appliedRules = state?.rules || DEFAULT_RULES;
  const healthText = !state
    ? "Проверяем распознавание…"
    : state.health.ready
      ? state.health.model === "small"
        ? "Повышенная точность · русский язык"
        : "Распознавание готово · русский язык"
      : state.health.failed
        ? "Распознавание недоступно. Проверка повторится автоматически."
        : "Модель речи загружается. Проверка повторится автоматически.";
  const deviceOptions = useMemo(() => snap.devices.map((device) => ({ value: device.value, label: device.label })), [snap.devices]);
  const canStart = Boolean(state?.health?.ready) && !snap.sessionActive && !snap.connecting && !snap.stopping && !state?.active;
  const canStop = (snap.sessionActive || snap.connecting) && !snap.stopping;
  const canReset = !snap.sessionActive && !snap.connecting && !snap.stopping && !state?.active && !state?.processing && Boolean(state);
  const eventTime = (at: number) => new Date(at).toLocaleTimeString("ru-RU", { timeZone: "Europe/Moscow", hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <div className="sp-root">
      <GlassCard className="sp-card" tint={0.42} blur={2.4}>
        <div className="sp-heading">
          <div>
            <p className="sp-kicker">Речь</p>
            <h2 className="sp-title">Счётчик мата</h2>
            <p className="sp-lede">Твой микрофон → сервер → счётчик и реакция в OBS.</p>
          </div>
          <div className="sp-counter-actions">
            <div className="sp-total">
              <output id="speech-count" aria-label="Всего матерных слов">
                {(state?.count ?? 0).toLocaleString("ru-RU")}
              </output>
              <span>за этот стрим</span>
            </div>
            <GlassButton
              id="speech-reset"
              size="sm"
              disabled={!canReset}
              aria-expanded={snap.resetConfirm}
              onClick={() => controller.setResetConfirm(true)}
            >
              <FiRotateCcw aria-hidden="true" /> Сбросить счётчик
            </GlassButton>
          </div>
        </div>

        {snap.resetConfirm ? (
          <div id="speech-reset-confirm" className="sp-confirm" role="region" aria-label="Подтверждение сброса счётчика">
            <p>Сбросить счётчик мата до нуля? Журнал последних срабатываний тоже очистится.</p>
            <div className="sp-buttons">
              <GlassButton size="sm" onClick={() => controller.setResetConfirm(false)}>
                Отмена
              </GlassButton>
              <GlassButton size="sm" material="tinted" className="bg-[#d6215a] text-white" onClick={() => void controller.resetCounter()}>
                Да, сбросить
              </GlassButton>
            </div>
            {snap.resetFeedback.text ? <p className="sp-error">{snap.resetFeedback.text}</p> : null}
          </div>
        ) : null}

        <div className="sp-columns">
          <section className="sp-panel" aria-label="Микрофон">
            <h3>Микрофон</h3>
            <p id="speech-health" className="sp-note" role="status">
              {healthText}
            </p>
            <div className="sp-field">
              <span className="sp-caption">Устройство на этом компьютере</span>
              <GlassSelect
                label="Микрофон"
                options={deviceOptions}
                value={snap.selectedDevice}
                onValueChange={(value) => controller.setSelectedDevice(value || "")}
                disabled={snap.sessionActive || snap.connecting || snap.stopping}
              />
            </div>
            <p className="sp-note">Выбери тот же микрофон, что и в OBS. Названия появятся после разрешения доступа.</p>
            <p className="sp-note">Режим повышенной точности: собираем фразы по 6–8 секунд, чтобы лучше понимать русский. Счётчик обновляется после распознавания, с задержкой.</p>
            <div className="sp-buttons">
              <GlassButton
                id="speech-start"
                size="md"
                material="tinted"
                className="bg-[#d6215a] text-white"
                disabled={!canStart}
                onClick={() => void controller.startMic()}
              >
                <FiMic aria-hidden="true" /> Подключить микрофон
              </GlassButton>
              <GlassButton id="speech-stop" size="md" disabled={!canStop} onClick={() => void controller.stop()}>
                <FiSquare aria-hidden="true" /> Остановить
              </GlassButton>
              <GlassButton id="speech-devices" size="md" disabled={snap.sessionActive || snap.connecting || snap.stopping} onClick={() => void controller.loadDevices()}>
                <FiRefreshCw aria-hidden="true" /> Обновить устройства
              </GlassButton>
            </div>
            <div className="sp-meter-wrap">
              <span className="sp-caption">Уровень микрофона</span>
              <div className="sp-meter" role="meter" aria-label="Уровень микрофона" aria-valuemin={0} aria-valuemax={1} aria-valuenow={meter}>
                <i style={{ transform: `scaleX(${Math.max(0, Math.min(1, meter))})` }} />
              </div>
            </div>
            <p id="speech-status" className={`sp-status${snap.statusError ? " error" : ""}`} role="status" aria-live="polite">
              {snap.status}
            </p>
            <p className="sp-note">Оставь эту вкладку открытой. Кнопка «Остановить» отключит передачу звука. Отключение микрофона в OBS не отключает его здесь; фильтры OBS тоже не применяются.</p>
            <details className="sp-details">
              <summary>Что сохраняется</summary>
              <p className="sp-note">Аудио не записывается на диск и не отправляется сторонним сервисам. Последняя распознанная фраза видна только в пульте и хранится в памяти до следующей фразы или перезапуска. В журнале сохраняются только время и найденные матерные слова: последние 100 срабатываний. Общий счётчик сохраняется до нового стрима.</p>
            </details>
            <div className="sp-last">
              <span className="sp-caption">Последняя фраза</span>
              <output id="speech-last-text">{state?.lastText || "Появится после подключения микрофона."}</output>
            </div>
            <p id="speech-latency" className="sp-note">
              {state?.lastMetrics
                ? `Последний фрагмент: ${(state.lastMetrics.audioMs / 1000).toFixed(1)} с звука, ${(state.lastMetrics.processingMs / 1000).toFixed(1)} с обработки.${
                    state.lastMetrics.corrections?.length
                      ? " Уточнено: " + state.lastMetrics.corrections.map((item) => `${item.heard} → ${item.corrected}`).join(", ") + "."
                      : ""
                  }`
                : ""}
            </p>
          </section>

          <form
            id="speech-rules"
            className="sp-panel sp-rules"
            noValidate
            onInput={() => setDirty(true)}
            onSubmit={(event) => {
              event.preventDefault();
              saveRules();
            }}
          >
            <h3>Реакция на частый мат</h3>
            <p className="sp-note">Пока вместо мема — временная плашка «Полегче». Сам мем выберешь позже.</p>
            <div className="sp-switches">
              <Switch label="Показывать реакцию" checked={rules.enabled} onChange={(checked) => setRule("enabled", checked)} size="md" color="#d6215a" />
              <Switch label="Счётчик в кадре" checked={rules.showCounter} onChange={(checked) => setRule("showCounter", checked)} size="md" color="#d6215a" />
            </div>
            <div className="sp-grid-2">
              {(
                [
                  ["threshold", "Слов для реакции", "speech-threshold"],
                  ["windowSeconds", "За сколько секунд", "speech-window"],
                  ["cooldownSeconds", "Пауза между реакциями, сек.", "speech-cooldown"],
                  ["durationSeconds", "Показывать, сек.", "speech-duration"],
                ] as [RuleField, string, string][]
              ).map(([field, label, id]) => (
                <label key={field} className="sp-field">
                  <span className="sp-caption">{label}</span>
                  <GlassInput
                    id={id}
                    type="number"
                    min={bounds[field][0]}
                    max={bounds[field][1]}
                    inputMode="numeric"
                    value={String(rules[field] ?? "")}
                    onValueChange={(value) => setRule(field, value)}
                    aria-invalid={invalid === field}
                    className="w-full"
                    clearable={false}
                  />
                </label>
              ))}
            </div>
            <GlassButton type="submit" material="tinted" className="bg-[#d6215a] text-white">
              Сохранить правило
            </GlassButton>
            <p id="speech-rule-feedback" className={`sp-feedback${snap.ruleFeedback.error ? " error" : ""}`} role="status" aria-live="polite">
              {snap.ruleFeedback.text}
            </p>
            <p className="sp-note">Правило действует сразу после сохранения и не зависит от того, открыт ли этот пульт.</p>
          </form>
        </div>

        <div className="sp-output">
          <div>
            <h3>Добавить в OBS</h3>
            <p className="sp-note">Отдельный прозрачный источник «Браузер», 1920 × 1080. Счётчик справа вверху, реакция — по центру. Личная ссылка открывает только картинку; журнал и микрофон остаются под паролем.</p>
            <GlassButton id="speech-copy" size="md" onClick={() => void controller.copyLink()}>
              Скопировать ссылку счётчика
            </GlassButton>
            <p id="speech-link-feedback" className={`sp-feedback${snap.link.error ? " error" : ""}`} role="status">
              {snap.link.feedback}
            </p>
            {snap.link.manual ? (
              <label className="sp-field" id="speech-link-manual">
                <span className="sp-caption">Личная ссылка для ручного копирования</span>
                <GlassInput id="speech-url" readOnly value={snap.link.url} clearable={false} className="w-full" onFocus={(event) => event.currentTarget.select()} />
              </label>
            ) : null}
            <GlassButton
              id="speech-preview-test"
              size="md"
              onClick={() => preview.current?.contentWindow?.postMessage({ type: "ankuzo-rage-preview" }, location.origin)}
            >
              Проверить плашку здесь
            </GlassButton>
            <p className="sp-note">Проверка видна только в окне предпросмотра. В эфир не отправляется.</p>
          </div>
          <iframe
            ref={preview}
            id="speech-preview"
            title="Предпросмотр счётчика и временной реакции"
            src="rage.html?preview=1"
            className="sp-preview"
          />
        </div>

        <div className="sp-log">
          <h3>Последние срабатывания</h3>
          <p id="speech-log-empty" className="sp-note" hidden={Boolean(state?.events.length)}>
            Срабатываний пока нет. После распознавания мата здесь появятся время и найденные слова.
          </p>
          <ol id="speech-events" className="sp-events" aria-label="Журнал распознавания мата">
            {(state?.events || []).map((event) => (
              <li key={event.id}>
                <time dateTime={new Date(event.at).toISOString()}>{eventTime(event.at)}</time>
                <span>{event.words.join(", ")}</span>
                <strong>+{event.added}</strong>
              </li>
            ))}
          </ol>
        </div>
        <p className="sp-note sp-applied">
          Сохранённое правило: {appliedRules.threshold} слов за {appliedRules.windowSeconds} с, пауза {appliedRules.cooldownSeconds} с, показ {appliedRules.durationSeconds} с.
        </p>
      </GlassCard>
    </div>
  );
}
