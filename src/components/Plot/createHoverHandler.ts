import type { CategoricalChartFunc } from 'recharts/types/chart/types';
import type { DataRow, Series } from '@/types/chart';
import type { HoverState } from '@/components/Plot/types';

export function createHoverHandler(
  data: DataRow[],
  series: Series[],
  onHoverChange: (state: HoverState | null) => void,
): CategoricalChartFunc {
  return (state) => {
    if (!state.isTooltipActive) return;

    const index = typeof state.activeIndex === 'number' ? state.activeIndex : Number(state.activeIndex);
    const row = Number.isNaN(index) ? undefined : data[index];
    if (!row) return;

    const values = series.reduce<Record<string, number>>((acc, item) => {
      const value = row[item.id];
      if (typeof value === 'number') acc[item.id] = value;
      return acc;
    }, {});

    onHoverChange({ timestamp: row.timestamp, values });
  };
}
