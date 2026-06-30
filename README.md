# graf-multi-series

React-компонент графика с четырьмя time-series: `area`, `spline`, `line`, `bar`. Подключается как npm-библиотека в React 18+ проект.

## Запуск демо

```bash
yarn install
yarn dev
```

Откройте http://localhost:5173 — тестовые данные в `src/data/sampleData.ts`.

## Сборка пакета

```bash
yarn build
```

Результат в `dist/` (`graf.js`, `graf.cjs`, `index.d.ts`).

## Использование

```bash
yarn add graf-multi-series
# или локально: yarn add file:../graf
```

```tsx
import { Graph } from 'graf-multi-series';
import type { Series } from 'graf-multi-series';

const series: [Series, Series, Series, Series] = [
  { id: 'cost', name: 'Cost', type: 'area', format: 'currency', data: [{ x: '2026-06-01', y: 120 }] },
  { id: 'roi', name: 'ROI', type: 'spline', format: 'percent', data: [{ x: '2026-06-01', y: 142 }] },
  { id: 'conversions', name: 'Conversions', type: 'line', format: 'integer', data: [{ x: '2026-06-01', y: 28 }] },
  { id: 'cpa', name: 'CPA', type: 'bar', format: 'currency', data: [{ x: '2026-06-01', y: 4.2 }] },
];

<Graph series={series} />;
```

**Данные:** ровно 4 серии (по одной каждого типа), одинаковые `x` у всех серий. `x` — Unix ms или дата `'2026-06-01'`, `y` — число.
