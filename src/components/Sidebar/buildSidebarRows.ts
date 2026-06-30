import type { Series } from '@/types/chart';
import { formatDate, formatValue } from '@/utils/formatValue';
import { SIDEBAR_ORDER } from '@/theme';
import type { SidebarRow } from '@/components/Sidebar/types';

interface BuildSidebarRowsParams {
  series: Series[];
  activeValues: Record<string, number>;
  activeTimestamp: number;
  isHovering: boolean;
}

const seriesById = (series: Series[]) =>
  Object.fromEntries(series.map((item) => [item.id, item]));

export function buildSidebarRows({
  series,
  activeValues,
  activeTimestamp,
  isHovering,
}: BuildSidebarRowsParams): SidebarRow[] {
  const byId = seriesById(series);

  return [
    {
      key: 'tdy',
      value: isHovering ? formatDate(activeTimestamp) : 'Tdy',
      isDate: true,
    },
    ...SIDEBAR_ORDER.map((id) => {
      const item = byId[id];
      return {
        key: id,
        value: formatValue(activeValues[id], item?.format),
      };
    }),
    { key: 'tail', value: '—' },
  ];
}
