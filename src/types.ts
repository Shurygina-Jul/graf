export type SeriesType = 'area' | 'spline' | 'line' | 'bar';

export interface TimeSeriesPoint {
  /** Unix timestamp in milliseconds or ISO date string */
  x: number | string;
  y: number;
}

export interface ChartSeries {
  id: string;
  name: string;
  type: SeriesType;
  data: TimeSeriesPoint[];
  color?: string;
  /** How to format values in the sidebar and tooltip */
  format?: 'currency' | 'percent' | 'integer' | 'text';
}

export interface MultiSeriesChartProps {
  series: [ChartSeries, ChartSeries, ChartSeries, ChartSeries];
  title?: string;
  onEdit?: () => void;
}
