# Главная: второй пакет оптимизаций и исправления — 23 декабря 2026

Продолжение `docs/main-page-optimization-2026-12-23.md`. В этом пакете исправлены Discord-карточка
на коротких desktop-экранах и «чёрная» FACEIT-карта на мобильном, добавлены AVIF/WebM-версии
тяжёлых ассетов. Дополнительно исследованы (без исправления по просьбе) первый свайп на
мобильном и подлагивание сцены с пятью картами.

## Что изменено

### Discord-карточка на коротких экранах

Причина: при высоте viewport ≤840 px (включая масштаб 125% на 1920×1080 → CSS 1536×733)
`discord-card.css` включал у `.about-copy` внутренний `overflow-y:auto` с ограничением высоты,
поэтому низ Discord-карточки обрезался. Компактные правила `art.css` перекрывались более поздними
правилами `discord-card.css`.

- `src/art/discord-card.css`: в конец добавлены согласованные высотные правила для
  `min-width:1280px` (где Discord и ссылки стоят в две колонки):
  - `max-height:880px` — компактные отступы, баннер/рамка/шрифты по `svh`, `overflow:visible`;
  - `max-height:780px` — ещё компактнее для 1280×720, 1366×768, 1536×733.
- На ширинах 761–1279 px (где колонки складываются вертикально) сохранён прежний внутренний
  скролл, чтобы карточка не наезжала на нижнюю навигацию (проверено на 800×720).
- Проверено: `1280×720`, `1366×768`, `1536×733`, `1280×800`, `1536×820`, `1366×850`,
  `1680×880`, `1440×900`, `1536×864`, `1920×900`, `1920×916`, `1920×1080` — карточка целиком
  в кадре, внутреннего скролла нет.

### «Чёрная карта» FACEIT на мобильном

На iPhone Safari карточка FACEIT после перехода от пяти карт выглядела как тёмная рубашка:
оставались только фон/рамка `.traveller-front` и водяной знак, а содержимое (`faceit-on-card`,
углы, SVG-лента) не отрисовывалось.

Причина: классическая ошибка композитинга iOS Safari — у 3D-элемента
(`.flipper` с `transform-style:preserve-3d`, `.traveller` с `perspective` и анимацией
`translate3d/scale`) стояли `backface-visibility:hidden` на `.traveller-front/.traveller-back`
и `.card-band`. WebKit на iOS может «терять» композитируемые дочерние слои (opacity/z-index/
translateZ) внутри такого слоя. При этом видимость сторон уже полностью управляется из
`motion.js`: `travellerFront.style.visibility = pose.flip < 90 ? 'visible' : 'hidden'`,
`travellerBack` — наоборот.

- `src/art/art.css`: убраны `backface-visibility`/`-webkit-backface-visibility` у
  `.traveller-front`, `.traveller-back` и `.card-band`. Визуал переворота не меняется.
- В конце `art.css` оставлен комментарий-предупреждение, чтобы правило не вернули случайно.

### AVIF для тяжёлых изображений (с WebP-fallback)

| Файл | WebP | AVIF | Экономия | PSNR RGB |
|---|---:|---:|---:|---:|
| `character-display-v2` (1024×1536) | 267 564 Б | 111 970 Б (q65) | 58.2% | 39.93 dB |
| `card-back-display-v2` (768×1152) | 314 536 Б | 162 КБ (q70) | ~48% | ~36.5 dB |
| `ps5-slim` (1448×1086) | 119 154 Б | 39 285 Б (q65) | 67.0% | 43.88 dB |
| `card-back-texture-448` (448×706) | 117 088 Б | 94 КБ (q70) | ~20% | ~35.6 dB |

- `index.html`: preload hero переведён на `/art/character-display-v2.avif` с `type="image/avif"`.
- `src/art/ArtApp.tsx`, `src/art/PlayStation.tsx`: `<picture><source type="image/avif">` +
  WebP `<img>`.
- `src/art/art.css`, `src/art/playstation.css`: `background-image: url(webp)` +
  `image-set(url(avif) type('image/avif'), url(webp) type('image/webp'))`.
- `src/art/atmosphere.js`, `src/art/fullScene.ts`: загрузка AVIF с fallback на WebP при ошибке.
- В браузере проверено: запрашиваются именно AVIF-файлы, `currentSrc`/`image-set` выбирают AVIF,
  дублей preload нет; скриншоты desktop/mobile и reduced-motion визуально совпадают.

### Discord-анимации: WebM вместо тяжёлых анимированных WebP

| Ассет | Было (WebP) | Стало (VP9 WebM) | Экономия |
|---|---:|---:|---:|
| `banner-motion` | 435 970 Б (125 кадров) | 63 162 Б | 85.5% |
| `avatar-decoration` | 626 358 Б (60 кадров) | 185 170 Б | 70.4% |

