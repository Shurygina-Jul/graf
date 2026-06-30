import type { TooltipPayload } from 'recharts';
import type { Series } from '@/types/chart';

export interface TooltipProps {
  active?: boolean;
  payload?: TooltipPayload;
  series: Series[];
}
