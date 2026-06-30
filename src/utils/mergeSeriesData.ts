import type { DataRow, Series } from '@/types/chart';

export function mergeSeriesData(series: Series[]): DataRow[] {
  const rows = new Map<number, DataRow>();

  for (const item of series) {
    for (const point of item.data) {
      const timestamp = typeof point.x === 'string' ? new Date(point.x).getTime() : point.x;
      const row = rows.get(timestamp) ?? { timestamp };
      row[item.id] = point.y;
      rows.set(timestamp, row);
    }
  }

  return [...rows.values()].sort((a, b) => a.timestamp - b.timestamp);
}

export function getLatestPoint(series: Series) {
  const last = series.data.at(-1);
  if (!last) return null;

  const timestamp = typeof last.x === 'string' ? new Date(last.x).getTime() : last.x;
  return { timestamp, value: last.y };
}
