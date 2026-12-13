import { useEffect } from 'react';

/** Calls `fn` on scroll and resize (at most once per frame) and once on mount. */
export function useScroll(fn: () => void) {
  useEffect(() => {
    let queued = false;
    const run = () => {
      queued = false;
      fn();
    };
    const req = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(run);
      }
    };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    run();
    return () => {
      window.removeEventListener('scroll', req);
      window.removeEventListener('resize', req);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
