import { useState } from 'react';
import { HABITS } from '../data/story';
import { useInView } from '../hooks/useInView';

function Tile({ h, i, onOpen }: { h: (typeof HABITS)[number]; i: number; onOpen: (id: string) => void }) {
  const [on, setOn] = useState(false);
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`tile rv${on ? ' on' : ''}${seen ? ' in' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={on}
      style={{ transitionDelay: `${(i % 3) * 90}ms` }}
      onClick={() => setOn(!on)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(!on); } }}
    >
      <div className="face front glass">
        <div><p className="k mono">{h.k}</p><h3>{h.t}</h3></div>
        <p className="hint">Tap for the proof ↻</p>
      </div>
      <div className="face back glass">
        <div><p className="k mono">The proof</p><p>{h.p}</p></div>
        <a className="lk" href={`#p-${h.go}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); onOpen(h.go); }}>Open the case study →</a>
      </div>
    </div>
  );
}

export function Habits({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="how">
      <div className="wrap">
        <p className="eyebrow">Flight rules</p>
        <h2>Six habits you'll notice <span className="acc">in my first week</span></h2>
        <p className="lead">Tap a card to flip it and see the proof behind each habit.</p>
        <div className="tiles">{HABITS.map((h, i) => <Tile key={h.t} h={h} i={i} onOpen={onOpen} />)}</div>
      </div>
    </section>
  );
}
