import type { DotProps } from 'recharts';
import { theme } from '@/theme';

/** Квадратный маркер Conversions */
export function SquareDot({ cx, cy }: DotProps) {
  if (cx === undefined || cy === undefined) return null;

  const size = 7;
  return (
    <rect
      x={cx - size / 2}
      y={cy - size / 2}
      width={size}
      height={size}
      fill={theme.series.conversions}
      rx={0.5}
    />
  );
}
