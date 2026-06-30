# graf-multi-series

React-компонент для отображения **четырёх time-series** на одном графике с разными типами визуализации:

| Серия (id) | Тип | Визуализация и hover |
|------------|-----|----------------------|
| `cost` | `area` | Сглаженная заливка под линией; при наведении — полупрозрачный круг и маленький круг с белой обводкой |
| `roi` | `spline` | Сглаженная кривая; при наведении — полупрозрачный круг и белый треугольник |
| `conversions` | `line` | Линия с квадратными маркерами; при наведении — полупрозрачный круг за маркером |
| `cpa` | `bar` | Столбцы внизу графика |

Компонент рассчитан на использование как **внешняя npm-библиотека** в любом React-проекте (18+).

---

## Требования

| Пакет | Версия |
|-------|--------|
| `react` | >= 18 |
| `react-dom` | >= 18 |

`recharts` и `react-is` устанавливаются автоматически как зависимости пакета.

**Tailwind CSS не нужен** в хост-проекте — все стили компонента зашиты inline.

---

## Установка в свой проект

### Из npm (после публикации)

```bash
yarn add graf-multi-series
# или
npm install graf-multi-series
```

### Из GitHub

```bash
yarn add git+https://github.com/your-org/graf-multi-series.git
```

### Локально (разработка / тестирование)

Соберите библиотеку в этом репозитории, затем подключите путь:

```bash
# в репозитории graf
yarn install
yarn build:lib

# в вашем проекте
yarn add file:../graf
```

Или через `yarn link`:

```bash
# в репозитории graf
yarn build:lib
yarn link

# в вашем проекте
yarn link graf-multi-series
```

---

## Использование в хост-проекте

```tsx
import { Graph } from 'graf-multi-series';
import type { Series } from 'graf-multi-series';

const series: [Series, Series, Series, Series] = [
  {
    id: 'cost',
    name: 'Cost',
    type: 'area',
    format: 'currency',
    data: [
      { x: '2026-06-01', y: 120 },
      { x: '2026-06-02', y: 95 },
      { x: '2026-06-03', y: 110 },
    ],
  },
  {
    id: 'roi',
    name: 'ROI',
    type: 'spline',
    format: 'percent',
    color: '#3A8F5C',
    data: [
      { x: '2026-06-01', y: 142 },
      { x: '2026-06-02', y: 155 },
      { x: '2026-06-03', y: 148 },
    ],
  },
  {
    id: 'conversions',
    name: 'Conversions',
    type: 'line',
    format: 'integer',
    color: '#7B2FD4',
    data: [
      { x: '2026-06-01', y: 28 },
      { x: '2026-06-02', y: 32 },
      { x: '2026-06-03', y: 30 },
    ],
  },
  {
    id: 'cpa',
    name: 'CPA',
    type: 'bar',
    format: 'currency',
    color: '#4A7FD4',
    data: [
      { x: '2026-06-01', y: 4.2 },
      { x: '2026-06-02', y: 3.8 },
      { x: '2026-06-03', y: 4.0 },
    ],
  },
];

export function Dashboard() {
  return <Graph series={series} />;
}
```

### Опционально: ErrorBoundary

```tsx
import { Graph, ErrorBoundary } from 'graf-multi-series';

<ErrorBoundary>
  <Graph series={series} />
</ErrorBoundary>
```

---

## Как «скормить» данные

### Обязательные правила

1. **Ровно 4 серии** — TypeScript-тайп `[Series, Series, Series, Series]`.
2. **По одной серии каждого типа**: `area`, `spline`, `line`, `bar`.
3. **Одинаковые временные точки** — у всех серий должны совпадать значения `x` (timestamp или дата). Компонент объединяет их в одну таблицу для Recharts.
4. **Рекомендуемые id**: `cost`, `roi`, `conversions`, `cpa` — от них зависят подписи в сайдбаре и порядок в тултипе. Другие id тоже работают, но лейблы возьмутся из поля `name`.

### Формат `Series`

```ts
interface Series {
  id: string;           // уникальный id, напр. 'cost'
  name: string;         // название в тултипе
  type: 'area' | 'spline' | 'line' | 'bar';
  data: TimeSeriesPoint[];
  color?: string;       // hex, напр. '#F9E88A'
  format?: 'currency' | 'percent' | 'integer' | 'text';
}

interface TimeSeriesPoint {
  x: number | string;   // Unix ms или ISO-дата '2026-06-01'
  y: number;
}
```

