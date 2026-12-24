# Аудит 24.12.2026 — исправления и проверка

Документ фиксирует исправления по итогам аудита сайта, данных, деплоя, UI и CI.

Независимое ревью изменений (субагент) не нашло блокирующих дефектов в deploy/sync/lazy-split и выявило 4 замечания: перекрытия на коротких viewport'ах PlayStation, отсутствующие ассеты `thread`-прототипа, отсутствие Pages-сборки в `checks.yml` и CSP-ошибку inline-скрипта 404. Все четыре исправлены и покрыты проверками ниже.

## Данные и синхронизация

- `deploy/update-data.sh` публикует только валидный JSON со статусом `available`. Снимок `unavailable`, записанный при сбое провайдера, больше не заменяет последние удачные данные.
- Добавлены `deploy/sync-public-data.sh`, `deploy/ankuzo-data-sync.service` и `deploy/ankuzo-data-sync.timer`: таймер раз в 10 минут забирает `origin/main` (зафиксированный SHA коммита), проверяет JSON и `status === "available"` для `steam`, `faceit`, `discord`, `psn` и записывает их в `/opt/ankuzo-data` через `cat >`, сохраняя inode bind-монтирований. Бэкап юнитов до установки: `/opt/ankuzo-backups/perf5-20261224/systemd-before/`.
- Старый `ankuzo-update.timer` остаётся неактивным; рабочий таймер — `ankuzo-data-sync.timer` (`enabled`, `active`). Секреты провайдеров для синхронизации не нужны.
- В `deploy/update-data.sh` и `.github/workflows/update-data.yml` сохранён фильтр `available`; workflow ставит `psn-api` с `--ignore-scripts` и закреплён на SHA Actions.

## Деплой и безопасность

- `deploy/ankuzo.yml`: `read_only: true`, tmpfs для `/var/cache/nginx`, `/var/run`, `/tmp`, `cap_drop: [ALL]` с `CHOWN/SETUID/SETGID`, `no-new-privileges:true`. Флаги проверены запуском контейнера и `docker inspect` на сервере.
- `deploy/nginx.conf`: `connect-src` дополнен `https://ankuzo.online` (нужно трекеру на GitHub Pages); `Cache-Control: no-cache` для HTML/ошибок; прежние политики для `/assets/` (immutable), `/data/` (60 с), `/art/` (7 суток + `stale-while-revalidate=86400`); `error_page 404 /404.html` с внутренним `location = /404.html`; отдельные маршруты `/playstation` и `/playstation/`; `absolute_redirect off`, чтобы редирект за Caddy не указывал на внутренний `:3000`.
- Трекер: `public/monitor/tracker.js` отдаётся production и GitHub Pages; API `/monitor/api/events` принимает origin `https://todylovv.github.io` (серверный hotfix в `/opt/ankuzo-monitor/current/server/app.mjs`, бэкап `/opt/ankuzo-backups/monitor-pages-cors-20261224/`, rollback-тег `ankuzo-monitor:before-pages-cors-20261224`, новый образ API `sha256:d1a7b63b06656629ffefd75aecccdcf5047ad843d04ca597cbd6285bc08df51c`). Production и Pages отправляют `pageview` с ответом `202`.
- `public/404.html` перенаправляет на `index.html?playstation=1` только точные пути `/playstation` и `/ankuzo/playstation` на GitHub Pages (с сохранением query и hash), остальные неизвестные адреса остаются страницей 404. Инлайн-скрипт 404 разрешён отдельным CSP-хэшем в `location = /404.html`; совпадение хэша и маршрутизация проверяются `scripts/404-route.test.js`.
- `.dockerignore` исключает серверные остатки (`public/server-backup`, `public/art/prata-regular.ttf`), старые `public/images`, `public/models`, `public/fonts`; Vite дополнительно удаляет их и мастера из `dist`. Серверные untracked-файлы при этом не удалялись.

## UI и производительность

