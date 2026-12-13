import { lazy, Suspense } from 'react';
import type { SeriesChartProps } from './SeriesChart';

const SeriesChart = lazy(() => import('./SeriesChart'));

export function LazySeriesChart(props: SeriesChartProps) {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-lg bg-muted" aria-hidden="true" />}>
      <SeriesChart {...props} />
    </Suspense>
  );
}
