import type { Series } from '@/types/chart';

const days = (count: number, start: Date) =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return d.getTime();
  });

const timestamps = days(14, new Date(2026, 5, 1));

/** Данные с формой кривых близкой к референсу; 12.06 — точка из тултипа скриншота */
export const sampleSeries: [Series, Series, Series, Series] = [
  {
    id: 'cost',
    name: 'Cost',
    type: 'area',
    format: 'currency',
    data: timestamps.map((x, i) => ({
      x,
      y: [82, 68, 95, 72, 58, 88, 65, 52, 78, 62, 90, 44.36, 70, 85][i],
    })),
  },
  {
    id: 'roi',
    name: 'ROI',
    type: 'spline',
    format: 'percent',
    color: '#3A8F5C',
    data: timestamps.map((x, i) => ({
      x,
      y: [138, 148, 145, 152, 150, 158, 155, 142, 156, 154, 162, 161.47, 158, 165][i],
    })),
  },
  {
    id: 'conversions',
    name: 'Conversions',
    type: 'line',
    format: 'integer',
    color: '#7B2FD4',
    data: timestamps.map((x, i) => ({
      x,
      y: [24, 28, 26, 32, 30, 34, 31, 25, 33, 32, 37, 36, 30, 35][i],
    })),
  },
  {
    id: 'cpa',
    name: 'CPA',
    type: 'bar',
    format: 'currency',
    color: '#4A7FD4',
    data: timestamps.map((x, i) => ({
      x,
      y: [4.2, 3.8, 4.5, 3.2, 3.6, 2.9, 3.4, 4.1, 3.0, 3.2, 2.8, 3.15, 3.5, 3.1][i],
    })),
  },
];
