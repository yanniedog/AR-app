import { useCallback, useMemo, useState } from 'react';
import { usePerformanceAuditSurface } from './usePerformanceAuditReadiness';

const routeEntryMarker = () => undefined;

export function useAuditStaticRoute({ action, route, surface, available = true }: {
  action: 'about.open' | 'notices.open' | 'calculation-receipt.open' | 'archive.index.open' | 'archive.detail.open';
  available?: boolean;
  route: string;
  surface: string;
}) {
  const [contentMeasured, setContentMeasured] = useState(false);
  const actions = useMemo(() => ({ [action]: routeEntryMarker }), [action]);
  const ready = contentMeasured && available;
  usePerformanceAuditSurface({
    id: surface,
    routeKey: route,
    renderRevision: surface,
    actions,
    probes: [{
      id: `${surface}.content`,
      kind: 'data',
      status: ready ? 'ready' : 'pending',
      expectedCount: 1,
      actualCount: Number(ready),
    }, {
      id: `${surface}.layout`,
      kind: 'layout',
      status: ready ? 'ready' : 'pending',
      layoutMeasured: ready,
    }],
  });
  return useCallback((width: number, height: number) => setContentMeasured(width > 0 && height > 0), []);
}
