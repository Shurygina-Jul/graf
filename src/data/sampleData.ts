import type { ChartSeries } from '../types';

const days = (count: number, start: Date): number[] =>
  Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    return d.getTime();
  });

const timestamps = days(14, new Date(2026, 5, 1));

export const sampleSeries: [ChartSeries, ChartSeries, ChartSeries, ChartSeries] = [
  {
    id: 'cost',
    name: 'Cost',
    type: 'area',
    format: 'currency',
    color: '#D4A82A',
    data: timestamps.map((x, i) => ({
      x,
      y: [120, 95, 140, 110, 88, 130, 105, 75, 115, 98, 135, 108, 92, 125][i],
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
      y: [142, 155, 148, 161, 158, 170, 165, 152, 168, 161, 175, 163, 159, 172][i],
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
      y: [28, 32, 30, 36, 34, 38, 35, 29, 37, 36, 40, 33, 31, 39][i],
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
      y: [4.2, 3.8, 4.5, 3.2, 3.6, 2.9, 3.4, 4.1, 3.0, 3.2, 2.8, 3.5, 3.9, 3.1][i],
    })),
  },
];
