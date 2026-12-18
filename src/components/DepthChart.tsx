import { useState } from 'react';
import { projects } from '../data/projects';
import { DOMAINS } from '../data/story';
import { useInView } from '../hooks/useInView';
import type { Project } from '../types';

const domainBy = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));
const items = (p: Project) => p.flow.flatMap((f) => f.c);
const clean = (c: string) => c.replace(/^!/, '');

interface Props { match: (p: Project) => boolean; onOpen: (id: string) => void }

/** Every project as a drill core: one block per documented step, plus a readable descent of the chosen one. */
export function DepthChart({ match, onOpen }: Props) {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [pick, setPick] = useState(projects[0].id);
  const shown = projects.filter(match);
  const p = shown.find((x) => x.id === pick) ?? shown[0];
  if (!p) return null;
  const step = (n: number) => setPick(shown[(shown.indexOf(p) + n + shown.length) % shown.length].id);

  return (
    <div className="depth">
      <div ref={ref} className={`cores glass${seen ? ' in' : ''}`}>
        <div className="shafts">
          {projects.map((x, i) => (
            <button key={x.id} type="button" className={`shaft${x.id === p.id ? ' on' : ''}`} disabled={!match(x)}
              aria-pressed={x.id === p.id} aria-label={`${x.n}, ${items(x).length} steps`} onClick={() => setPick(x.id)}>
              <span className="nm"><i aria-hidden="true">{domainBy[x.dom].e}</i>{x.short}</span>
              <span className="core" style={{ transitionDelay: `${i * 50}ms` }}>
                {x.flow.map((f, k) => (
                  <span key={f.n} className={`layer l${k}`}>
                    {f.c.map((c) => <span key={c} className={c.startsWith('!') ? 'gem' : undefined} />)}
                  </span>
                ))}
              </span>
              <span className="cnt">{items(x).length}</span>
            </button>
          ))}
        </div>
        <p className="key"><span><i className="l0" />start</span><span><i className="l1" /><i className="l2" />deeper</span><span><i className="l3" />delivery</span><span><i className="gem" />key result</span></p>
      </div>

      <article className="dive glass" key={p.id} aria-live="polite">
        <div className="story">
          <p className="meta">{domainBy[p.dom].e} {p.tag}</p>
          <h3>{p.n}</h3>
          <div className="hnum"><b>{p.big}</b><span>{p.bl}</span></div>
          <h4>Where I dug deeper</h4>
          <p className="dig">{p.dig}</p>
          <button type="button" className="btn main sm" onClick={() => onOpen(p.id)}>Open case study</button>
          <div className="nav2">
            <button type="button" onClick={() => step(-1)}>← Previous</button>
            <button type="button" onClick={() => step(1)}>Next →</button>
          </div>
        </div>
        <ol className="descent">
          {p.flow.map((f, k) => (
            <li key={f.n} className={`l${k}`} style={{ animationDelay: `${k * 140}ms` }}>
              <b>{f.n}</b>
              <div>{f.c.map((c) => <span key={c} className={c.startsWith('!') ? 'gem' : undefined}>{clean(c)}</span>)}</div>
            </li>
          ))}
        </ol>
      </article>
    </div>
  );
}