Итого анимации Discord: ~1.03 МБ → ~248 КБ (−76%). Первый кадр/постер — прежние статичные WebP.

- `src/art/DiscordCard.tsx`: при поддержке `video/webm; codecs="vp9"` и включённой анимации
  баннер и украшение аватара рендерятся как `<video autoPlay muted loop playsInline
  poster=... preload="metadata">`; при ошибке видео — fallback на прежние анимированные WebP
  (`banner-motion.webp`, `avatar-decoration.webp`), а без WebM/при reduced-motion — на статичные
  WebP. Видео грузятся только когда карточка в кадре (`IntersectionObserver`).
- `src/art/discord-card.css`: размеры/обрезка правил распространены и на `<video>` в баннере.
- Проверено в Chromium: оба видео играют (`readyState=4`, `currentTime` растёт), при
  `prefers-reduced-motion` видео не монтируются.

## Исследования без исправления

### 1. Первый свайп на мобильном «не скроллит»

Воспроизведено в Chromium-эмуляции 390×844 (touch, DPR 3, CDP touch-события):

| Свайп пальцем | Максимум `scrollY` | Итог |
|---:|---:|---|
| 50 px | 35 px (`phase 0.034`) | вернулось на 0 |
| 85 px | 70 px (`phase 0.065`) | вернулось на 0 |
| 110 px | 95 px (`phase 0.088`) | перешло на главу 1 (`scrollY 1013`) |
| 160 px | 145 px | перешло на главу 1 |

Причины:

1. **Порог snap-возврата.** `ScrollTrigger.snap` (`delay:.16`, `inertia:false`,
   `duration:.18–.4`) вызывает `snapPhase(phase, direction)`: если `|phase - ближайшая глава| < 0.08`,
   возвращается ближайшая (то есть 0 на старте). При `CHAPTER_SPAN = 1.2` и высоте 844 px порог
   составляет `0.08 × 1.2 × 844 ≈ 81 px` прокрутки документа; с учётом touch-slop это примерно
   100–110 px движения пальца. Короткий первый свайп честно прокручивает страницу на 35–70 px,
   а затем анимация возвращает её наверх — это выглядит как «свайп не сработал». Второй,
   более длинный свайп пересекает порог и переключает главу.
2. **Окно разблокировки после интро.** Пока идёт интро и ещё 650 мс после старта его исчезновения
   (`setTimeout(close, 650)`), на `body` висит `intro-pending` с `overflow:hidden`, а у
   `.site-intro` — `touch-action:none`; измеренный интервал от `intro-exit` до удаления оверлея
   ~0.65–0.8 с. Свайп, начатый в это окно, на iOS Safari может быть проигнорирован (в Chromium
   root scroller при этом всё равно прокручивался). Это дополнительный фактор, а не основной:
   snap-возврат воспроизводится и после полной разблокировки.

Не исправлялось по просьбе. Возможные направления, если решим чинить: уменьшить мёртвую зону
snap (например, `0.02–0.04` вместо `0.08`) и/или убирать `intro-pending`/давать pointer-events
сразу при начале fade.

### 2. Подлагивание на сцене пяти карт

Профилирование: mobile 390×844, DPR 3, CPU throttle 4×, сеть ~200 КБ/с + 120 мс, Chromium с
реальным GPU (ANGLE D3D11). Сцена `#games`, свайп из home с появлением пяти карт.

Что показало профилирование:

- За ~1.6 с свайпа и доводки: `TaskDuration` 2.41 с, `ScriptDuration` 0.67 с,
  **`RecalcStyleDuration` 0.247 с при `RecalcStyleCount = 56`** (≈ одна принудительная
  переверстка стилей на каждый из 55 кадров), `LayoutCount = 4`.
- В V8-профиле топ self-time: **`getBoundingClientRect` — 277 мс** (главный горячий вызов),
  `render()` — 74 мс, `rope()` — 42 мс, `silkHighlight` — ~42 мс, отрисовка `silk` — ~20 мс,
  `stroke`/`lineTo`/`Path2D` — ~44 мс, фоновая атмосфера (`drawCard`/`drawImage`) — ~30 мс.
- `data-frame-ms` у `render()`: медиана 10.5 мс, максимум 26.1 мс (при 4× CPU), то есть только
  JS+canvas внутри рендера съедают заметную часть кадра.
- В trace за 3.5 с: 37 кадров >25 мс, 5 кадров >50 мс; самый длинный кадр — **96.5 мс** в момент
  первого подключения artwork колоды: `UpdateLayoutTree` 33.9 мс, `Layout` 2.9 мс, плюс
  фоновая декодировка изображений (~34 мс) и перестройка слоёв.

Причины по пунктам:

