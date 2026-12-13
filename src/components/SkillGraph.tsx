import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { DOMAINS, KIT, SKILLS } from '../data/story';
import { ICON } from '../data/icons';
import { Chips } from './Chips';
import type { Project } from '../types';

interface N {
  id: string; t: 'dom' | 'skl' | 'prj'; label: string; r: number;
  x: number; y: number; vx: number; vy: number; nb: N[]; project?: Project;
}
interface E { a: N; b: N; l: number }

function build() {
  const nodes: N[] = [];
  const by: Record<string, N> = {};
  const add = (id: string, t: N['t'], label: string, r: number, project?: Project) => {
    const n: N = { id, t, label, r, x: 0, y: 0, vx: 0, vy: 0, nb: [], project };
    nodes.push(n); by[id] = n;
  };
  DOMAINS.forEach((d) => add('d:' + d.id, 'dom', d.n, 15));
  SKILLS.forEach((s) => add('s:' + s.id, 'skl', s.n, 13));
  projects.forEach((p) => add('p:' + p.id, 'prj', p.short, 9, p));
  nodes.forEach((n, i) => { n.x = 450 + Math.cos(i * 2.4) * (60 + i * 7); n.y = 270 + Math.sin(i * 2.4) * (50 + i * 5); });
  const edges: E[] = [];
  const link = (a: string, b: string, l: number) => { edges.push({ a: by[a], b: by[b], l }); by[a].nb.push(by[b]); by[b].nb.push(by[a]); };
  projects.forEach((p) => { link('p:' + p.id, 'd:' + p.dom, 1); p.sk.forEach((s) => link('p:' + p.id, 's:' + s, 1.1)); });
  return { nodes, edges };
}

