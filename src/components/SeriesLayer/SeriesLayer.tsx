import {
  Area,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Tooltip } from '@/components/Tooltip';
import type { LayerProps } from '@/components/SeriesLayer/types';
import { CostActiveDot } from '@/components/CostActiveDot';
import { HoverCircleDot } from '@/components/HoverCircleDot';
import { SquareDot } from '@/components/SquareDot';
import { TriangleDot } from '@/components/TriangleDot';
import { theme } from '@/theme';
import { findSeriesByType } from '@/utils/findSeriesByType';
import { resolveSeriesColor } from '@/utils/seriesColor';

export const SYNC_ID = 'multi-series';

export function SeriesLayer({ data, series, onMouseMove, onMouseLeave }: LayerProps) {
  const area = findSeriesByType(series, 'area');
  const spline = findSeriesByType(series, 'spline');
  const line = findSeriesByType(series, 'line');
  const costColor = resolveSeriesColor(area.id, area.color);
  const roiColor = resolveSeriesColor(spline.id, spline.color);
  const conversionsColor = resolveSeriesColor(line.id, line.color);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ComposedChart
        data={data}
        syncId={SYNC_ID}
        margin={{ top: 12, right: 8, left: 0, bottom: 0 }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{ background: theme.bg, cursor: 'pointer' }}
      >
        <XAxis dataKey="timestamp" type="number" domain={['dataMin', 'dataMax']} scale="time" hide />
        <YAxis yAxisId="cost" hide />
        <YAxis yAxisId="roi" hide />
        <YAxis yAxisId="conversions" hide />

        <RechartsTooltip
          content={<Tooltip series={series} />}
          cursor={{ stroke: theme.crosshair, strokeWidth: 1 }}
        />

        <Area
          yAxisId="cost"
          type="monotone"
          dataKey={area.id}
          stroke={costColor}
          fill={costColor}
          strokeWidth={1.5}
          dot={false}
          activeDot={<CostActiveDot color={costColor} />}
          isAnimationActive={false}
        />

        <Line
          yAxisId="roi"
          type="monotone"
          dataKey={spline.id}
          stroke={roiColor}
          strokeWidth={2}
          dot={false}
          activeDot={<TriangleDot />}
          isAnimationActive={false}
        />

        <Line
          yAxisId="conversions"
          type="linear"
          dataKey={line.id}
          stroke={conversionsColor}
          strokeWidth={2}
          dot={<SquareDot />}
          activeDot={<HoverCircleDot color={conversionsColor} />}
          isAnimationActive={false}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
