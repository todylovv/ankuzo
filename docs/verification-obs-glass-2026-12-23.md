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

## Догон 2 — поля без «градиента в чёрное»

- Причина: у полей ввода и вторичных контролов был диагональный `linear-gradient(165deg, …)`
  с тёмным концом `rgba(10,4,8,.64)`; на широком невысоком инпуте диагональ превращалась в
  заметный переход слева-направо к почти чёрному.
- Исправлено в `stream-tools/music/public/shared.css` и `stream-tools/obs/app/glass.css`:
  поля — ровная тёмно-сливовая стеклянная подложка `rgba(26,11,21,.52)` с вертикальным
  верхним бликом; кнопки/вторичные контролы — вертикальный блик без тёмного конца.
  `select` сохраняет подложку, поверх неё рисуется стрелка.
- Версия ассетов поднята до `glass-20261223c` в `control.html`, `follow-control.html`,
  `layout.html`, `stream-tools/music/public/index.html`.
- Локально: `npm run lint`, `npm test`, OBS 66/66, музыка 33/33, `music run check`,
  `npm run build` — успешно; скриншоты настроек музыки и OBS-пульта показывают ровные поля.
- Production OBS: обновлены `glass.css` и три HTML-версии (без перезапуска контейнера),
  `glass.css` 55090 байт, `scene.html` по-прежнему без темы, `/auth/account` — 303.
- Production музыка: образ `ankuzo-music:glass-20261223c` (поверх `ankuzo-music:glass-20261223`,
  только `public/index.html`, `public/shared.css`, `public/glass.css`), контейнер `ankuzo-music`
  пересоздан с прежним HostConfig (`hostconfig_diff={}`), состояние `playing=true`, Twitch/Яндекс/VK
  подключены, очередь 10; `/glass.css` 33824 байт, `/shared.css` 9204 байта, оба без `165deg`;
  host-копия `/opt/ankuzo-music-20261023/app/public/` синхронизирована. Бэкапы этого шага —
  `/opt/ankuzo-backups/glass-20261223/round3/`; откат — остановленный
  `ankuzo-music-before-glassc-20261223` и образ `ankuzo-music:glass-20261223`.

## Догон 3 — поля «Речи» в OBS-пульте

- Причина чёрных полей в «Речь и реакции»: унаследованное правило `control.css`
  `.studio-installed input:not(...), .studio-installed select { background:#10050a; ... }`
  имеет более высокую специфичность, чем общее правило полей в `glass.css`, и затирало
  стеклянную подложку и стрелку `select`.
- В `stream-tools/obs/app/glass.css` добавлены явные `.studio-installed`-правила для
  `input`, `textarea` и `select`: сливовая стеклянная подложка `rgba(60,26,46,.5)`,
  вертикальный блик, светлая кромка, радиус 14 px; у `select` возвращена стрелка.
  Базовый цвет полей сцены выровнен на тот же оттенок.
- Версия OBS-ассетов поднята до `glass-20261223d` (`control.html`, `follow-control.html`,
  `layout.html`). Музыкальный пульт не менялся (остаётся `glass-20261223c`).
- Локально: «Речь» — `select` и числовые поля стеклянные, стрелка видна; аудит всех
  разделов OBS-пульта не нашёл видимых полей с чёрной заливкой (кроме нативных
  диапазонных слайдеров); OBS-тесты 66/66, музыкальные 33/33, `lint` — успешно.
- Production OBS: обновлены `glass.css` (55906 байт) и три HTML-версии без перезапуска
  контейнера; `/` и `/glass.css` — 200, ссылки `glass-20261223d`, `scene.html` без темы,
  `/auth/account` — 303. Бэкап — `/opt/ankuzo-backups/glass-20261223/round4/obs-before`.

## Догон 4 — воздух в навигации OBS

- Пункты бокового меню (`Сцены`, `Музыка`, `Баллы`, `Оповещения`, `Речь`) стояли почти
  вплотную: `gap:3px` между стеклянными пилюлями. Увеличен зазор до `8px` и добавлен
  верхний отступ `4px` от бренда; мобильная сетка (`≤980px`) не менялась.
- Локально проверено: desktop 1440 — зазоры 8 px, высота кнопок 42 px, рельс помещается;
  mobile 390 — без горизонтального переполнения.
- Версия OBS-ассетов поднята до `glass-20261223e`; production OBS обновлён (бэкап —
  `/opt/ankuzo-backups/glass-20261223/round5/obs-before`), музыка не менялась.
