import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { DOMAINS, SKILLS } from '../data/story';
import { prefersReducedMotion } from '../hooks/useReducedMotion';
import { Chips } from './Chips';

const skillName = Object.fromEntries(SKILLS.map((s) => [s.id, s.n]));
const domainBy = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));

interface Props { id: string | null; onClose: () => void; onNav: (id: string) => void }

/** Case-study pop-up: the story, the numbers and an animated walk through the pipeline. */
export function ProjectDialog({ id, onClose, onNav }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const [run, setRun] = useState(0);
  const p = projects.find((x) => x.id === id) ?? null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) d.showModal();
    if (!p && d.open) d.close();
    document.documentElement.style.overflow = p ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [p]);

  /* light the pipeline steps one after another */
  useEffect(() => {
    if (!p) return;
    scroller.current?.scrollTo(0, 0);
    setLit(0);
    const timers = p.flow.map((_, k) => window.setTimeout(() => setLit(k + 1), prefersReducedMotion() ? 0 : 350 + k * 520));
    return () => timers.forEach(clearTimeout);
  }, [p, run]);

  const idx = p ? projects.indexOf(p) : 0;
  const step = (n: number) => onNav(projects[(idx + n + projects.length) % projects.length].id);

  return (
    <dialog ref={ref} id="dlg" aria-labelledby="dlg-t" onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      {p && (
        <div className="dl" ref={scroller}>
          <button className="x" type="button" aria-label="Close" onClick={onClose}>✕</button>
          <p className="meta">{domainBy[p.dom].e} {domainBy[p.dom].n} · {p.tag}</p>
          <h3 id="dlg-t">{p.n}</h3>
          <div className="row">
            <p style={{ color: 'var(--lead)' }}>{p.d}</p>
            <div className="big"><b>{p.big}</b><span>{p.bl}</span></div>
          </div>
          <h5>What came out of it</h5>
          <ul>{p.hl.map((h) => <li key={h}>{h}</li>)}</ul>
          <h5>How it flows <button type="button" onClick={() => setRun(run + 1)}>↻ Replay</button></h5>
          <div className="steps">
            {p.flow.map((f, k) => (
              <div key={f.n} className={`st${k < lit ? ' lit' : ''}`} onClick={() => setLit(k + 1)}>
                <span className="n">{k + 1}</span>
                <b>{f.n}</b>
                <div className="fc">
                  {f.c.map((c) => c.startsWith('!') ? <span key={c} className="hi">{c.slice(1)}</span> : <span key={c}>{c}</span>)}
                </div>
              </div>
            ))}
          </div>
          <h5>Stack</h5>
          <Chips skills={p.sk.map((s) => skillName[s])} tools={p.ch} />
          <div className="foot">
            <a className="btn main sm" href={p.link.href}
              {...(p.link.href.startsWith('#') ? { onClick: onClose } : { target: '_blank', rel: 'noopener' })}>
              {p.link.label}{p.link.href.startsWith('#') ? '' : ' ↗'}
            </a>
            <div className="nav2">
              <button type="button" onClick={() => step(-1)}>← Previous</button>
              <button type="button" onClick={() => step(1)}>Next →</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
