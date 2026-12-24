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
- `deploy/nginx.conf`: `connect-src` дополнен `https://ankuzo.online` (нужно трекеру на GitHub Pages); `Cache-Control: no-cache` для HTML/ошибок; прежние политики для `/assets/` (immutable), `/data/` (60 с), `/art/` (сутки); `error_page 404 /404.html` с внутренним `location = /404.html`; отдельные маршруты `/playstation` и `/playstation/`; `absolute_redirect off`, чтобы редирект за Caddy не указывал на внутренний `:3000`.
- `public/404.html` перенаправляет на `index.html?playstation=1` только точные пути `/playstation` и `/ankuzo/playstation` на GitHub Pages (с сохранением query и hash), остальные неизвестные адреса остаются страницей 404. Инлайн-скрипт 404 разрешён отдельным CSP-хэшем в `location = /404.html`; совпадение хэша и маршрутизация проверяются `scripts/404-route.test.js`.
- `.dockerignore` исключает серверные остатки (`public/server-backup`, `public/art/prata-regular.ttf`), старые `public/images`, `public/models`, `public/fonts`; Vite дополнительно удаляет их и мастера из `dist`. Серверные untracked-файлы при этом не удалялись.

## UI и производительность

- PlayStation: сцена больше не перекрывается фиксированным футером. `.ps-featured` привязана к низу над футером, карточки и отступы сжаты, на мобильных скрыт `.ps-snapshot` в сцене, на низких экранах скрыт заголовок блока, сохранены тач-таргеты 44 px. Для коротких экранов добавлены отдельные раскладки: компактная (561–725 px по высоте), двухколоночная с прокруткой правого блока (высота ≤575 px) и компактная мобильная; декоративная карта в тесных режимах скрывается. Проверены 1920×1080, 1440×900/890/880/850/821/820/500/400, 1366×733/725/721/720/660/600/561/560, 1024×600, 844×390, 800×540, 768×600/561/560, 667×375, 568×320, 480×320, 390×844/600/575/570/530/500/480, 430×932, 360×640: перекрытий трофеев/карточек/футера нет, ошибок страницы нет.
- Skip-link «К игровому архиву» больше не отправляет `ankuzo:static-request` и не отключает анимации/не пишет `off` в `localStorage`: он переводит на `#games` и после снятия `inert` фокусирует `#view-games`. Ручной выбор качества при этом не меняется.
- `ArchiveCatalog` и `PlayStationCatalog` загружаются лениво (`React.lazy` + `Suspense`): `PlayStationCatalog` вынесен в отдельный чанк ~3,45 КБ (1,5 КБ gzip), архивный — ~5 КБ; в диалогах проверена загрузка чанков и отсутствие ошибок.
- SEO: в `index.html` добавлены canonical, Open Graph/Twitter, theme-color; добавлены `public/robots.txt`, `public/sitemap.xml`, `public/404.html`.
- Legacy: удалены старые `src/App.tsx`, `src/pages`, `src/components/*` (кроме `liquid-glass` для прототипа), `src/three`, `src/styles`, `src/hooks`, `src/lib`, `src/assets`, мёртвые `src/data/about.ts` и демонстрационные массивы `games.ts`; удалены зависимости `@react-three/drei`, `@react-three/fiber`, `sass`; `vite` обновлён до `^8.4.6` (lock обновлён), `npm audit` — 0 уязвимостей.
- Прототипы остаются в репозитории, но production/Pages собирают только `main`; для прототипов есть `npm run build:prototypes` (`vite build --mode prototypes`). После обычной сборки `dist/prototypes` отсутствует, а в режиме прототипов сохраняются нужные `thread` файлы `art/card-back.png` и `art/cs2.jpg`.

## CI

- `.github/workflows/checks.yml`: Actions закреплены на коммит-SHA; `npm run lint` теперь запускается как `oxlint --deny-warnings` (0 предупреждений); добавлены `npm audit --audit-level=high`, проверка `sh -n` обоих data-скриптов, валидация `deploy/ankuzo.yml`, сборка updater-образа, проверка состава `dist` (нет `prototypes`, `server-backup`, `images`, `models`, `fonts`, `prata-regular.ttf`; есть `monitor/tracker.js`, `404.html`, `robots.txt`, `sitemap.xml`), а также отдельная сборка Pages с `VITE_BASE=/ankuzo/` и проверка `/ankuzo/`-префиксов.
- `.github/workflows/pages.yml` и `update-data.yml` также переведены на закреплённые SHA.

## Локальные проверки

