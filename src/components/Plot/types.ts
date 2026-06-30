import type { Series } from '@/types/chart';

export interface HoverState {
  timestamp: number;
  values: Record<string, number>;
}

export interface PlotProps {
  series: Series[];
  onHoverChange: (state: HoverState | null) => void;
}
