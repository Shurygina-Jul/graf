import type { Series } from '@/types/chart';

export function findSeriesByType(series: Series[], type: Series['type']): Series {
  const item = series.find((entry) => entry.type === type);
  if (!item) {
    throw new Error(`Серия с типом "${type}" не найдена`);
  }
  return item;
}
