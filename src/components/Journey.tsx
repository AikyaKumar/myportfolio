import { useRef, useState } from 'react';
import { CHAPTERS, HUD } from '../data/story';
import { useScroll } from '../hooks/useScroll';
import { useInView } from '../hooks/useInView';
import { asset } from '../lib/asset';
import { Logo } from './Logo';
import type { Chapter } from '../types';

function ChapterCard({ c, i, passed, onOpen }: { c: Chapter; i: number; passed: boolean; onOpen: (id: string) => void }) {
  const [ref, seen] = useInView<HTMLElement>();
  const n = String(i + 1).padStart(2, '0');
  const hasMore = !!(c.ul || c.roles);
  return (
    <article ref={ref} id={`leg-${i + 1}`} className={`ch rv ${i % 2 ? 'r' : 'l'}${c.next ? ' next' : ''}${passed ? ' passed' : ''}${seen ? ' in' : ''}`} data-dot>
      <span className="dotn" aria-hidden="true">{n}</span>
      <div className="card ch-card">
        <div className="ch-top">
          <Logo file={c.logo} fallback={c.e} />
          <div>
            <p className="leg mono">Leg {n} · {c.leg} · {c.place}</p>
            <h3>{c.title}{c.badge && <span className="badge">{c.badge}</span>}</h3>
          </div>
        </div>
        <p className="sub2" style={{ margin: '-4px 0 10px' }}>{c.sub}</p>
        <p className="tx">{c.tx}</p>
        {c.stats && (
          <div className="ch-stats">
            {c.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}
          </div>
        )}
        {c.photo && (
          <div className="ch-photo"><img src={asset(c.photo)} alt="Aikya in a German town" loading="lazy" /></div>
        )}
        {hasMore && (
          <details open={c.open}>
            <summary>{c.roles ? 'What I did there' : 'The details'}</summary>
            {c.ul && <ul>{c.ul.map((t) => <li key={t}>{t}</li>)}</ul>}
            {c.roles?.map((r) => (
              <div className="role" key={r.role}>
                <h4>{r.role}{r.badge && <span className="badge">{r.badge}</span>}</h4>
                <p className="when">{r.date}</p>
                <p>{r.txt}</p>
                {r.go && (
                  <a className="lk" href={`#p-${r.go}`} onClick={(e) => { e.preventDefault(); onOpen(r.go!); }}>See the project →</a>
                )}
              </div>
            ))}
          </details>
        )}
        {c.cta && <p style={{ marginTop: 16 }}><a className="btn main sm" href="#contact">Open the gate →</a></p>}
      </div>
    </article>
  );
}

/** The career as a route: a plane flies down the line as you scroll, lighting up each stop. */
export function Journey({ onOpen }: { onOpen: (id: string) => void }) {
  const tl = useRef<HTMLDivElement>(null);
  const [y, setY] = useState(0);
  const [passedN, setPassedN] = useState(0);

  useScroll(() => {
    const el = tl.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const py = Math.max(0, Math.min(r.height, window.innerHeight * 0.55 - r.top));
    setY(py);
    let n = 0;
    el.querySelectorAll('.dotn').forEach((d) => {
      const b = d.getBoundingClientRect();
      if (b.top + b.height / 2 - r.top <= py) n++;
    });
    setPassedN(n);
  });

  const cur = Math.max(0, passedN - 1);
  return (
    <section id="journey">
      <div className="wrap">
        <p className="eyebrow">Leg 01 → 05 · The route so far</p>
        <h2>How a telecom engineer ended up forecasting <span className="acc">airline demand</span></h2>
        <p className="lead">
          Scroll to fly the route. Each stop is a chapter of my career: where I was, what I built, and what it taught me. Open any chapter for the details.
        </p>
        <div className="tl" ref={tl} aria-label="Career timeline">
          <div className="hud mono">Leg 0{cur + 1} / 0{CHAPTERS.length} · {HUD[cur]}</div>
          <div className="tl-fill" style={{ height: y }} />
          <div className="plane" style={{ top: y }} aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
          </div>
          {CHAPTERS.map((c, i) => <ChapterCard key={c.title} c={c} i={i} passed={i < passedN} onOpen={onOpen} />)}
        </div>
      </div>
    </section>
  );
}
