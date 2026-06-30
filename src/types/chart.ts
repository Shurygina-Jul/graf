export type SeriesType = 'area' | 'spline' | 'line' | 'bar';

export type ValueFormat = 'currency' | 'percent' | 'integer' | 'text';

export interface TimeSeriesPoint {
  /** Unix timestamp (мс) или ISO-строка даты */
  x: number | string;
  y: number;
}

export interface Series {
  id: string;
  name: string;
  type: SeriesType;
  data: TimeSeriesPoint[];
  color?: string;
  format?: ValueFormat;
}

/** Строка данных для Recharts после слияния серий */
export interface DataRow {
  timestamp: number;
  [seriesId: string]: number;
}

export interface GraphProps {
  series: [Series, Series, Series, Series];
}
