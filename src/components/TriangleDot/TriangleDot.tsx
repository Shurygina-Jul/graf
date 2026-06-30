import type { DotProps } from 'recharts';
import { HoverCircleDot } from '@/components/HoverCircleDot';
import { theme } from '@/theme';

/** Белый треугольник на ROI при hover, за ним полупрозрачный круг */
export function TriangleDot({ cx, cy }: DotProps) {
  if (cx === undefined || cy === undefined) return null;

  const h = 7;
  const w = 8;
  return (
    <g>
      <HoverCircleDot cx={cx} cy={cy} color={theme.series.roi} />
      <polygon
        points={`${cx},${cy - h / 2} ${cx - w / 2},${cy + h / 2} ${cx + w / 2},${cy + h / 2}`}
        fill="#ffffff"
        stroke={theme.series.roi}
        strokeWidth={1.5}
      />
    </g>
  );
}
