import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { SYNC_ID } from '@/components/SeriesLayer';
import type { LayerProps } from '@/components/SeriesLayer/types';
import { theme } from '@/theme';
import { findSeriesByType } from '@/utils/findSeriesByType';
import { resolveSeriesColor } from '@/utils/seriesColor';

export function BarLayer({ data, series, onMouseMove, onMouseLeave }: LayerProps) {
  const bar = findSeriesByType(series, 'bar');

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        syncId={SYNC_ID}
        margin={{ top: 0, right: 8, left: 0, bottom: 2 }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ background: theme.bg, cursor: 'pointer' }}
      >
        <XAxis dataKey="timestamp" hide />
        <YAxis hide domain={[0, 'dataMax']} />
        <Bar
          dataKey={bar.id}
          fill={resolveSeriesColor(bar.id, bar.color)}
          radius={[2, 2, 0, 0]}
          maxBarSize={14}
          isAnimationActive={false}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
