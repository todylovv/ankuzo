# Аудит 24.12.2026 — исправления и проверка

Документ фиксирует исправления по итогам аудита сайта, данных, деплоя, UI и CI.

## Данные и синхронизация

- `deploy/update-data.sh` публикует только валидный JSON со статусом `available`. Снимок `unavailable`, записанный при сбое провайдера, больше не заменяет последние удачные данные.
- Добавлены `deploy/sync-public-data.sh`, `deploy/ankuzo-data-sync.service` и `deploy/ankuzo-data-sync.timer`: таймер раз в 10 минут забирает `origin/main` (зафиксированный SHA коммита), проверяет JSON и `status === "available"` для `steam`, `faceit`, `discord`, `psn` и записывает их в `/opt/ankuzo-data` через `cat >`, сохраняя inode bind-монтирований. Бэкап юнитов до установки: `/opt/ankuzo-backups/perf5-20261224/systemd-before/`.
- Старый `ankuzo-update.timer` остаётся неактивным; рабочий таймер — `ankuzo-data-sync.timer` (`enabled`, `active`). Секреты провайдеров для синхронизации не нужны.
- В `deploy/update-data.sh` и `.github/workflows/update-data.yml` сохранён фильтр `available`; workflow ставит `psn-api` с `--ignore-scripts` и закреплён на SHA Actions.

## Деплой и безопасность

- `deploy/ankuzo.yml`: `read_only: true`, tmpfs для `/var/cache/nginx`, `/var/run`, `/tmp`, `cap_drop: [ALL]` с `CHOWN/SETUID/SETGID`, `no-new-privileges:true`. Флаги проверены запуском контейнера и `docker inspect` на сервере.
- `deploy/nginx.conf`: `connect-src` дополнен `https://ankuzo.online` (нужно трекеру на GitHub Pages); `Cache-Control: no-cache` для HTML/ошибок; прежние политики для `/assets/` (immutable), `/data/` (60 с), `/art/` (сутки); `error_page 404 /404.html` с внутренним `location = /404.html`; отдельные маршруты `/playstation` и `/playstation/`; `absolute_redirect off`, чтобы редирект за Caddy не указывал на внутренний `:3000`.
- `public/404.html` перенаправляет на `index.html?playstation=1` только точные пути `/playstation` и `/ankuzo/playstation` (с сохранением query и hash), остальные неизвестные адреса остаются страницей 404.
- `.dockerignore` исключает серверные остатки (`public/server-backup`, `public/art/prata-regular.ttf`), старые `public/images`, `public/models`, `public/fonts`; Vite дополнительно удаляет их и мастера из `dist`. Серверные untracked-файлы при этом не удалялись.

## UI и производительность

- PlayStation: сцена больше не перекрывается фиксированным футером. `.ps-featured` привязана к низу над футером, карточки и отступы сжаты, на мобильных скрыт `.ps-snapshot` в сцене, на низких экранах скрыт заголовок блока, сохранены тач-таргеты 44 px. Проверены размеры 1440×900, 1536×733, 1366×768, 1024×768, 768×1024, 390×844, 390×667, 430×932.
- Skip-link «К игровому архиву» больше не отправляет `ankuzo:static-request` и не отключает анимации/не пишет `off` в `localStorage`: он переводит на `#games` и после снятия `inert` фокусирует `#view-games`. Ручной выбор качества при этом не меняется.
- `ArchiveCatalog` и `PlayStationCatalog` загружаются лениво (`React.lazy` + `Suspense`): `PlayStationCatalog` вынесен в отдельный чанк ~3,45 КБ (1,5 КБ gzip), архивный — ~5 КБ; в диалогах проверена загрузка чанков и отсутствие ошибок.
- SEO: в `index.html` добавлены canonical, Open Graph/Twitter, theme-color; добавлены `public/robots.txt`, `public/sitemap.xml`, `public/404.html`.
- Legacy: удалены старые `src/App.tsx`, `src/pages`, `src/components/*` (кроме `liquid-glass` для прототипа), `src/three`, `src/styles`, `src/hooks`, `src/lib`, `src/assets`, мёртвые `src/data/about.ts` и демонстрационные массивы `games.ts`; удалены зависимости `@react-three/drei`, `@react-three/fiber`, `sass`; `vite` обновлён до `^8.4.6` (lock обновлён), `npm audit` — 0 уязвимостей.
- Прототипы остаются в репозитории, но production/Pages собирают только `main`; для прототипов есть `npm run build:prototypes` (`vite build --mode prototypes`). После обычной сборки `dist/prototypes` отсутствует.

## CI

- `.github/workflows/checks.yml`: Actions закреплены на коммит-SHA; добавлены `npm audit --audit-level=high`, проверка `sh -n` обоих data-скриптов, валидация `deploy/ankuzo.yml`, сборка updater-образа и проверка состава `dist` (нет `prototypes`, `server-backup`, `images`, `models`, `fonts`, `prata-regular.ttf`; есть `monitor/tracker.js`, `404.html`, `robots.txt`, `sitemap.xml`).
- `.github/workflows/pages.yml` и `update-data.yml` также переведены на закреплённые SHA.

## Локальные проверки

