import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { sampleSeries } from '@/data/sampleData';
import { theme } from '@/theme';

const Graph = lazy(() => import('@/components/Graph').then((m) => ({ default: m.Graph })));

function Skeleton() {
  return (
    <div
      className="flex h-[300px] w-full max-w-[800px] items-center justify-center text-sm"
      style={{
        background: theme.bg,
        border: `1px solid ${theme.border}`,
        borderRadius: 2,
        color: theme.textMuted,
      }}
    >
      Загрузка…
    </div>
  );
}

export default function App() {
  return (
    <main
      className="flex min-h-screen items-center justify-center p-6"
      style={{ background: theme.bg }}
    >
      <ErrorBoundary>
        <Suspense fallback={<Skeleton />}>
          <Graph series={sampleSeries} />
        </Suspense>
      </ErrorBoundary>
    </main>
  );
}
