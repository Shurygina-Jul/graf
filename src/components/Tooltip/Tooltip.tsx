import type { CSSProperties } from 'react';
import type { DataRow, Series } from '@/types/chart';
import type { TooltipProps } from '@/components/Tooltip/types';
import { TOOLTIP_ORDER, theme } from '@/theme';
import { formatDate, formatValue } from '@/utils/formatValue';
import { getSeriesLabel, resolveSeriesColor } from '@/utils/seriesColor';

const rowStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  fontSize: 12,
  lineHeight: 1.6,
  color: theme.textSecondary,
};

const dotStyle: CSSProperties = {
  width: 8,
  height: 8,
  borderRadius: '50%',
  flexShrink: 0,
};

const boxStyle: CSSProperties = {
  minWidth: 152,
  borderRadius: 6,
  padding: '10px 12px',
  background: theme.tooltipBg,
  border: `1px solid ${theme.tooltipBorder}`,
  boxShadow: theme.tooltipShadow,
};

function TooltipRow({ item, value }: { item: Series; value: number | undefined }) {
  return (
    <div style={rowStyle}>
      <span style={{ ...dotStyle, background: resolveSeriesColor(item.id, item.color) }} />
      <span style={{ flexShrink: 0 }}>{getSeriesLabel(item.id, item.name)}:</span>
      <span style={{ marginLeft: 'auto', fontWeight: 600, color: theme.textPrimary }}>
        {formatValue(value, item.format)}
      </span>
    </div>
  );
}

export function Tooltip({ active, payload, series }: TooltipProps) {
  if (!active || !payload?.length) return null;

  const row = payload[0]?.payload as DataRow | undefined;
  if (!row?.timestamp) return null;

  const values = new Map(payload.map((item) => [String(item.dataKey), item.value as number]));
  const byId = Object.fromEntries(series.map((item) => [item.id, item]));

  return (
    <div style={boxStyle}>
      <div style={{ marginBottom: 8, fontSize: 12, fontWeight: 600, color: theme.textPrimary }}>
        {formatDate(row.timestamp)}
      </div>
      {TOOLTIP_ORDER.map((id) => {
        const item = byId[id];
        if (!item) return null;
        return <TooltipRow key={id} item={item} value={values.get(id) ?? row[id]} />;
      })}
    </div>
  );
}
