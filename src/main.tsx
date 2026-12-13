import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/main.scss';

/* apply the saved background theme before the first paint (no flash) */
try {
  const t = localStorage.getItem('theme');
  document.documentElement.setAttribute('data-theme', t === 'gold' ? 'gold' : 'dark');
} catch { /* storage blocked: stay on the night sky */ }

/* no <StrictMode>: the background animation starts once and manages its own canvas */
createRoot(document.getElementById('root')!).render(<App />);
