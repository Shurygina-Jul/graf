import type { DotProps } from 'recharts';
import { HoverCircleDot } from '@/components/HoverCircleDot';

interface CostActiveDotProps extends DotProps {
  color: string;
}

/** Большой полупрозрачный круг + маленький с белой обводкой (Cost) */
export function CostActiveDot({ cx, cy, color }: CostActiveDotProps) {
  if (cx === undefined || cy === undefined) return null;

  return (
    <g>
      <HoverCircleDot cx={cx} cy={cy} color={color} />
      <circle cx={cx} cy={cy} r={3} fill={color} stroke="#ffffff" strokeWidth={1.5} />
    </g>
  );
}