- `npm run lint` — 0 ошибок (предупреждения остаются в `stream-tools`).
- `npm run test:all` — `test` 98/98, `test:obs` 66/66, `test:music` 33/33.
- `npm audit --audit-level=high` — 0 уязвимостей.
- `npm run build` — успешно, `tsc -b` без ошибок; `dist` содержит `monitor/tracker.js`, `404.html`, `robots.txt`, `sitemap.xml` и не содержит прототипов/серверных остатков; `VITE_BASE=/ankuzo/ npm run build` также успешен, пути `main` и трекера получают префикс `/ankuzo/`, ленивый чанк `PlayStationCatalog` собирается отдельно.
- `npm run build:prototypes` — успешно собирает `prototypes/thread` и `prototypes/liquid-glass-music`; последующая обычная сборка очищает `dist/prototypes`.
- Браузерная проверка (Chrome/Playwright, локальный preview):
  - PlayStation: на всех перечисленных размерах `featured bottom < footer top` (запас 16–22 px), верх блока ниже трофеев/снимка, ошибок страницы/консоли нет; на 390×667 заголовок скрыт, обе карточки и кнопки видимы.
  - Skip-link на 1440×900 (`quality=full`) и 390×844 (`quality=motion`): после клика `hash=#games`, фокус на `view-games`, `localStorage` не изменён, качество не изменилось.
  - «Весь архив» открывает ленивый `ArchiveCatalog` (235 карточек), прямой `/?playstation=1` открывает ленивый `PlayStationCatalog` (25 карточек).

## Production и GitHub Pages

- Код задеплоен из коммита `2e35667` (`Refine deploy redirect, lazy-load catalogs and tighten checks`) поверх `65c5773`.
- Образ: `sha256:a6b89c081102b135d529dc56b668b42a0cf7be01d74837acdc367638ee56d55a`; контейнер `ankuzo` — `running healthy`, `readonly=true`, `capdrop=[ALL]`, `capadd=[CAP_CHOWN CAP_SETGID CAP_SETUID]`, `security_opt=[no-new-privileges:true]`.
- Бэкап перед деплоем: `/opt/ankuzo-backups/perf6-20261224/` (`ankuzo-inspect-before.json`, `build.log`, `data-before/`); rollback-тег `ankuzo:before-perf6-20261224`. Более ранние теги `ankuzo:before-perf5-20261224` и бэкапы `perf5-20261224` не перезаписаны.
- Проверка production по HTTPS:
  - `/` — 200, `Cache-Control: no-cache`, HSTS, CSP с `connect-src https://ankuzo.online`, canonical/OG в HTML, трекер подключён.
  - `/playstation` — 200; `/playstation/` — 301 с относительным `Location: /playstation` (без внутреннего `:3000`).
  - `/unknown-audit-prod` — 404 с страницей «Страница не найдена»; `/server-backup/about.txt`, `/prototypes/thread/index.html`, `/images/22.png`, `/fonts/helvetiker_bold.typeface.json`, `/art/prata-regular.ttf` — 404.
  - `/monitor/tracker.js` — 200 (2710 байт, `application/javascript`), `/robots.txt` и `/sitemap.xml` — 200.
  - `/data/steam.json`, `faceit.json`, `psn.json` — `status=available`, `updatedAt` 2026-12-24T07:41:30Z/34Z/36Z; `discord.json` — `available` (2026-12-22T13:45:16Z). Данные совпадают с `public/data` из `origin/main`.
  - В контейнере есть `monitor/tracker.js`, `robots.txt`, `sitemap.xml`, `404.html`; отсутствуют `server-backup`, `prototypes`, `images`, `models`, `fonts`, `art/prata-regular.ttf`. Серверные untracked `public/server-backup/` и `public/art/prata-regular.ttf` сохранены.
  - `ankuzo-data-sync.timer` — `active`, `enabled`; ручной запуск `ankuzo-data-sync.service` прошёл без ошибок и без лишних перезаписей (inode/таймстампы данных сохранены).
- Браузерная проверка production (Chrome/Playwright): главная на 1440×900 в режиме `full`, skip-link переводит на `#games` с фокусом `view-games` без изменения `localStorage`/качества; `/playstation` открывает ленивый каталог (25 карточек); на 390×844 сцена PlayStation `featured bottom=760`, футер `top=776`, ошибок консоли нет.
- GitHub Actions на `2e35667`: `Project checks` и `Deploy GitHub Pages` — `success`; в `checks.yml` прошли `npm audit`, проверка состава `dist`, `sh -n`, compose-валидация и сборка обоих образов.
- Проверка GitHub Pages (`https://todylovv.github.io/ankuzo/`): главная 200 с `/ankuzo/assets/main-CEiA0Apv.js`, `/ankuzo/monitor/tracker.js` — 200, favicon/предзагрузки идут с префиксом `/ankuzo/`; skip-link работает, ошибок консоли нет. `/ankuzo/playstation` отдаёт 404.html, который сразу переводит на `/ankuzo/index.html?playstation=1` и открывает каталог PlayStation (25 карточек); неизвестный путь и `/ankuzo/foo/playstation` остаются 404 без редиректа. Начальный статус 404 у `/ankuzo/playstation` — штатное поведение GitHub Pages для SPA-маршрута через `404.html`.