- PlayStation: сцена больше не перекрывается фиксированным футером. `.ps-featured` привязана к низу над футером, карточки и отступы сжаты, на мобильных скрыт `.ps-snapshot` в сцене, на низких экранах скрыт заголовок блока, сохранены тач-таргеты 44 px. Для коротких экранов добавлены отдельные раскладки: компактная (561–725 px по высоте), двухколоночная с прокруткой правого блока (высота ≤575 px) и компактная мобильная; декоративная карта в тесных режимах скрывается. Проверены 1920×1080, 1440×900/890/880/850/821/820/500/400, 1366×733/725/721/720/660/600/561/560, 1024×600, 844×390, 800×540, 768×600/561/560, 667×375, 568×320, 480×320, 390×844/600/575/570/530/500/480, 430×932, 360×640: перекрытий трофеев/карточек/футера нет, ошибок страницы нет.
- Skip-link «К игровому архиву» больше не отправляет `ankuzo:static-request` и не отключает анимации/не пишет `off` в `localStorage`: он переводит на `#games` и после снятия `inert` фокусирует `#view-games`. Ручной выбор качества при этом не меняется.
- `ArchiveCatalog` и `PlayStationCatalog` загружаются лениво (`React.lazy` + `Suspense`): `PlayStationCatalog` вынесен в отдельный чанк ~3,45 КБ (1,5 КБ gzip), архивный — ~5 КБ; в диалогах проверена загрузка чанков и отсутствие ошибок.
- Загрузка данных разнесена по фазам: сначала `steam.json` и `yandex-music.json`, затем `faceit.json`, `discord.json`, `psn.json` через `requestIdleCallback` (таймаут 1,2 с) с обновлением состояния; предзагрузка всех пяти JSON из `main.tsx` удалена.
- Автоматический prewarm обложек после интро удалён: колода грузит `card-back-display-v2` только по намерению пользователя (`wheel`/`touchstart`/`keydown`) или при приближении к архиву; на главной без скролла запросов `card-back-display-v2` нет.
- Удалён неиспользуемый в основном сайте `art/onest-latin-ext.woff2` (остаётся в сборке прототипов как hashed-ассет); `scripts/check-dist-assets.mjs` проверяет обязательные/запрещённые пути, отсутствие `.gz`-сайдкаров для runtime `/data`, и что каждый файл `dist/art` упомянут в HTML/CSS/JS. Константы нити сверяются с CSS тестом `scripts/layout-constants.test.js`; `output/` добавлен в `.gitignore`.
- Дополнительная оптимизация доставки: Vite-плагин пишет `.gz` (level 9) для HTML/CSS/JS/JSON/SVG/XML/TXT/manifest (кроме runtime `/data/*`), nginx включил `gzip_static on`; HTML-заголовки получили `preconnect` к Steam CDN/FACEIT CDN и `dns-prefetch` к аватарам Steam/Discord; добавлен `site.webmanifest` (относительные `start_url`/`scope`, иконки), `lastmod` в sitemap, `loading="lazy" decoding="async"` для FACEIT-аватара и Discord-медиа; из `steam.json` убран неиспользуемый `iconUrl` (82 195 → 46 142 байт raw, gzip 14 854 → ~6 900 байт).
- SEO: в `index.html` добавлены canonical, Open Graph/Twitter, theme-color; добавлены `public/robots.txt`, `public/sitemap.xml`, `public/404.html`, ссылка `skip` не теряет видимость при клике в WebKit (`:focus,:hover,:active`).
- Legacy: удалены старые `src/App.tsx`, `src/pages`, `src/components/*` (кроме `liquid-glass` для прототипа), `src/three`, `src/styles`, `src/hooks`, `src/lib`, `src/assets`, мёртвые `src/data/about.ts` и демонстрационные массивы `games.ts`; удалены зависимости `@react-three/drei`, `@react-three/fiber`, `sass`; `vite` обновлён до `^8.4.6` (lock обновлён), `npm audit` — 0 уязвимостей.
- Прототипы остаются в репозитории, но production/Pages собирают только `main`; для прототипов есть `npm run build:prototypes` (`vite build --mode prototypes`). После обычной сборки `dist/prototypes` отсутствует, а в режиме прототипов сохраняются нужные `thread` файлы `art/card-back.png` и `art/cs2.jpg`.

## CI

- `.github/workflows/checks.yml`: Actions закреплены на коммит-SHA и обновлены до Node 24-версий: `actions/checkout` v7.0.1 (`3d3c42e5…`), `actions/setup-node` v7.2.0 (`8fccf151…`), `actions/upload-pages-artifact` v5.0.1 (`184611a9…`), `actions/deploy-pages` v5.0.1 (`368f8252…`). `npm run lint` запускается как `oxlint --deny-warnings` (0 предупреждений); добавлены `npm audit --audit-level=high`, проверка `sh -n` обоих data-скриптов, валидация `deploy/ankuzo.yml`, сборка updater-образа, `scripts/check-dist-assets.mjs` для production и Pages, отдельная сборка Pages с `VITE_BASE=/ankuzo/` и проверка `/ankuzo/`-префиксов.
- `.github/workflows/pages.yml` и `update-data.yml` также переведены на закреплённые SHA.

## Локальные проверки