/** The portfolio as a graph: domains and skills linked to projects, laid out by a small force simulation. */
export function SkillGraph({ onOpen }: { onOpen: (id: string) => void }) {
  const { nodes, edges } = useMemo(build, []);
  const svg = useRef<SVGSVGElement>(null);
  const [, redraw] = useReducer((x: number) => x + 1, 0);
  const [dims, setDims] = useState({ W: 900, H: 540 });
  const [sel, setSel] = useState<string | null>(null);
  const [hov, setHov] = useState<string | null>(null);
  const size = useRef(dims);
  const alpha = useRef(0);
  const raf = useRef(0);
  const drag = useRef<{ n: N; p0: [number, number]; moved: boolean } | null>(null);
  const started = useRef(false);

  function step() {
    const { W, H } = size.current;
    const k = Math.min(1, (W * H) / 486000), rep = 5200 * k + 1600, L = Math.max(70, 104 * Math.sqrt(k));
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy + 60, f = rep / d2, d = Math.sqrt(d2);
        dx = (dx / d) * f; dy = (dy / d) * f;
        a.vx += dx; a.vy += dy; b.vx -= dx; b.vy -= dy;
      }
    }
    edges.forEach((e) => {
      let dx = e.b.x - e.a.x, dy = e.b.y - e.a.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1, f = (d - L * e.l) * 0.03;
      dx = (dx / d) * f; dy = (dy / d) * f;
      e.a.vx += dx; e.a.vy += dy; e.b.vx -= dx; e.b.vy -= dy;
    });
    nodes.forEach((a) => {
      a.vx += (W / 2 - a.x) * 0.006; a.vy += (H / 2 - a.y) * 0.006;
      if (drag.current?.n === a) return;
      a.vx *= 0.78; a.vy *= 0.78;
      a.x += a.vx * alpha.current; a.y += a.vy * alpha.current;
      const mx = W < 620 ? 46 : a.r + 14;
      a.x = Math.max(mx, Math.min(W - mx, a.x));
      a.y = Math.max(a.r + 18, Math.min(H - a.r - 34, a.y));
    });
  }
  function loop() {
    step(); redraw();
    alpha.current *= 0.985;
    raf.current = alpha.current > 0.03 || drag.current ? requestAnimationFrame(loop) : 0;
  }
  function heat(a: number) {
    alpha.current = Math.max(alpha.current, a);
    if (!raf.current) raf.current = requestAnimationFrame(loop);
  }

  useEffect(() => {
    const el = svg.current!;
    const measure = () => {
      const W = el.clientWidth || 900, H = el.clientHeight || 540;
      if (W !== size.current.W || H !== size.current.H) { size.current = { W, H }; setDims({ W, H }); heat(0.7); }
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true; measure();
        for (let i = 0; i < 140; i++) { alpha.current = 1; step(); }
        alpha.current = 0.9; heat(0.9);
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pt = (e: React.PointerEvent): [number, number] => {
    const r = svg.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const activate = (n: N) => {
    if (n.t === 'prj') onOpen(n.project!.id);
    else setSel(sel === n.id ? null : n.id);
  };

  const fid = sel ?? hov;
  const focus = fid ? nodes.find((n) => n.id === fid)! : null;
  const set = focus ? [focus, ...focus.nb] : null;
  const dim = (n: N) => !!set && !set.includes(n);
  const narrow = dims.W < 620;
  const selected = sel ? nodes.find((n) => n.id === sel)! : null;

  return (
    <>
      <div className="graph-wrap">
        <div className="graph glass">
          <svg id="g" ref={svg} viewBox={`0 0 ${dims.W} ${dims.H}`} className={`${narrow ? 'narrow ' : ''}${drag.current ? 'drag' : ''}`}
            role="img" aria-label="Interactive graph linking domains and skills to projects">
            <g>
              {edges.map((e, i) => {
                const on = !!focus && (e.a === focus || e.b === focus);
                return <line key={i} className={`ge${on ? ' on' : focus ? ' dim' : ''}`} x1={e.a.x} y1={e.a.y} x2={e.b.x} y2={e.b.y} />;
              })}
            </g>
            <g>
              {nodes.map((n) => (
                <g key={n.id} transform={`translate(${n.x},${n.y})`} tabIndex={0} role="button"
                  aria-label={`${n.label} (${n.t === 'prj' ? 'project' : n.t === 'dom' ? 'domain' : 'skill'})`}
                  className={`gn ${n.t}${dim(n) ? ' dim' : ''}${sel === n.id ? ' sel' : ''}`}
                  onPointerDown={(e) => { drag.current = { n, p0: pt(e), moved: false }; e.currentTarget.setPointerCapture(e.pointerId); heat(0.5); e.preventDefault(); }}
                  onPointerMove={(e) => {
                    const d = drag.current; if (!d || d.n !== n) return;
                    const p = pt(e);
                    if (Math.abs(p[0] - d.p0[0]) + Math.abs(p[1] - d.p0[1]) > 5) d.moved = true;
                    n.x = p[0]; n.y = p[1]; n.vx = n.vy = 0; heat(0.4);
                  }}
                  onPointerUp={() => { const d = drag.current; if (!d || d.n !== n) return; drag.current = null; if (!d.moved) activate(n); else heat(0.2); }}
                  onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !drag.current) setHov(n.id); }}
                  onPointerLeave={() => { if (!drag.current) setHov(null); }}
                  onFocus={() => setHov(n.id)} onBlur={() => setHov(null)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(n); } }}>
                  <circle r={n.r} />
                </g>
              ))}
            </g>
            <g>
              {nodes.map((n) => (
                <text key={n.id} x={n.x} y={n.y + n.r + 14}
                  className={`gl${n.t === 'prj' ? '' : ' hub'}${dim(n) ? ' dim' : ''}${set && !dim(n) ? ' show' : ''}`}>{n.label}</text>
              ))}
            </g>
          </svg>
          <div className="legend">
            <span><i style={{ background: 'var(--accent2)' }} />Domain</span>
            <span><i style={{ background: 'var(--sky)' }} />Skill</span>
            <span><i style={{ border: '2px solid var(--accent2)' }} />Project</span>
          </div>
        </div>
        <aside className="ginfo glass" aria-live="polite">
          {!selected && (
            <>
              <h3>Explore the network</h3>
              <p>{projects.length} projects, {DOMAINS.length} domains and {SKILLS.length} skill areas. Click a gold domain or blue skill to see what connects to it.</p>
              <p style={{ color: 'var(--muted)', fontSize: 14 }}>Tip: drag any node. Projects open as full case studies.</p>
            </>
          )}
          {selected && <HubInfo n={selected} onOpen={onOpen} />}
        </aside>
      </div>
      <div className="kit">
        {KIT.map(([name, c, tools]) => (
          <div key={name} className={`kg c${c}`}>
            <h3><i>0{c}</i>{name}</h3>
            <div className="kc">
              {tools.map((t) => (
                <span key={t}><i className="ki" dangerouslySetInnerHTML={{ __html: ICON[t] ?? '' }} />{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function HubInfo({ n, onOpen }: { n: N; onOpen: (id: string) => void }) {
  const ps = n.nb.filter((m) => m.t === 'prj').map((m) => m.project!);
  const tools = Array.from(new Set(ps.flatMap((p) => p.ch)));
  return (
    <>
      <h3>{n.label}</h3>
      <p>{ps.length} {ps.length === 1 ? 'project uses' : 'projects use'} this {n.t === 'dom' ? 'domain' : 'skill'}.</p>
      <ul>
        {ps.map((p) => (
          <li key={p.id}><button type="button" onClick={() => onOpen(p.id)}>{p.short} <span style={{ color: 'var(--muted)' }}>· {p.big}</span></button></li>
        ))}
      </ul>
      <Chips tools={tools} />
    </>
  );
}
