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

Финальная проверка после деплоя фиксируется отдельным обновлением этого документа.