- `npm run lint` — 0 ошибок и 0 предупреждений (`oxlint --deny-warnings`; предупреждения в `stream-tools` устранены или явно помечены для намеренных control-regex).
- `npm test` — 102/102, включая `scripts/404-route.test.js`, `scripts/layout-constants.test.js` и `scripts/site-meta.test.js` (манифест, preconnect/dns-prefetch, sitemap lastmod, `gzip_static`); `npm run test:all` — все тесты сайта, OBS (66/66) и музыки (33/33) проходят.
- `npm audit --audit-level=high` — 0 уязвимостей.
- `npm run build` — успешно, `tsc -b` без ошибок; `dist` содержит `monitor/tracker.js`, `404.html`, `robots.txt`, `sitemap.xml` и не содержит прототипов/серверных остатков; `VITE_BASE=/ankuzo/ npm run build` также успешен, пути `main` и трекера получают префикс `/ankuzo/`, ленивый чанк `PlayStationCatalog` собирается отдельно.
- `npm run build:prototypes` — успешно собирает `prototypes/thread` (с `art/card-back.png` и `art/cs2.jpg`) и `prototypes/liquid-glass-music`; последующая обычная сборка очищает `dist/prototypes`.
- Браузерная проверка (Chrome/Playwright, локальный preview):
  - PlayStation: на всех перечисленных размерах `featured bottom < footer top` (запас 16–22 px), верх блока ниже трофеев/снимка, ошибок страницы/консоли нет; на 390×667 заголовок скрыт, обе карточки и кнопки видимы.
  - Skip-link на 1440×900 (`quality=full`) и 390×844 (`quality=motion`): после клика `hash=#games`, фокус на `view-games`, `localStorage` не изменён, качество не изменилось.
  - «Весь архив» открывает ленивый `ArchiveCatalog` (235 карточек), прямой `/?playstation=1` открывает ленивый `PlayStationCatalog` (25 карточек).

## Production и GitHub Pages

- Финальный код задеплоен из коммита `e71d1f7` (`Avoid gzip sidecars shadowing runtime data snapshots`) поверх `90dcfdb`, `6c97432`, `57e6971` и предыдущих коммитов.
- Образ: `sha256:011070e0ff9d8d79f7968f6c812d202bcc5c2af69e714e3ba4bc9d1ad540b992` (сборка 2026-12-24T12:05:14+01:00); контейнер `ankuzo` — `running healthy`, `readonly=true`, `capdrop=[ALL]`, `capadd=[CAP_CHOWN CAP_SETGID CAP_SETUID]`, `security_opt=[no-new-privileges:true]`.
- Бэкап перед финальным деплоем: `/opt/ankuzo-backups/perf13-20261224/` (`ankuzo-inspect-before.json`, `build.log`, `data-before/`); rollback-тег `ankuzo:before-perf13-20261224`. Бэкапы и теги предыдущих шагов (`perf5`–`perf12`) сохранены.
- Проверка production по HTTPS:
  - `/` — 200, `Cache-Control: no-cache`, HSTS, CSP с `connect-src https://ankuzo.online`, canonical/OG в HTML, трекер подключён.
  - `/art/character-display-v2.avif` — `Cache-Control: public, max-age=604800, stale-while-revalidate=86400`; `/art/onest-latin-ext.woff2`, `/server-backup/about.txt`, `/prototypes/thread/index.html`, `/images/22.png`, `/fonts/helvetiker_bold.typeface.json`, `/art/prata-regular.ttf` — 404.
  - `/playstation` — 200; `/playstation/` — 301 с относительным `Location: /playstation` (без внутреннего `:3000`).
  - `/unknown-audit-prod` — 404 с страницей «Страница не найдена» и ссылкой на главную; inline-скрипт 404 разрешён CSP-хэшем, CSP-ошибок в консоли нет (только штатный сетевой лог 404 документа).
  - `/monitor/tracker.js` — 200 (2710 байт, `application/javascript`), `/robots.txt` и `/sitemap.xml` — 200; `/monitor/healthz` — 200.
  - `/data/steam.json`, `faceit.json`, `psn.json` — `available`, `updatedAt` 2026-12-24T10:58:46.937Z / 49.916Z / 51.860Z; `discord.json` — `available` (2026-12-22T13:45:16Z). Workflow после изменения `update-data.js` создал `90dcfdb Refresh public snapshots`; `ankuzo-data-sync.service` синхронизировал его, после чего `/data/steam.json` в gzip и identity отдаёт одинаковый актуальный 46 КБ-снимок без `iconUrl` (gzip 6 936 Б). Обнаруженный при проверке баг gzip-сайдкара, перекрывавшего bind-mount, исправлен: `/data/*.gz` не собираются, это проверяет `check-dist-assets.mjs`.
  - `gzip_static`: `ArtApp-*.css` 84 313 → 17 602 Б, `ArtApp-*.js` 119 359 → 44 485 Б, `main-*.js` 88 342 → 34 885 Б, `intro-portrait-v2.json` 150 041 → 38 068 Б, `site.webmanifest` 636 → 364 Б; `/data/steam.json` сжимается динамически (46 142 → 6 936 Б).
  - В `index.html` присутствуют preconnect/dns-prefetch, `rel="manifest"`; `/site.webmanifest` — 200; на GitHub Pages манифест и иконки доступны с префиксом `/ankuzo/`.
  - В контейнере есть `monitor/tracker.js`, `robots.txt`, `sitemap.xml`, `404.html`; отсутствуют `server-backup`, `prototypes`, `images`, `models`, `fonts`, `art/prata-regular.ttf`. Серверные untracked `public/server-backup/` и `public/art/prata-regular.ttf` сохранены.
  - `ankuzo-data-sync.timer` — `active`, `enabled`; ручной запуск `ankuzo-data-sync.service` прошёл без ошибок.