### Форматирование значений

| `format` | Пример отображения |
|----------|-------------------|
| `currency` | `$44.36` |
| `percent` | `161.47%` |
| `integer` | `36` |
| `text` | как есть |
| не указан | число с двумя знаками |

### Пример: данные с API

```tsx
import { useMemo } from 'react';
import { Graph } from 'graf-multi-series';
import type { Series } from 'graf-multi-series';

type ApiPoint = { date: string; cost: number; roi: number; conversions: number; cpa: number };

function toSeries(rows: ApiPoint[]): [Series, Series, Series, Series] {
  return [
    {
      id: 'cost',
      name: 'Cost',
      type: 'area',
      format: 'currency',
      data: rows.map((r) => ({ x: r.date, y: r.cost })),
    },
    {
      id: 'roi',
      name: 'ROI',
      type: 'spline',
      format: 'percent',
      data: rows.map((r) => ({ x: r.date, y: r.roi })),
    },
    {
      id: 'conversions',
      name: 'Conversions',
      type: 'line',
      format: 'integer',
      data: rows.map((r) => ({ x: r.date, y: r.conversions })),
    },
    {
      id: 'cpa',
      name: 'CPA',
      type: 'bar',
      format: 'currency',
      data: rows.map((r) => ({ x: r.date, y: r.cpa })),
    },
  ];
}

export function ChartFromApi({ rows }: { rows: ApiPoint[] }) {
  const series = useMemo(() => toSeries(rows), [rows]);
  return <Graph series={series} />;
}
```

### Пример: Unix timestamp

```ts
data: [
  { x: 1717200000000, y: 120 },
  { x: 1717286400000, y: 95 },
]
```

---

## Поведение UI

- **Розовый фон** (`#f2dcdc`) — у панели и внутри области графика.
- **Серая рамка** (`#4a4a4a`) — вокруг всего виджета.
- **Левый сайдбар** — дата (`Tdy` / день при наведении) и значения ROI, Cost, CPA, Con.
- **Один тултип** — при наведении на любую часть графика (линии или столбцы), порядок: Cost → CPA → ROI → Con.
- **Lazy loading** — тяжёлые слои Recharts подгружаются асинхронно.

---

## Разработка библиотеки (этот репозиторий)

### Первый запуск

```bash
git clone <url-репозитория>
cd graf
yarn install
yarn dev
```

Откройте [http://localhost:5173](http://localhost:5173) — демо с тестовыми данными из `src/data/sampleData.ts`.

### Скрипты

| Команда | Описание |
|---------|----------|
| `yarn dev` | Демо-приложение (Vite) |
| `yarn build` | Сборка npm-пакета в `dist/` |
| `yarn build:lib` | То же, что `build` |
| `yarn build:demo` | Production-сборка демо (не для npm) |
| `yarn preview` | Предпросмотр демо-сборки |
| `yarn lint` | ESLint |
| `yarn format` | Prettier |

### Сборка пакета

```bash
yarn build:lib
```

Результат в `dist/`:

```
dist/
  graf.js       # ESM
  graf.cjs      # CommonJS
  index.d.ts    # TypeScript-типы
```

### Публикация в npm

```bash
yarn build:lib
npm publish
# или для scoped-пакета:
npm publish --access public
```

Перед публикацией обновите поле `repository.url` в `package.json`.

---

## Публичный API

```ts
// Компоненты
export { Graph } from 'graf-multi-series';
export { ErrorBoundary } from 'graf-multi-series';

// Типы
export type {
  Series,
  SeriesType,
  TimeSeriesPoint,
  DataRow,
  GraphProps,
  ValueFormat,
} from 'graf-multi-series';
```

---

## Структура репозитория

```
src/
  index.ts              # точка входа npm-пакета
  types/chart.ts        # доменные типы
  theme.ts              # цвета и константы
  components/
    Graph/              # корневой виджет
    Plot/               # area/spline/line + bar
    SeriesLayer/
    BarLayer/
    Sidebar/
    Tooltip/
    ErrorBoundary/
  utils/                # форматирование, слияние данных
  data/sampleData.ts    # демо-данные (не входят в пакет)
  App.tsx               # демо-приложение (не входит в пакет)
```

---

## Стек

- React 19 + TypeScript
- Vite (lib mode + demo)
- Recharts 3
- ESLint + Prettier
# graf
