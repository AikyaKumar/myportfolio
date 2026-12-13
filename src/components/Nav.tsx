import { memo, useState } from 'react';
import { useScroll } from '../hooks/useScroll';

const LINKS: [string, string][] = [
  ['#journey', 'Journey'],
  ['#how', 'How I work'],
  ['#skills', 'Skill graph'],
  ['#work', 'Projects'],
  ['#beyond', 'Beyond'],
  ['#contact', 'Contact'],
];

/* The background script (src/lib/background.ts) fills this button and handles its click. */
const ThemeButton = memo(function ThemeButton() {
  return <button type="button" className="theme" id="theme" />;
});

export function Nav() {
  const [pct, setPct] = useState(0);
  const [cur, setCur] = useState(-1);

  useScroll(() => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
    let c = -1;
    LINKS.forEach(([href], i) => {
      const s = document.querySelector(href);
      if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) c = i;
    });
    setCur(c);
  });

  return (
    <>
      <div className="prog" style={{ width: `${pct}%` }} aria-hidden="true" />
      <nav aria-label="Main">
        <b>Aikya Sira Kumar</b>
        <div>
          {LINKS.map(([href, label], i) => (
            <a key={href} href={href} className={i === cur ? 'on' : ''}>
              {label}
            </a>
          ))}
        </div>
        <ThemeButton />
      </nav>
    </>
  );
}
