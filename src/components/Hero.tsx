import { useEffect, useState } from 'react';
import { HEADLINE_WORDS, LENSES } from '../data/story';
import { asset } from '../lib/asset';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

/** Types the rotating phrase in the headline, one word at a time. */
function useTypewriter(words: string[]) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0, j = 0, del = false;
    let t: number;
    const tick = () => {
      const w = words[i];
      if (!del) {
        setText(w.slice(0, ++j));
        if (j === w.length) { del = true; t = window.setTimeout(tick, 1700); return; }
        t = window.setTimeout(tick, 70);
      } else {
        setText(w.slice(0, --j));
        if (j === 0) { del = false; i = (i + 1) % words.length; t = window.setTimeout(tick, 350); return; }
        t = window.setTimeout(tick, 30);
      }
    };
    t = window.setTimeout(tick, 1200);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function LensSwitcher({ onOpen }: { onOpen: (id: string) => void }) {
  const [i, setI] = useState(0);
  const l = LENSES[i];
  return (
    <div className="lens">
      <p className="lens-q">Read my portfolio as a…</p>
      <div className="lens-tabs" role="tablist" aria-label="Choose how to read this portfolio">
        {LENSES.map((x, k) => (
          <button key={x.id} type="button" role="tab" id={`lt-${x.id}`} aria-selected={k === i} onClick={() => setI(k)}>
            {x.n}
          </button>
        ))}
      </div>
      <div key={l.id} className="lens-panel glass swap" role="tabpanel" aria-labelledby={`lt-${l.id}`} aria-live="polite">
        <h3>{l.t}</h3>
        <div className="lens-grid">
          {l.i.map(([v, label]) => (
            <div key={v}>
              <b>{v}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 12 }}>
          {l.go.open ? (
            <a className="lk" href={`#p-${l.go.open}`} onClick={(e) => { e.preventDefault(); onOpen(l.go.open!); }}>
              {l.go.label} →
            </a>
          ) : (
            <a className="lk" href={l.go.href!.startsWith('assets/') ? asset(l.go.href!.slice(7)) : l.go.href}>
              {l.go.label} →
            </a>
          )}
        </p>
      </div>
    </div>
  );
}

export function Hero({ onOpen }: { onOpen: (id: string) => void }) {
  const word = useTypewriter(HEADLINE_WORDS);
  const [imgOk, setImgOk] = useState(true);
  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hi mono">Flight log · Data Scientist · Applied ML &amp; MLOps</p>
          <h1>
            I turn <span className="rot">{word}</span> into production AI.
          </h1>
          <p className="sub">
            Graph learning, GenAI and production MLOps for aviation, space and life sciences. From 3,000+ restaurant locations to ~300M
            airline bookings, with up to 60% less compute.
          </p>
          <LensSwitcher onOpen={onOpen} />
          <a className="btn main" href="#work">Explore projects</a>
          <a className="btn" href={asset('resume.pdf')}>Download resume</a>
          <a className="btn" href="#contact">Contact me</a>
          <br />
          <span className="tag"><span className="dot" />Open to full-time roles · Available immediately</span>
        </div>
        <div className="porthole">
          <div className="win">
            AK
            {imgOk && <img src={asset('hero.jpeg')} alt="Portrait of Aikya Sira Kumar" fetchPriority="high" onError={() => setImgOk(false)} />}
          </div>
          <span className="fl f1 glass"><b>R² 0.846</b>unseen airports</span>
          <span className="fl f2 glass"><b>~300M</b>booking records</span>
          <span className="fl f3 glass"><b>−60%</b>compute cost</span>
        </div>
      </div>
      <a className="scrollcue" href="#journey">Scroll to fly the route</a>
    </header>
  );
}
