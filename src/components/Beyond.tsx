import { useEffect, useRef, useState } from 'react';
import { DUOLINGO, LINKS, SATURN_FACTS } from '../data/story';
import { asset } from '../lib/asset';

/** Tap-for-a-fact Saturn. */
function Stargazing() {
  const [i, setI] = useState(0);
  const next = () => setI((i + 1) % SATURN_FACTS.length);
  return (
    <div className="sat">
      <svg viewBox="0 0 100 100" role="button" tabIndex={0} aria-label="Saturn. Click for a fact" onClick={next}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } }}>
        <defs>
          <radialGradient id="sg" cx="35%" cy="30%">
            <stop offset="0" stopColor="#fff3b0" /><stop offset=".55" stopColor="#e6c36a" /><stop offset="1" stopColor="#b07a1e" />
          </radialGradient>
        </defs>
        <g className="rg">
          <g transform="rotate(-18 50 50)">
            <ellipse cx="50" cy="50" rx="46" ry="13" fill="none" stroke="#e6c36a" strokeWidth="3" opacity=".55" />
            <circle cx="50" cy="50" r="24" fill="url(#sg)" />
            <path d="M4 50 A46 13 0 0 0 96 50" fill="none" stroke="#e6c36a" strokeWidth="3.2" opacity=".95" />
          </g>
        </g>
      </svg>
      <div><h3>🔭 Stargazing and painting</h3><p>{SATURN_FACTS[i]}</p></div>
    </div>
  );
}

/** A small canvas that paints glowing strokes which fade away. */
function PaintTheSky() {
  const box = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = cv.current!, g = canvas.getContext('2d')!, holder = box.current!;
    let W = 0, H = 0, down = false, last: [number, number] | null = null, idle = 0, running = false;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = holder.clientWidth; H = holder.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const col = () => (document.documentElement.getAttribute('data-theme') === 'gold' ? '201,140,20' : '156,194,255');
    const dot = (x: number, y: number) => {
      g.globalCompositeOperation = 'source-over';
      const q = g.createRadialGradient(x, y, 0, x, y, 15);
      q.addColorStop(0, `rgba(${col()},.95)`); q.addColorStop(1, `rgba(${col()},0)`);
      g.fillStyle = q; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill();
    };
    const tick = () => {
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(0, 0, W, H);
      idle++;
      if (idle < 260 || down) requestAnimationFrame(tick); else { running = false; g.clearRect(0, 0, W, H); }
    };
    const go = () => { idle = 0; if (!running) { running = true; requestAnimationFrame(tick); } };
    const pos = (e: PointerEvent): [number, number] => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const draw = (e: PointerEvent) => {
      const p = pos(e);
      if (last) {
        const n = Math.ceil(Math.hypot(p[0] - last[0], p[1] - last[1]) / 6);
        for (let i = 1; i <= n; i++) dot(last[0] + ((p[0] - last[0]) * i) / n, last[1] + ((p[1] - last[1]) * i) / n);
      } else dot(p[0], p[1]);
      last = p; go();
    };
    const onDown = (e: PointerEvent) => { down = true; last = null; canvas.setPointerCapture(e.pointerId); draw(e); };
    const onMove = (e: PointerEvent) => { if (down || e.pointerType === 'mouse') draw(e); };
    const onUp = () => { down = false; last = null; };
    size();
    window.addEventListener('resize', size);
    canvas.addEventListener('pointerdown', onDown); canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp); canvas.addEventListener('pointerleave', () => { last = null; });
    return () => {
      window.removeEventListener('resize', size);
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp);
    };
  }, []);
  return (
    <div className="paint" ref={box}><span>Paint the sky: drag here</span><canvas ref={cv} /></div>
  );
}

/** Duolingo numbers: tries your Worker (DUOLINGO.api), then Duolingo itself, then shows the saved snapshot. */
function useDuolingo() {
  const [d, setD] = useState<{ xp: number; streak: number }>(DUOLINGO.fallback);
  useEffect(() => {
    const parse = (j: any) => {
      if (!j || j.error) throw new Error('bad');
      if (j.users?.[0]) {
        const u = j.users[0], de = (u.courses || []).find((c: any) => c.learningLanguage === 'de');
        return { xp: de ? de.xp : u.totalXp, streak: u.streak };
      }
      return { xp: j.german_xp ?? j.total_xp, streak: j.streak };
    };
    const get = (url: string) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject())).then(parse);
    const direct = `https://www.duolingo.com/2017-06-30/users?username=${encodeURIComponent(DUOLINGO.user)}&fields=streak,totalXp,courses`;
    (DUOLINGO.api ? get(DUOLINGO.api).catch(() => get(direct)) : get(direct)).then(setD).catch(() => {});
  }, []);
  return d;
}

export function Beyond({ onOpen }: { onOpen: (id: string) => void }) {
  const duo = useDuolingo();
  return (
    <section id="beyond">
      <div className="wrap">
        <p className="eyebrow">Off the clock</p>
        <h2>Look up: space, healthcare and <span className="acc">a lot of German</span></h2>
        <p className="lead">What I do when the laptop is closed, and why it makes me better at the job.</p>
        <div className="beyond">
          <div className="polas">
            <figure className="pola p1"><img src={asset('autumn.jpeg')} alt="Aikya walking among autumn trees" loading="lazy" /><figcaption>Autumn walks</figcaption></figure>
            <figure className="pola p2"><img src={asset('about.jpeg')} alt="Aikya in a sunlit German town square" loading="lazy" /><figcaption>Exploring Germany</figcaption></figure>
          </div>
          <div className="bgrid">
            <div className="card bc">
              <h3>🚀 NASA Space Apps</h3>
              <p>Took part in 2025 and 2026. In 2026 our team built FELICIA and earned NASA’s “Galactic Problem Solver” certificate.</p>
              <div className="chips"><span>Hackathon</span><span>Space data</span></div>
              <p style={{ marginTop: 12 }}>
                <button className="lk" type="button" style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0 }} onClick={() => onOpen('felicia')}>Open the FELICIA case study →</button>
              </p>
            </div>
            <div className="card bc">
              <h3>🏥 Healthcare hackathon, Pristina</h3>
              <p>My team built iSpace, a shared 3D space for healthcare and education, with nurses, doctors and IT specialists.</p>
              <div className="chips"><span>Healthcare</span><span>3D</span><span>Teamwork</span></div>
            </div>
            <div className="card bc wide"><Stargazing /><PaintTheSky /></div>
            <div className="card bc wide duo">
              <h3><span className="flame">🔥</span> Learning German on Duolingo</h3>
              <p>Ich lerne Deutsch, weil ich es liebe. A little every day, and the streak shows it.</p>
              <div className="stats">
                <div><b className="v">{duo.xp.toLocaleString('en-US')}</b><span>German XP</span></div>
                <div><b className="v">{duo.streak}</b><span>day streak</span></div>
              </div>
              <a className="lk" href={LINKS.duolingo} target="_blank" rel="noopener noreferrer">View profile ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
