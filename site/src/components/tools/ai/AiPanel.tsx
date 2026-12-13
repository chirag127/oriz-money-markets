import { lazy, Suspense } from 'react';
import type { AiExplainProps } from './AiExplain';

// oz-ai and ai-settings load only when the panel mounts, outside the first-load bundle.
const AiExplain = lazy(() => import('./AiExplain'));

export function AiPanel(props: AiExplainProps) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading the AI panel…</p>}>
      <AiExplain {...props} />
    </Suspense>
  );
}