- `npm run lint` — 0 ошибок и 0 предупреждений (`oxlint --deny-warnings`; предупреждения в `stream-tools` устранены или явно помечены для намеренных control-regex).
- `npm test` — 100/100, включая `scripts/404-route.test.js` (маршрут `/playstation`, отсутствие inline-обработчиков и совпадение CSP-хэша 404-страницы); `npm run test:all` — все тесты сайта, OBS (66/66) и музыки (33/33) проходят.
- `npm audit --audit-level=high` — 0 уязвимостей.
- `npm run build` — успешно, `tsc -b` без ошибок; `dist` содержит `monitor/tracker.js`, `404.html`, `robots.txt`, `sitemap.xml` и не содержит прототипов/серверных остатков; `VITE_BASE=/ankuzo/ npm run build` также успешен, пути `main` и трекера получают префикс `/ankuzo/`, ленивый чанк `PlayStationCatalog` собирается отдельно.
- `npm run build:prototypes` — успешно собирает `prototypes/thread` (с `art/card-back.png` и `art/cs2.jpg`) и `prototypes/liquid-glass-music`; последующая обычная сборка очищает `dist/prototypes`.
- Браузерная проверка (Chrome/Playwright, локальный preview):
  - PlayStation: на всех перечисленных размерах `featured bottom < footer top` (запас 16–22 px), верх блока ниже трофеев/снимка, ошибок страницы/консоли нет; на 390×667 заголовок скрыт, обе карточки и кнопки видимы.
  - Skip-link на 1440×900 (`quality=full`) и 390×844 (`quality=motion`): после клика `hash=#games`, фокус на `view-games`, `localStorage` не изменён, качество не изменилось.
  - «Весь архив» открывает ленивый `ArchiveCatalog` (235 карточек), прямой `/?playstation=1` открывает ленивый `PlayStationCatalog` (25 карточек).

## Production и GitHub Pages

- Финальный код задеплоен из коммита `646f0e7` (`Run 404 page script after the home link`) поверх `f3d3a4a`, `9ccd853`, `2e35667` и `65c5773`.
- Образ: `sha256:1d7cc9de22767a7a723264a6ab6f20366a5d4a3f28636c3664ab19db8dfb8397` (сборка 2026-12-24T09:28:04+01:00); контейнер `ankuzo` — `running healthy`, `readonly=true`, `capdrop=[ALL]`, `capadd=[CAP_CHOWN CAP_SETGID CAP_SETUID]`, `security_opt=[no-new-privileges:true]`.
- Бэкап перед финальным деплоем: `/opt/ankuzo-backups/perf9-20261224/` (`ankuzo-inspect-before.json`, `build.log`, `data-before/`); rollback-тег `ankuzo:before-perf9-20261224`. Бэкапы и теги предыдущих шагов (`perf6`–`perf8`, `perf5`) сохранены.
- Проверка production по HTTPS:
  - `/` — 200, `Cache-Control: no-cache`, HSTS, CSP с `connect-src https://ankuzo.online`, canonical/OG в HTML, трекер подключён.
  - `/playstation` — 200; `/playstation/` — 301 с относительным `Location: /playstation` (без внутреннего `:3000`).
  - `/unknown-audit-prod` — 404 с страницей «Страница не найдена» и ссылкой на главную; inline-скрипт 404 разрешён CSP-хэшем, CSP-ошибок в консоли нет (только штатный сетевой лог 404 документа); `/server-backup/about.txt`, `/prototypes/thread/index.html`, `/images/22.png`, `/fonts/helvetiker_bold.typeface.json`, `/art/prata-regular.ttf` — 404.
  - `/monitor/tracker.js` — 200 (2710 байт, `application/javascript`), `/robots.txt` и `/sitemap.xml` — 200.
  - `/data/steam.json`, `faceit.json`, `psn.json` — `status=available`, `updatedAt` 2026-12-24T07:41:30Z/34Z/36Z; `discord.json` — `available` (2026-12-22T13:45:16Z). Данные совпадают с `public/data` из `origin/main`.
  - В контейнере есть `monitor/tracker.js`, `robots.txt`, `sitemap.xml`, `404.html`; отсутствуют `server-backup`, `prototypes`, `images`, `models`, `fonts`, `art/prata-regular.ttf`. Серверные untracked `public/server-backup/` и `public/art/prata-regular.ttf` сохранены.
  - `ankuzo-data-sync.timer` — `active`, `enabled`; ручной запуск `ankuzo-data-sync.service` прошёл без ошибок и без лишних перезаписей (inode/таймстампы данных сохранены).
- Браузерная проверка production (Chrome/Playwright): главная на 1440×900 в режиме `full`, skip-link переводит на `#games` с фокусом `view-games` без изменения `localStorage`/качества; `/playstation` открывает ленивый каталог (25 карточек). Короткие viewport'ы 1440×850, 1366×560, 1440×500, 667×375, 390×500 и 390×844 не имеют перекрытий трофеев/карточек/футера, ошибок консоли нет; на 1440×500, 1366×560, 667×375 и 390×500 работает прокручиваемый блок контента, декоративная карта скрыта, чтобы не перекрывать текст.
- GitHub Actions на `646f0e7`: `Project checks` и `Deploy GitHub Pages` — `success` (как и на `f3d3a4a`); в `checks.yml` прошли lint с `--deny-warnings`, 100 тестов сайта, OBS/музыка, `npm audit`, `sh -n`, compose-валидация, обе сборки (`dist` и Pages), проверка отсутствия серверных/прототипных файлов и сборка обоих Docker-образов.
- Проверка GitHub Pages (`https://todylovv.github.io/ankuzo/`): главная 200 с `/ankuzo/assets/main-*.js` и `/ankuzo/monitor/tracker.js` — 200, favicon/предзагрузки идут с префиксом `/ankuzo/`; skip-link работает, ошибок консоли нет. `/ankuzo/playstation` отдаёт 404.html (скрипт в конце body), переводит на `/ankuzo/index.html?playstation=1` и открывает каталог PlayStation (25 карточек); неизвестный путь и `/ankuzo/foo/playstation` остаются 404 без редиректа, а ссылка «Вернуться на главную» ведёт на `/ankuzo/`. Начальный статус 404 у `/ankuzo/playstation` — штатное поведение GitHub Pages для SPA-маршрута через `404.html`.
