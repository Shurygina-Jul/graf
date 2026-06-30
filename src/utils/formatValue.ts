import type { ValueFormat } from '@/types/chart';

export function formatValue(value: number | undefined, format: ValueFormat = 'integer'): string {
  if (value === undefined || Number.isNaN(value)) {
    return '—';
  }

  switch (format) {
    case 'currency':
      return `$${value.toLocaleString('en-US', {
        minimumFractionDigits: value < 100 ? 2 : 0,
        maximumFractionDigits: value < 100 ? 2 : 0,
      })}`;
    case 'percent':
      return `${value.toLocaleString('en-US', { maximumFractionDigits: 2 })}%`;
    case 'text':
      return String(value);
  }

  return value.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}
