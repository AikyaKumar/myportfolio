import { useMemo, useState } from 'react';
import { projects } from '../data/projects';
import { DOMAINS, SKILLS } from '../data/story';
import { useInView } from '../hooks/useInView';
import { DepthChart } from './DepthChart';
import type { DomainId, Project, SkillId } from '../types';

const domainBy = Object.fromEntries(DOMAINS.map((d) => [d.id, d]));

function Card({ p, i, hidden, onOpen }: { p: Project; i: number; hidden: boolean; onOpen: (id: string) => void }) {
  const [ref, seen] = useInView<HTMLButtonElement>();
  const d = domainBy[p.dom];
  return (
    <button
      ref={ref}
      type="button"
      hidden={hidden}
      className={`pcard glass rv${p.flagship ? ' big' : ''}${seen ? ' in' : ''}`}
      style={{ transitionDelay: `${(i % 3) * 70}ms` }}
      onClick={() => onOpen(p.id)}
    >
      <div className="top"><span className="dm">{d.n}</span><span className="em" aria-hidden="true">{d.e}</span></div>
      {p.flagship && <span className="flag">FLAGSHIP</span>}
      <div className="metric"><b>{p.big}</b><span>{p.bl}</span></div>
      <div className="bd">
        <h4>{p.n}</h4>
        <p className="d">{p.d}</p>
        {p.flagship && <div className="strip" style={{ padding: '10px 0 0' }}>{p.flow.map((f) => <span key={f.n}>{f.n}</span>)}</div>}
        <span className="go">Open case study</span>
      </div>
    </button>
  );
}

export function Projects({ onOpen }: { onOpen: (id: string) => void }) {
  const [fd, setFd] = useState<DomainId | 'all'>('all');
  const [fs, setFs] = useState<SkillId | 'all'>('all');

  const has = (d: DomainId | 'all', s: SkillId | 'all') =>
    projects.some((p) => (d === 'all' || p.dom === d) && (s === 'all' || p.sk.includes(s)));
  const match = (p: Project) => (fd === 'all' || p.dom === fd) && (fs === 'all' || p.sk.includes(fs));
  const [view, setView] = useState<'depth' | 'cards'>('depth');
  const count = useMemo(() => projects.filter(match).length, [fd, fs]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="work">
      <div className="wrap">
        <p className="eyebrow">Mission log</p>
        <h2>I don’t stop at the surface: <span className="acc">{projects.length} missions</span></h2>
        <p className="lead">Each column is a project, drilled from raw data down to result. One block is one concrete thing I did. Pick a column and follow it down.</p>
        <div className="filters">
          <div className="frow">
            <b>Domain</b>
            <div>
              <button type="button" className={`pill${fd === 'all' ? ' on' : ''}`} data-k="d" data-id="all" style={{ ['--a' as string]: '#14213d' }} onClick={() => setFd('all')}>All domains</button>
              {DOMAINS.map((d) => (
                <button key={d.id} type="button" className={`pill${fd === d.id ? ' on' : ''}`} data-k="d" data-id={d.id}
                  disabled={fd !== d.id && !has(d.id, fs)} onClick={() => setFd(fd === d.id ? 'all' : d.id)}>
                  {d.e} {d.n}
                </button>
              ))}
            </div>
          </div>
          <div className="frow">
            <b>Skill</b>
            <div>
              <button type="button" className={`pill${fs === 'all' ? ' on' : ''}`} data-k="s" data-id="all" style={{ ['--a' as string]: '#14213d' }} onClick={() => setFs('all')}>All skills</button>
              {SKILLS.map((s) => (
                <button key={s.id} type="button" className={`pill${fs === s.id ? ' on' : ''}`} data-k="s" data-id={s.id}
                  disabled={fs !== s.id && !has(fd, s.id)} onClick={() => setFs(fs === s.id ? 'all' : s.id)}>
                  {s.n}
                </button>
              ))}
            </div>
          </div>
          <p id="fcount">{count} {count === 1 ? 'mission' : 'missions'}{fd !== 'all' || fs !== 'all' ? ' match your filters' : ''}</p>
        </div>
        <div className="vswitch" role="group" aria-label="Choose a view">
          <button type="button" aria-pressed={view === 'depth'} onClick={() => setView('depth')}>Depth view</button>
          <button type="button" aria-pressed={view === 'cards'} onClick={() => setView('cards')}>Cards</button>
        </div>
        {view === 'depth' ? <DepthChart match={match} onOpen={onOpen} /> : (
          <div className="pgrid">
            {projects.map((p, i) => <Card key={p.id} p={p} i={i} hidden={!match(p)} onOpen={onOpen} />)}
          </div>
        )}
      </div>
    </section>
  );
}
