import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

interface Stat { to: number; pre?: string; suf?: string; dec?: number; label: string }
const STATS: Stat[] = [
  { to: 300, pre: '~', suf: 'M', label: 'airline booking records classified in production' },
  { to: 60, pre: 'up to ', suf: '%', label: 'lower compute cost per pipeline run' },
  { to: 0.846, dec: 3, label: 'R² on a held-out season, incl. unseen airports' },
  { to: 3000, suf: '+', label: 'locations monitored at 99.9% availability' },
];

function Counter({ s }: { s: Stat }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.6);
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (prefersReducedMotion()) { setV(s.to); return; }
    let t0 = 0, raf = 0;
    const f = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / 1400);
      setV(s.to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [seen, s.to]);
  const shown = s.dec ? v.toFixed(s.dec) : Math.round(v).toLocaleString('en-US');
  return (
    <div ref={ref} className={`num glass rv${seen ? ' in' : ''}`}>
      <b>{(s.pre ?? '') + shown + (s.suf ?? '')}</b>
      <span>{s.label}</span>
    </div>
  );
}

export function Numbers() {
  return (
    <section className="numbers" aria-label="Impact in numbers">
      <div className="wrap">
        <div className="nums">{STATS.map((s) => <Counter key={s.label} s={s} />)}</div>
      </div>
    </section>
  );
}
