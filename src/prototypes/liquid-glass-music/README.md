# Liquid Glass — прототип пульта музыки

Один экран для оценки направления: пульт `/obs/music/` перерисован на Liquid Glass UI
(https://github.com/bilalgursen/liquid-glass, MIT). Данные и действия в прототипе
демонстрационные — с реальным музыкальным сервисом он не связан.

## Открыть

- dev: `npm run dev` → `http://127.0.0.1:5173/prototypes/liquid-glass-music/index.html`
- собранная версия: `dist/prototypes/liquid-glass-music/index.html`
- GitHub Pages: `/ankuzo/prototypes/liquid-glass-music/index.html`

## Правила

- Компоненты в `src/components/liquid-glass/` скопированы из upstream без изменений;
  править движок и шейдеры нельзя. Настраиваем только props и классы.
- Прототип импортирует компоненты через alias `@/components/liquid-glass`.
- Tailwind CSS v4 подключён только к CSS прототипа (`demo.css`), основные стили сайта
  остаются на SCSS. `@tailwindcss/vite` добавлен в общий конфиг Vite.
- `@ui-sdk/core` и `@ui-sdk/react` зафиксированы на `0.1.0-beta.13` — версии, с которыми
  компоненты собраны в upstream.
- Из `tsconfig.app.json` убран `erasableSyntaxOnly`: verbatim-файл upstream
  `glass-wave-renderer.ts` использует parameter properties.

## Что показано

`GlassButton`, `GlassButtonGroup`, `GlassActionButton`, `GlassTabs`, `GlassBadge`,
`GlassCard`, `RangeSlider`, `Switch`, `Checkbox`, `GlassSelect`, `GlassInput`,
`GlassAccordion` (tiles).