1. **Layout thrashing в `silk.js`.** Каждый кадр `silk.draw()` вызывает `edges()` для всех пяти
   `.game-card` (по 4 `getBoundingClientRect` на карточку через `center()`), плюс для
   `.traveller-front/back` и `.character` — до 24–25 синхронных чтений геометрии за кадр.
   Непосредственно перед этим `motion.js` уже записал новые `transform`/`opacity` карточек,
   поэтому чтения вызывают принудительный пересчёт стилей (`UpdateLayoutTree`) на каждом кадре.
2. **Разовый всплеск при появлении artwork.** При `g ≥ 0.12` (`prepareDeckArtwork`) происходит
   React-обновление `deckArtwork`: монтируются 5 обложек + обложка карты-путешественника,
   меняется класс `.deck-artwork` (фон карточек переключается с `card-back-texture-448` на
   `card-back-display-v2`) — это одновременно добавляет DOM-узлы, запускает декодирование
   картинок, пересчёт стилей и новые слои ровно в момент, когда карты начинают «веером»
   выезжать в кадр.
3. **Стоимость композитинга и canvas на кадр.** На каждый кадр анимации работают:
   `motion.js` (обновление ~30 инлайн-стилей пяти карточек/лент), `silk.js` (несколько
   безье-верёвок, `Path2D`, несколько проходов `stroke` с тенями на двух полноэкранных canvas:
   `.silk` и `.silk-lead`, DPR до 1.25), `atmosphere.js` (9 фоновых карт, включая 4 размытых
   спрайта, на отдельном полноэкранном canvas, 10 fps) и лёгкий WebGL-дым. Сами пять
   `.game-card` — это DOM-слои с `will-change: transform`, `preserve-3d`, `overflow:hidden`,
   `border-radius`, `box-shadow`, SVG-лентой и `mask-image` на обложках; в trace это даёт
   ~178 мс `Layerize`, ~313 мс `Commit` и ~96 мс `Paint` на 216 кадров (при 4× CPU). На
   телефоне к этому добавляется растрирование этих слоёв в 3× DPR.
   Включённый на мобильном по умолчанию режим — `motion` (полные WebGL-карты не используются),
   так что это не «полные эффекты».

Не исправлялось по просьбе. Направления для следующего шага: не читать `getBoundingClientRect`
каждый кадр (считать позиции якорей из той же математики `motionFacts`/кэшировать на resize и
phase), готовить `deckArtwork` заранее (до начала скролла, с `decode()`), сократить число
проходов canvas/слоёв на пяти картах.

## Проверки

- `npm run lint` — 0 ошибок (только прежние предупреждения в `stream-tools`).
- `npm test` — 96/96.
- `npm run build` — успешно; сборка с `VITE_BASE=/ankuzo/` проверяется отдельно.
- Скриншоты и замеры: desktop 1440×900 / 1536×733, mobile 390×844 (включая переход
  games→stats), `prefers-reduced-motion`, 800×720 (регрессия узких экранов).
- Ошибок страницы нет; единственный 404 в локальном preview — `/monitor/tracker.js` (его нет
  локально, на production он есть).

## Production

- Коммит `f65b52f` («Fix short-viewport Discord and mobile FACEIT card, add AVIF and WebM
  assets») запушен в `origin/main`; `/opt/ankuzo` синхронизирован на этот коммит.
- Образ `ankuzo:latest` пересобран: `sha256:683999a3a8b86d0fa3028df178c197ae522be830893a5ec12af09a5e8a5c7b55`;
  контейнер `ankuzo` пересоздан в compose-проекте `deploy`, статус `running healthy`.
- `HostConfig` сохранён (отличается только порядком bind-монтирований); те же
  `/opt/ankuzo-data/*.json`, сеть `edge`.
- Проверено с edge-IP контейнера:
  - `/` — 200, gzip 2563 Б, в HTML AVIF-preload hero и новый `main`;
  - `ArtApp-c3o2bvlF.css` — 200, gzip 18 932 Б (88 676 Б decoded), есть AVIF `image-set` и
    компактные Discord-правила, у `.traveller-front` нет `backface-visibility`;
  - все новые AVIF (4 файла) и WebM (2 файла) — 200 с `image/avif` / `video/webm`;
  - `/data/steam.json` — 200 gzip.
- Проверено в production Chromium: desktop 1536×733 (карточка Discord целиком, все три WebM
  играют, внутреннего скролла нет), mobile 390×844 (hero загружается AVIF; после перехода
  games→stats карточка FACEIT видна, `backfaceVisibility` = `visible`, фон — AVIF `image-set`).
- В WebKit-сборке Playwright без поддержки AVIF `<picture>` корректно выбрал
  `character-display-v2.webp` (fallback работает).
- Откат: образ `ankuzo:before-perf2-20261223`; бэкапы `/opt/ankuzo-backups/perf2-20261223/`
  (`ankuzo-inspect-before.json`, `build.log`). Предыдущий пакет: `ankuzo:before-perf-20261223`,
  `/opt/ankuzo-backups/perf-20261223{,b}`.
