# Оптимизация главной страницы — 23 декабря 2026

Аудит и внедрение оптимизаций публичной главной `https://ankuzo.online/` без изменения
визуального стиля, анимаций, шрифтовой иерархии и качества изображений.

## Что изменено

### Загрузка и критический путь

- `src/main.tsx`: bootstrap отделён от React-приложения. Сначала запускается inline-интро
  (`startIntro`), затем после первого кадра динамически подгружаются `ArtApp`, React и
  `react-dom/client`. Интро успевает отрисоваться до тяжёлого монтирования сцены.
- `src/data/liveSnapshots.ts`: React-независимый загрузчик снимков с кэшем промисов;
  `preloadSnapshots()` стартует запросы данных сразу при загрузке bootstrap-модуля, не
  дожидаясь монтирования React. `useLiveData` использует тот же кэш.
- `src/art/intro.js`: инициализация WebGL-дыма отложена на следующий кадр после первого
  paint (в статическом режиме остаётся синхронной); визуал интро не менялся.
- `index.html`: preload двух весов Bodoni для интро; `art.css`: `scrollbar-gutter: stable`
  для устранения сдвига при снятии `intro-pending`.
- `vite.config.ts`: плагин `pruneUnusedPublicAssets` исключает из `dist` неиспользуемые
  мастер-файлы и старые версии ассетов (8.5+ МБ), не удаляя их из репозитория.

### Изображения и внешние запросы

- `public/art/games/*.webp`: локальные оптимизированные обложки (460×215, WebP q86) для
  игр текущей колоды; `useLiveData` использует их по `appId` с fallback на Steam CDN.
- `public/art/faceit/avatar.webp`: локальный аватар 160×160 (5.4 КБ вместо удалённого
  1269×1269 JPEG 187 КБ); fallback на исходный URL при смене аватара.
- `src/art/ArtApp.tsx`: убран ранний `warmDeckArtwork` после интро — обложки колоды
  грузятся по событию `ankuzo:deck-artwork` при подходе к сцене архива; внешние картинки
  больше не скачиваются на первом экране.
- `src/art/PlayStation.tsx`: `ps5-slim.webp` и обложки PSN-сцены монтируются только при
  подходе к сцене (`data-chapter` `stats`/`playstation`); статическая карта сделана
  CSS-фоном, который не грузится в motion-режиме.
- `public/art/card-back-texture-448.webp`: облегчённая (117 КБ) предкропленная текстура
  для canvas-фона и WebGL-сцены; полный `card-back-display-v2.webp` (315 КБ) остаётся
  для чётких карт и подключается через класс `deck-artwork` при подходе к архиву.
- `src/art/DiscordCard.tsx`: шрифт `medieval-latin` применяется только после появления
  Discord-карточки в кадре.

### Шрифты

- Субсеттинг без потери используемых глифов:
  - `bodoni-0.woff2` / `bodoni-1.woff2`: 44.9/44.8 КБ → 13.4/13.4 КБ (−70%);
  - `prata-regular.woff2`: 38.1 КБ → 21.5 КБ (−43%);
  - `onest-latin.woff2`: 33.8 КБ → 28.9 КБ (−14%);
  - `onest-cyrillic.woff2` и `medieval-latin.woff2` не изменялись.
- Сохранены все layout-фичи, `name`-таблицы и `font-display: swap`; набор символов
  включает ASCII, Latin-1, базовую кириллицу, пунктуацию и используемые символы.

### Сервер

- `deploy/nginx.conf`: `gzip_comp_level 6`, `gzip_min_length 1024`, `gzip_vary on`,
  `gzip_proxied any`. CSS `ArtApp` теперь отдаётся 18.5 КБ gzip вместо 24.8 КБ (−26%).
- Контейнер `ankuzo` пересобран из текущего `main` (актуальная сборка Vite 8 с разделением
  bootstrap/ArtApp/React вместо старого монолитного `main`).

## Проверка

- `npm run lint`, `npm test` (96/96), `npm run build` — успешно; сборка с
  `VITE_BASE=/ankuzo/` проверена для GitHub Pages (все public-URL получают префикс).
- Локально (preview + Playwright, 1440×900, 390×844, reduced-motion): визуал home / games /
  stats / playstation / about / archive совпадает; ошибок страницы нет; в reduced-motion
  и `off` работают статические карты, локальные обложки и PS5-сцена.
- Первый экран (fresh context, production):

| Метрика | До | После |
|---|---:|---:|
| Desktop FCP | 1.57–2.96 с | 1.24–1.42 с |
| Desktop LCP | 2.09–3.44 с | 1.24–1.42 с |
| Desktop CLS | 0.059 | 0.006 |
| Mobile Slow 4G FCP | 3.18 с | 1.62–2.01 с |
| Mobile Slow 4G CLS | 0.012 | 0 |
| Mobile wire (self + external) | ~1.63 МБ | ~0.73–0.80 МБ |
| Внешние картинки на старте | 421–496 КБ (6–8 запросов) | 0 |

- На desktop full-режим по-прежнему лениво подгружает `three.module` (~141 КБ gzip) после
  интро; на mobile автоматически выбирается `motion` без него.

## Production (48.102.1.87)

- Итоговый коммит кода: `458bcf4` (до него `9608e66`), запушен в `main`.
- `/opt/ankuzo` синхронизирован с `origin/main`; образ `ankuzo:latest` пересобран
  (`sha256:0d6b1c53…`), контейнер `ankuzo` пересоздан из compose-конфигурации и healthy.
- Проверено по edge-IP контейнера: `/` — 200 gzip (2561 Б), новый `main-BomgZYpJ.js`;
  `ArtApp` CSS — 200 gzip 18 478 Б; `/art/faceit/avatar.webp`, `/art/games/*.webp`,
  `/art/card-back-texture-448.webp` — 200; `art/card-back.png` — 404 (исключён из сборки);
  `/data/steam.json` — 200 gzip.
- Сохранены bind-монтирования `/opt/ankuzo-data/*.json`, сеть `edge`, лимиты памяти/pids,
  лог-ротация и healthcheck; изменился только порядок bind-монтирований при пересоздании.
- Откат: образ `ankuzo:before-perf-20261223` (исходный), бэкапы inspect/build —
  `/opt/ankuzo-backups/perf-20261223/` и `/opt/ankuzo-backups/perf-20261223b/`.
