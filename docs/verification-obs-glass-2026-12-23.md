# Проверка Liquid Glass пультов — 23 декабря 2026

Область: только `/obs/` (пульт OBS, музыка, оповещения и справочник макета). Публичный сайт и
OBS-виджеты в кадре не менялись.

## Изменения

- `stream-tools/obs/app/glass.css` — тема пультов; подключена в `control.html`,
  `follow-control.html`, `layout.html`.
- `stream-tools/obs/app/server.cjs` — отдача `/glass.css` для административных страниц.
- `stream-tools/obs/app/follow-control.js` — предпросмотр оповещений остаётся на тёмном
  canvas в консоли.
- `stream-tools/music/public/shared.css`, `glass.css` — стеклянные контролы и тема
  музыкального пульта; заголовок «Музыка на стриме» 30 px вместо крупного.
- `stream-tools/music/public/index.html` — подключение темы и версии ресурсов.
- `stream-tools/music/server.mjs` — `/glass.css` в allowlist административных файлов.
- `DESIGN.md` — раздел о направлении.

## Локальная проверка

- desktop 1440×1000 и mobile 390×844: горизонтального переполнения нет;
- сцена → «Перерыв» → `break.html`, активная вкладка и заголовок обновляются;
- «Применить к сцене» сохраняет `title` на сервере;
- таймер запускается/останавливается; переключатель «В кадре» меняет состояние;
- правило речи сохраняется («Правило сохранено.»);
- панели музыки в OBS: `music`, `background`, `playback`, `rewards`, `alerts`, `speech`;
- музыка: сохранение настроек (`maxDuration` 720 с = 12 мин), переключатель клипа;
- `npm run lint`, `npm run build`, `npm test` — успешно;
- `npm --prefix stream-tools/obs test` — 66/66;
- `npm --prefix stream-tools/music test` — 33/33; `run check` — успешно.

## Production (48.102.1.87)

Резервные копии: `/opt/ankuzo-backups/glass-20261223/` (`obs-app-before/`,
`music/` — inspect, env, state, app-before, build log).

- OBS: обновлены только страницы пультов и `glass.css`; `server.cjs` — production-версия с
  сохранённой авторизацией Twitch + одна строка для `/glass.css`. Контейнер
  `ankuzo-obs-scene` перезапущен; `/` отдаёт `glass.css` (200), `/auth/account` отвечает
  редиректом на вход Twitch; `scene.html` не содержит `glass.css`.
- Музыка: образ `ankuzo-music:glass-20261223` собран поверх
  `ankuzo-music:music-search-20261222`; `server.mjs` — production-версия с `youtubeProxy`
  и добавленным `/glass.css`. Контейнер `ankuzo-music` пересоздан с теми же HostConfig
  (read-only root, cap-drop ALL, no-new-privileges, memory/swap/pids, tmpfs, edge, node,
  прежние bind-монтирования). Восстановлено состояние: `playing=true`; Twitch, Яндекс и VK
  подключены; 10 элементов очереди. `/`, `/glass.css`, `/shared.css`, `/api/state` — 200;
  `overlay.html` не содержит `glass.css`.
- Откат: образ `ankuzo-music:before-glass-20261223` (равен прежнему), остановленный
  контейнер `ankuzo-music-before-glass-20261223`, бэкап app-файлов OBS и музыки.
- Основной контейнер `ankuzo` не пересоздавался (running/healthy) и его файлы не менялись.
