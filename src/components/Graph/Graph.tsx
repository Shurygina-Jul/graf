import { lazy, Suspense, useMemo, useState, type CSSProperties } from 'react';
import type { HoverState } from '@/components/Plot/types';
import { buildSidebarRows, Sidebar } from '@/components/Sidebar';
import type { GraphProps } from '@/types/chart';
import { theme } from '@/theme';
import { getLatestPoint } from '@/utils/mergeSeriesData';

const Plot = lazy(() => import('@/components/Plot').then((m) => ({ default: m.Plot })));

const rootStyle: CSSProperties = {
  width: '100%',
  maxWidth: 800,
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  background: theme.bg,
  border: `1px solid ${theme.border}`,
  borderRadius: 2,
};

const bodyStyle: CSSProperties = {
  display: 'flex',
  height: 300,
};

const plotWrapStyle: CSSProperties = {
  flex: 1,
  minWidth: 0,
  padding: 8,
  cursor: 'pointer',
};

export function Graph({ series }: GraphProps) {
  const [hover, setHover] = useState<HoverState | null>(null);

  const latestValues = useMemo(
    () =>
      series.reduce<Record<string, number>>((acc, item) => {
        const point = getLatestPoint(item);
        if (point) acc[item.id] = point.value;
        return acc;
      }, {}),
    [series],
  );

  const activeTimestamp = hover?.timestamp ?? getLatestPoint(series[0])?.timestamp ?? 0;

  const sidebarRows = buildSidebarRows({
    series: [...series],
    activeValues: hover?.values ?? latestValues,
    activeTimestamp,
    isHovering: hover !== null,
  });

  return (
    <div style={rootStyle}>
      <div style={bodyStyle}>
        <Sidebar rows={sidebarRows} />
        <div style={plotWrapStyle}>
          <Suspense
            fallback={
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', fontSize: 12, color: theme.textMuted }}>
                Загрузка…
              </div>
            }
          >
            <Plot series={[...series]} onHoverChange={setHover} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
