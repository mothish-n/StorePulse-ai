import { startTransition, useEffect, useState } from 'react';

/**
 * Loads a module after the first paint and renders it as a transition, so React
 * can yield to input while it works. Restores deep links such as /#pricing.
 * `load` must be a stable function defined outside the component.
 */
export function useDeferredModule<T>(load: () => Promise<T>) {
  const [loaded, setLoaded] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    load().then(
      (module) => !cancelled && startTransition(() => setLoaded(() => module)),
      () => !cancelled && setFailed(true),
    );
    return () => {
      cancelled = true;
    };
  }, [load]);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (loaded && id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, [loaded]);

  return { loaded, failed };
}