- Браузерная проверка production (Chromium, Firefox, WebKit/Playwright, 1440×900 и мобильный WebKit 390×844):
  - Все три движка: главная 200, данные загружаются фазами (`steam`+`yandex`, затем `faceit`+`discord`+`psn`), до скролла `deck-artwork` выключен и `card-back-display-v2` не запрашивается, после скролла включается; skip-link переводит на `#games` с фокусом `view-games` без изменения `localStorage`/качества; «Весь архив» открывает ленивый каталог (235 карточек); `/playstation` открывает ленивый каталог (25 карточек); ошибок страницы/консоли нет (в Firefox один внешний 404 `cdn.akamai.steamstatic.com/.../header.jpg` — внешняя картинка, обрабатывается `onError`).
  - WebKit/Safari: исправлен клик по skip-link — `:hover/:active` удерживают его видимым при потере фокуса на mousedown; мобильный 390×844: `featured bottom=760`, футер `top=776`, ошибок нет.
  - Короткие viewport'ы (проверено ранее в Chromium + production): 1440×850, 1366×560, 1440×500, 667×375, 390×500, 390×844 без перекрытий; на тесных экранах работает прокручиваемый блок, декоративная карта скрыта.
  - Трекер: production `POST /monitor/api/events` → `202` с `Access-Control-Allow-Origin: https://ankuzo.online`; GitHub Pages → `202` с `Access-Control-Allow-Origin: https://todylovv.github.io`, без CSP/CORS-ошибок.
- OBS/музыка live: контейнеры `ankuzo-obs-scene`, `ankuzo-music`, `ankuzo-music-vk`, `ankuzo-speech-accuracy` запущены; `/obs/auth/login` — 200; `/obs/`, `/obs/follow-control.html`, `/obs/music/` — 303 на авторизацию; `/obs/music/api/status` и `/api/viewer/status` без входа — 401. Внутренние страницы требуют логин Twitch/админа, поэтому проверены только публичные точки и контейнеры.
- GitHub Actions на `e71d1f7`: `Project checks` и `Deploy GitHub Pages` — `success` (как и на `6c97432`, `57e6971`, `c97fc1e`); Actions обновлены до Node 24-версий без предупреждения про Node 20.
- Проверка GitHub Pages (`https://todylovv.github.io/ankuzo/`): главная 200 с `/ankuzo/assets/main-*.js` и `/ankuzo/monitor/tracker.js` — 200; фазовая загрузка данных, skip-link, архив (235), отсутствие `deck-artwork` до скролла; `/ankuzo/playstation` отдаёт 404.html (скрипт в конце body), переводит на `/ankuzo/index.html?playstation=1` и открывает каталог PlayStation (25 карточек); неизвестный путь и `/ankuzo/foo/playstation` остаются 404 без редиректа, ссылка «Вернуться на главную» ведёт на `/ankuzo/`; трекер отправляет событие с 202.

## Ограничения и что перенести дальше

- Серверный hotfix CORS для трекера внесён в текущий release `/opt/ankuzo-monitor/current/server/app.mjs`; при следующем обновлении monitor API нужно перенести строку `const eventOrigins=new Set([config.origin,'https://story.ankuzo.online','https://todylovv.github.io']);` (бэкап до патча — `/opt/ankuzo-backups/monitor-pages-cors-20261224/`).
- Официальный образ `nginx:1.27-alpine` собран без brotli-модуля, поэтому оставлен gzip 6; для brotli нужен отдельный образ nginx с модулем.
- Автотесты WebKit покрывают движок, но не физический iPhone/Safari; live-кабинет OBS/музыки за логином не проверялся, только доступность контейнеров и auth-редиректов.
