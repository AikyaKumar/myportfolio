import { useEffect, useRef, useState } from 'react';
import { DUOLINGO, LINKS, SATURN_FACTS } from '../data/story';
import { asset } from '../lib/asset';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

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

const PALETTE: [string, string][] = [['Stardust', '#ffd76a'], ['Nebula', '#b79cff'], ['Venus', '#ff9ec4'], ['Aurora', '#7fe3ff']];

/**
 * A tiny night-sky studio. The scene (twinkling stars, Saturn, Venus, hills, shooting stars) is always alive;
 * visitors can paint glowing strokes, connect stars into a constellation, or let a spiral galaxy draw itself.
 */
function SkyStudio() {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLCanvasElement>(null);
  const ink = useRef<HTMLCanvasElement>(null);
  const api = useRef({ clear: () => {}, surprise: () => {} });
  const [color, setColor] = useState(0);
  const [mode, setMode] = useState<'paint' | 'stars'>('paint');
  const [touched, setTouched] = useState(false);
  const [count, setCount] = useState(0);
  const cur = useRef({ color, mode });
  cur.current = { color, mode };

  useEffect(() => {
    const holder = box.current!, S = scene.current!, I = ink.current!;
    const s = S.getContext('2d')!, g = I.getContext('2d')!;
    const still = prefersReducedMotion();
    let W = 0, H = 0, raf = 0, visible = false, down = false, prev: [number, number] | null = null, n = 0, spiralRaf = 0;
    let stars: { x: number; y: number; r: number; p: number; v: number }[] = [];
    let shoot: { x: number; y: number; vx: number; vy: number; life: number } | null = null, nextShoot = 2500;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const keep = document.createElement('canvas');
      keep.width = I.width; keep.height = I.height;
      if (I.width) keep.getContext('2d')!.drawImage(I, 0, 0);
      W = holder.clientWidth; H = holder.clientHeight;
      [S, I].forEach((c) => { c.width = W * dpr; c.height = H * dpr; });
      s.setTransform(dpr, 0, 0, dpr, 0, 0); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (keep.width) g.drawImage(keep, 0, 0, W, H);
      stars = Array.from({ length: Math.round((W * H) / 2400) }, () => ({ x: Math.random() * W, y: Math.random() * H * 0.78, r: Math.random() * 1.3 + 0.3, p: Math.random() * 6.3, v: 0.6 + Math.random() * 1.6 }));
      draw(performance.now());
    };

    const hill = (base: number, amp: number, f: number, ph: number, fill: string) => {
      s.fillStyle = fill; s.beginPath(); s.moveTo(0, H);
      for (let x = 0; x <= W; x += 6) s.lineTo(x, H * base + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.3 + ph) * amp * 0.35);
      s.lineTo(W, H); s.closePath(); s.fill();
    };
    const glow = (x: number, y: number, r: number, c: string) => {
      const q = s.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, c); q.addColorStop(1, 'rgba(255,255,255,0)');
      s.fillStyle = q; s.beginPath(); s.arc(x, y, r, 0, 7); s.fill();
    };

    function draw(t: number) {
      const bgG = s.createLinearGradient(0, 0, 0, H);
      bgG.addColorStop(0, '#070a22'); bgG.addColorStop(0.55, '#1d1a52'); bgG.addColorStop(0.85, '#5a2d73'); bgG.addColorStop(1, '#b8587a');
      s.fillStyle = bgG; s.fillRect(0, 0, W, H);
      stars.forEach((st) => {
        s.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t / 700 * st.v + st.p));
        s.fillStyle = '#fff'; s.beginPath(); s.arc(st.x, st.y, st.r, 0, 7); s.fill();
      });
      s.globalAlpha = 1;
      /* Venus */
      const vx = W * 0.8, vy = H * 0.24, pulse = 1 + 0.08 * Math.sin(t / 900);
      glow(vx, vy, 26 * pulse, 'rgba(255,236,200,.75)');
      s.fillStyle = '#fff'; s.beginPath(); s.arc(vx, vy, 3.6, 0, 7); s.fill();
      s.fillStyle = 'rgba(255,255,255,.6)'; s.font = '12px "IBM Plex Sans",sans-serif'; s.textAlign = 'center'; s.fillText('Venus', vx, vy + 24);
      /* Saturn */
      const sx = W * 0.17, sy = H * 0.34;
      s.save(); s.translate(sx, sy); s.rotate(-0.35);
      s.strokeStyle = 'rgba(230,195,106,.55)'; s.lineWidth = 2.6; s.beginPath(); s.ellipse(0, 0, 25, 7, 0, 0, 7); s.stroke();
      const pg = s.createRadialGradient(-4, -4, 1, 0, 0, 13); pg.addColorStop(0, '#fff3b0'); pg.addColorStop(0.6, '#e6c36a'); pg.addColorStop(1, '#b07a1e');
      s.fillStyle = pg; s.beginPath(); s.arc(0, 0, 11, 0, 7); s.fill();
      s.strokeStyle = 'rgba(230,195,106,.95)'; s.beginPath(); s.ellipse(0, 0, 25, 7, 0, 0, Math.PI); s.stroke();
      s.restore();
      s.fillStyle = 'rgba(255,255,255,.6)'; s.fillText('Saturn', sx, sy + 28);
      /* hills with a few lit windows */
      hill(0.8, H * 0.05, 0.012, 1.2, '#2a1747');
      hill(0.9, H * 0.04, 0.017, 4, '#120c2c');
      s.fillStyle = 'rgba(255,214,120,.9)';
      [[0.3, 0.88], [0.34, 0.9], [0.62, 0.92], [0.7, 0.89]].forEach(([fx, fy]) => s.fillRect(W * fx, H * fy, 2.5, 2.5));
      /* shooting star */
      if (!still) {
        if (!shoot && t > nextShoot) shoot = { x: Math.random() * W * 0.6 + W * 0.3, y: Math.random() * H * 0.25, vx: -3.2, vy: 1.6, life: 0 };
        if (shoot) {
          const q = s.createLinearGradient(shoot.x, shoot.y, shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14);
          q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)');
          s.strokeStyle = q; s.lineWidth = 1.8; s.beginPath(); s.moveTo(shoot.x, shoot.y); s.lineTo(shoot.x - shoot.vx * 14, shoot.y - shoot.vy * 14); s.stroke();
          shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.life++;
          if (shoot.life > 60) { shoot = null; nextShoot = t + 4000 + Math.random() * 5000; }
        }
      }
    }
    const frame = (t: number) => { draw(t); raf = visible && !still ? requestAnimationFrame(frame) : 0; };

    /* ---- ink ---- */
    const col = () => PALETTE[cur.current.color][1];
    const dot = (x: number, y: number, r = 13, c = col()) => {
      const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, c); q.addColorStop(0.35, c + 'cc'); q.addColorStop(1, c + '00');
      g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
    };
    const sparkle = (x: number, y: number, c = col()) => {
      dot(x, y, 16, c);
      g.fillStyle = '#fff'; g.beginPath();
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 2 : 7; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
      g.closePath(); g.fill();
    };
    const pos = (e: PointerEvent): [number, number] => { const r = I.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const paintTo = (p: [number, number]) => {
      if (prev) {
        const k = Math.ceil(Math.hypot(p[0] - prev[0], p[1] - prev[1]) / 5);
        for (let i = 1; i <= k; i++) dot(prev[0] + ((p[0] - prev[0]) * i) / k, prev[1] + ((p[1] - prev[1]) * i) / k);
      } else dot(p[0], p[1]);
      prev = p;
    };
    const onDown = (e: PointerEvent) => {
      setTouched(true); I.setPointerCapture(e.pointerId);
      const p = pos(e);
      if (cur.current.mode === 'stars') {
        if (prev) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(p[0], p[1]); g.stroke(); }
        sparkle(p[0], p[1]); prev = p; setCount(++n);
      } else { down = true; prev = null; paintTo(p); }
    };
    const onMove = (e: PointerEvent) => { if (down && cur.current.mode === 'paint') paintTo(pos(e)); };
    const onUp = () => { down = false; if (cur.current.mode === 'paint') prev = null; };

    api.current.clear = () => { cancelAnimationFrame(spiralRaf); g.clearRect(0, 0, W, H); prev = null; n = 0; setCount(0); };
    api.current.surprise = () => {
      cancelAnimationFrame(spiralRaf); setTouched(true);
      const N = 260, cx = W / 2, cy = H * 0.46, scale = Math.min(W * 0.42, H * 0.46) / N;
      let k = 0;
      const go = () => {
        for (let i = 0; i < 4 && k < N; i++, k++) {
          const a = k * 0.33, r = k * scale * 1.0, c = PALETTE[Math.floor(k / 14) % PALETTE.length][1];
          dot(cx + Math.cos(a) * r * 1.5, cy + Math.sin(a) * r * 0.75, 7, c);
          dot(cx + Math.cos(a + Math.PI) * r * 1.5, cy + Math.sin(a + Math.PI) * r * 0.75, 7, c);
        }
        if (k < N) spiralRaf = requestAnimationFrame(go);
      };
      go();
    };

    size();
    const ro = new ResizeObserver(size); ro.observe(holder);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !still) raf = requestAnimationFrame(frame); }, { threshold: 0.05 });
    io.observe(holder);
    I.addEventListener('pointerdown', onDown); I.addEventListener('pointermove', onMove); I.addEventListener('pointerup', onUp); I.addEventListener('pointercancel', onUp);
    return () => {
      ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); cancelAnimationFrame(spiralRaf);
      I.removeEventListener('pointerdown', onDown); I.removeEventListener('pointermove', onMove); I.removeEventListener('pointerup', onUp); I.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div className="studio">
      <div className="sky-box" ref={box}>
        <canvas ref={scene} aria-hidden="true" />
        <canvas ref={ink} className="ink" aria-label="Drawing area: paint glowing strokes or connect stars" />
        <span className={`sky-hint${touched ? ' gone' : ''}`}>✨ Paint your own sky: drag here</span>
      </div>
      <div className="sky-tools">
        <div className="swatches" role="radiogroup" aria-label="Brush colour">
          {PALETTE.map(([name, c], i) => (
            <button key={name} type="button" role="radio" aria-checked={color === i} aria-label={name} title={name}
              className={color === i ? 'on' : ''} style={{ background: c }} onClick={() => setColor(i)} />
          ))}
        </div>
        <div className="seg" role="group" aria-label="Mode">
          <button type="button" className={mode === 'paint' ? 'on' : ''} onClick={() => setMode('paint')}>🖌️ Paint</button>
          <button type="button" className={mode === 'stars' ? 'on' : ''} onClick={() => setMode('stars')}>⭐ Constellation</button>
        </div>
        <button type="button" className="sky-btn" onClick={() => api.current.surprise()}>🌌 Surprise me</button>
        <button type="button" className="sky-btn" onClick={() => api.current.clear()}>Clear</button>
        <span className="sky-note" aria-live="polite">{mode === 'stars' ? (count ? `${count} ${count === 1 ? 'star' : 'stars'} linked` : 'Tap to place stars; they link up') : 'Pick a colour and drag'}</span>
      </div>
    </div>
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
            <figure className="pola p3"><img src={asset('joy.jpeg')} alt="Aikya hugging a blue lamp post and laughing" loading="lazy" /><figcaption>Little joys</figcaption></figure>
            <figure className="pola p2"><img src={asset('germany.jpeg')} alt="Aikya on a sunny hillside path in a German valley" loading="lazy" /><figcaption>Exploring Germany</figcaption></figure>
          </div>
          <div className="bgrid">
            <div className="card bc">
              <h3>🚀 NASA Space Apps</h3>
              <p>Took part in 2025 and 2026. In 2025 I built a Kepler Exoplanet Classifier. In 2026 our team built FELICIA and earned NASA’s “Galactic Problem Solver” certificate.</p>
              <div className="chips"><span>Hackathon</span><span>Space data</span></div>
              <p style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button className="lk" type="button" style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0, textAlign: 'left' }} onClick={() => onOpen('exo')}>Open the Exoplanet Classifier case study →</button>
                <button className="lk" type="button" style={{ background: 'none', border: 0, cursor: 'pointer', padding: 0, textAlign: 'left' }} onClick={() => onOpen('felicia')}>Open the FELICIA case study →</button>
              </p>
            </div>
            <div className="card bc">
              <h3>🏥 Healthcare hackathon, Pristina</h3>
              <p>My team built iSpace, a shared 3D space for healthcare and education, with nurses, doctors and IT specialists.</p>
              <div className="chips"><span>Healthcare</span><span>3D</span><span>Teamwork</span></div>
            </div>
            <div className="card bc wide"><Stargazing /><SkyStudio /></div>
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
