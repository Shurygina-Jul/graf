import { lazy, Suspense, useMemo } from 'react';
import type { CSSProperties } from 'react';
import { createHoverHandler } from '@/components/Plot/createHoverHandler';
import type { PlotProps } from '@/components/Plot/types';
import { theme } from '@/theme';
import { mergeSeriesData } from '@/utils/mergeSeriesData';

const SeriesLayer = lazy(() =>
  import('@/components/SeriesLayer').then((m) => ({ default: m.SeriesLayer })),
);

const BarLayer = lazy(() =>
  import('@/components/BarLayer').then((m) => ({ default: m.BarLayer })),
);

const rootStyle: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
};

const mainStyle: CSSProperties = {
  flex: 1,
  minHeight: 0,
};

const barStyle: CSSProperties = {
  height: 44,
  flexShrink: 0,
};

const fallbackStyle: CSSProperties = {
  display: 'flex',
  height: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 12,
  color: theme.textMuted,
};

export function Plot({ series, onHoverChange }: PlotProps) {
  const data = useMemo(() => mergeSeriesData(series), [series]);

  const handleMouseMove = useMemo(
    () => createHoverHandler(data, series, onHoverChange),
    [data, series, onHoverChange],
  );

  const layerProps = {
    data,
    series,
    onMouseMove: handleMouseMove,
    onMouseLeave: () => onHoverChange(null),
  };

  return (
    <div style={rootStyle}>
      <div style={mainStyle}>
        <Suspense fallback={<div style={fallbackStyle}>Загрузка…</div>}>
          <SeriesLayer {...layerProps} />
        </Suspense>
      </div>
      <div style={barStyle}>
        <Suspense fallback={<div style={fallbackStyle}>Загрузка…</div>}>
          <BarLayer {...layerProps} />
        </Suspense>
      </div>
    </div>
  );
}
