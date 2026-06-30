import type { DotProps } from 'recharts';

interface HoverCircleDotProps extends DotProps {
  color: string;
  radius?: number;
  opacity?: number;
}

/** Полупрозрачный круг при наведении на точку */
export function HoverCircleDot({
  cx,
  cy,
  color,
  radius = 8,
  opacity = 0.28,
}: HoverCircleDotProps) {
  if (cx === undefined || cy === undefined) return null;

  return (
    <circle
      cx={cx}
      cy={cy}
      r={radius}
      fill={color}
      fillOpacity={opacity}
      stroke="none"
    />
  );
}
