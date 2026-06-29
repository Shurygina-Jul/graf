# Multi-Series Chart

Интерактивный график с четырьмя time-series последовательностями и разными типами визуализации:

| Серия | Тип | Описание |
|-------|-----|----------|
| **Cost** | `area` | Заливка под линией (жёлтый) |
| **ROI** | `spline` | Сглаженная кривая (зелёный) |
| **Conversions** | `line` | Линия с квадратными маркерами (фиолетовый) |
| **CPA** | `bar` | Столбцы внизу графика (синий) |

Поведение соответствует референсу: розовый фон страницы, серая панель графика, левая колонка с текущими значениями, тултип при наведении с датой и всеми метриками, кнопка редактирования в правом верхнем углу.

## Быстрый старт

```bash
npm install
npm run dev
```

Откройте [http://localhost:5173](http://localhost:5173).

## Сборка

```bash
npm run build
npm run preview
```

## Инициализация с четырьмя последовательностями

Компонент принимает ровно **4 серии** в виде кортежа:

```tsx
import { MultiSeriesChart } from './components/MultiSeriesChart';
import type { ChartSeries } from './types';

const series: [ChartSeries, ChartSeries, ChartSeries, ChartSeries] = [
  {
    id: 'cost',
    name: 'Cost',
    type: 'area',
    format: 'currency',
    color: '#D4A82A',
    data: [
      { x: '2026-06-01', y: 120 },
      { x: '2026-06-02', y: 95 },
      // ...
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
      // ...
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
      // ...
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
      // ...
    ],
  },
];

function Dashboard() {
  return (
    <MultiSeriesChart
      series={series}
      onEdit={() => console.log('edit')}
    />
  );
}
```

### Формат данных

| Поле | Тип | Описание |
|------|-----|----------|
| `id` | `string` | Уникальный идентификатор серии |
| `name` | `string` | Название в тултипе |
| `type` | `'area' \| 'spline' \| 'line' \| 'bar'` | Тип визуализации |
| `data` | `{ x: number \| string, y: number }[]` | Точки: timestamp (ms) или ISO-дата |
| `format` | `'currency' \| 'percent' \| 'integer' \| 'text'` | Формат значений (опционально) |
| `color` | `string` | Цвет серии (опционально) |

### Готовые демо-данные

Пример из `src/data/sampleData.ts` уже подключён в `App.tsx`:

```tsx
import { sampleSeries } from './data/sampleData';

<MultiSeriesChart series={sampleSeries} />
```

## Стек

- React 19 + TypeScript
- Vite
- Highcharts (смешанные типы серий на одном графике)

## Структура

```
src/
  components/
    MultiSeriesChart.tsx   # основной компонент
    MultiSeriesChart.css
  data/
    sampleData.ts          # демо-данные
  types.ts                 # типы API
  utils/
    formatValue.ts
```
