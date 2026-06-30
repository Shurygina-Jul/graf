import { SERIES_LABELS, theme } from '@/theme';

export function resolveSeriesColor(id: string, color?: string): string {
  if (color) return color;
  if (id in theme.series) return theme.series[id as keyof typeof theme.series];
  return '#666666';
}

export function getSeriesLabel(id: string, name: string): string {
  return SERIES_LABELS[id] ?? name;
}
