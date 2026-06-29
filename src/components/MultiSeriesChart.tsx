import { useCallback, useMemo, useRef, useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import type { ChartSeries, MultiSeriesChartProps } from '../types';
import { formatDate, formatValue } from '../utils/formatValue';
import './MultiSeriesChart.css';

const SERIES_COLORS = {
  cost: '#D4A82A',
  roi: '#3A8F5C',
  conversions: '#7B2FD4',
  cpa: '#4A7FD4',
} as const;

function toPoints(series: ChartSeries): [number, number][] {
  return series.data.map((point) => {
    const x = typeof point.x === 'string' ? new Date(point.x).getTime() : point.x;
    return [x, point.y];
  });
}

function getLatestPoint(series: ChartSeries): [number, number] | undefined {
  const points = toPoints(series);
  return points.at(-1);
}

function buildHighchartsSeries(series: ChartSeries, index: number): Highcharts.SeriesOptionsType {
  const color = series.color ?? SERIES_COLORS[series.id as keyof typeof SERIES_COLORS] ?? '#666';
  const yAxis = index;

  const base = {
    id: series.id,
    name: series.name,
    yAxis,
    data: toPoints(series),
    color,
    states: {
      hover: {
        lineWidthPlus: 0,
      },
    },
  };

  switch (series.type) {
    case 'area':
      return {
        ...base,
        type: 'area',
        fillColor: {
          linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
          stops: [
            [0, 'rgba(212, 168, 42, 0.45)'],
            [1, 'rgba(212, 168, 42, 0.08)'],
          ],
        },
        lineWidth: 1.5,
        marker: { enabled: false },
      };
    case 'spline':
      return {
        ...base,
        type: 'spline',
        lineWidth: 2,
        marker: {
          enabled: false,
          states: {
            hover: {
              enabled: true,
              radius: 5,
              fillColor: '#ffffff',
              lineColor: color,
              lineWidth: 2,
            },
          },
        },
      };
    case 'line':
      return {
        ...base,
        type: 'line',
        lineWidth: 2,
        marker: {
          enabled: true,
          radius: 4,
          symbol: 'square',
          fillColor: color,
          lineWidth: 0,
        },
      };
    case 'bar':
      return {
        ...base,
        type: 'column',
        borderRadius: 2,
        pointPadding: 0.15,
        groupPadding: 0.08,
        borderWidth: 0,
        maxPointWidth: 14,
      };
  }
}

function buildYAxes(): Highcharts.YAxisOptions[] {
  return [
    {
      title: { text: undefined },
      labels: { enabled: false },
      gridLineWidth: 0,
      lineWidth: 0,
      tickWidth: 0,
      opposite: false,
      height: '100%',
      top: '0%',
    },
    {
      title: { text: undefined },
      labels: { enabled: false },
      gridLineWidth: 0,
      lineWidth: 0,
      tickWidth: 0,
      opposite: false,
      height: '100%',
      top: '0%',
    },
    {
      title: { text: undefined },
      labels: { enabled: false },
      gridLineWidth: 0,
      lineWidth: 0,
      tickWidth: 0,
      opposite: false,
      height: '100%',
      top: '0%',
    },
    {
      title: { text: undefined },
      labels: { enabled: false },
      gridLineWidth: 0,
      lineWidth: 0,
      tickWidth: 0,
      opposite: false,
      height: '18%',
      top: '82%',
    },
  ];
}

interface HoverState {
  timestamp: number;
  values: Record<string, number>;
}

export function MultiSeriesChart({ series, onEdit }: MultiSeriesChartProps) {
  const chartRef = useRef<HighchartsReact.RefObject>(null);
  const [hover, setHover] = useState<HoverState | null>(null);

  const latestValues = useMemo(() => {
    const values: Record<string, number> = {};
    for (const item of series) {
      const point = getLatestPoint(item);
      if (point) {
        values[item.id] = point[1];
      }
    }
    return values;
  }, [series]);

  const activeTimestamp = hover?.timestamp ?? getLatestPoint(series[0])?.[0] ?? Date.now();
  const activeValues = hover?.values ?? latestValues;

  const options = useMemo((): Highcharts.Options => {
  const seriesList = series.map((item, index) => buildHighchartsSeries(item, index));

    return {
      chart: {
        backgroundColor: '#E8E6E3',
        spacing: [12, 12, 8, 4],
        style: {
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        },
        animation: false,
      },
      title: { text: undefined },
      credits: { enabled: false },
      legend: { enabled: false },
      xAxis: {
        type: 'datetime',
        lineWidth: 0,
        tickWidth: 0,
        labels: { enabled: false },
        crosshair: {
          width: 1,
          color: 'rgba(80, 80, 80, 0.25)',
          dashStyle: 'Solid',
        },
      },
      yAxis: buildYAxes(),
      tooltip: {
        enabled: true,
        shared: true,
        useHTML: true,
        backgroundColor: 'transparent',
        borderWidth: 0,
        shadow: false,
        padding: 0,
        outside: true,
        formatter() {
          const timestamp = typeof this.x === 'number' ? this.x : Number(this.x);

          const rows = series
            .map((item) => {
              const point = this.points?.find((p) => p.series.options.id === item.id);
              const value = typeof point?.y === 'number' ? point.y : undefined;
              const color = item.color ?? SERIES_COLORS[item.id as keyof typeof SERIES_COLORS];
              return `
                <div class="chart-tooltip__row">
                  <span class="chart-tooltip__dot" style="background:${color}"></span>
                  <span class="chart-tooltip__name">${item.name}</span>
                  <span class="chart-tooltip__value">${formatValue(value, item.format)}</span>
                </div>
              `;
            })
            .join('');

          return `
            <div class="chart-tooltip">
              <div class="chart-tooltip__date">${formatDate(timestamp)}</div>
              ${rows}
            </div>
          `;
        },
      },
      plotOptions: {
        series: {
          point: {
            events: {
              mouseOver() {
                const chart = this.series.chart;
                const timestamp = typeof this.x === 'number' ? this.x : Number(this.x);
                const values: Record<string, number> = {};

                for (const s of chart.series) {
                  const id = s.options.id;
                  if (!id) continue;
                  const match = s.points.find((p) => p.x === timestamp);
                  if (match && typeof match.y === 'number') {
                    values[id] = match.y;
                  }
                }

                setHover({ timestamp, values });
              },
            },
          },
          states: {
            inactive: {
              opacity: 1,
            },
          },
          events: {
            mouseOut() {
              setHover(null);
            },
          },
        },
        column: {
          grouping: false,
        },
      },
      series: seriesList,
    };
  }, [series]);

  const handleMouseLeave = useCallback(() => {
    setHover(null);
  }, []);

  const sidebarRows = [
    { label: 'Tdy', value: hover ? formatDate(activeTimestamp) : 'Tdy', isDate: true },
    ...series.map((item) => ({
      label: item.name,
      value: formatValue(activeValues[item.id], item.format),
      color: item.color ?? SERIES_COLORS[item.id as keyof typeof SERIES_COLORS],
      isDate: false,
    })),
    { label: '—', value: '—', isDate: false, isDash: true },
  ];

  return (
    <div className="multi-series-chart" onMouseLeave={handleMouseLeave}>
      <div className="multi-series-chart__toolbar">
        <button
          type="button"
          className="multi-series-chart__edit"
          onClick={onEdit}
          aria-label="Edit chart"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M10.2 1.4L12.6 3.8L4.6 11.8H2.2V9.4L10.2 1.4ZM11.4 0.2C11.8 -0.2 12.5 -0.2 12.9 0.2L13.8 1.1C14.2 1.5 14.2 2.2 13.8 2.6L12.9 3.5L10.5 1.1L11.4 0.2Z"
              fill="currentColor"
            />
          </svg>
          <svg width="8" height="5" viewBox="0 0 8 5" fill="none" aria-hidden="true">
            <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>

      <div className="multi-series-chart__body">
        <aside className="multi-series-chart__sidebar">
          {sidebarRows.map((row) => (
            <div
              key={row.label}
              className={`multi-series-chart__sidebar-row${row.isDate ? ' multi-series-chart__sidebar-row--date' : ''}`}
            >
              {!row.isDate && 'color' in row && row.color && (
                <span className="multi-series-chart__sidebar-dot" style={{ background: row.color }} />
              )}
              <span className="multi-series-chart__sidebar-value">{row.value}</span>
            </div>
          ))}
        </aside>

        <div className="multi-series-chart__plot">
          <HighchartsReact highcharts={Highcharts} options={options} ref={chartRef} />
        </div>
      </div>
    </div>
  );
}
