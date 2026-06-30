import type { CategoricalChartFunc } from 'recharts/types/chart/types';
import type { DataRow, Series } from '@/types/chart';

export interface LayerProps {
  data: DataRow[];
  series: Series[];
  onMouseMove: CategoricalChartFunc;
  onMouseLeave: () => void;
}
