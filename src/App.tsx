import { useCallback, useEffect, useState } from 'react';
import { initBackground } from './lib/background';
import { projects } from './data/projects';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Numbers } from './components/Numbers';
import { Journey } from './components/Journey';
import { Habits } from './components/Habits';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Beyond } from './components/Beyond';
import { Contact } from './components/Contact';
import { ProjectDialog } from './components/ProjectDialog';

const ids = new Set(projects.map((p) => p.id));

export default function App() {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => { initBackground(); }, []);

  /* #p-thesis in the address bar opens that case study (handy for sharing a link) */
  useEffect(() => {
    const fromHash = () => {
      const m = /^#p-(\w+)/.exec(location.hash);
      if (m && ids.has(m[1])) setOpen(m[1]);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  const openProject = useCallback((id: string) => {
    setOpen(id);
    try { history.replaceState(null, '', `#p-${id}`); } catch { /* ignore */ }
  }, []);
  const closeProject = useCallback(() => {
    setOpen(null);
    if (/^#p-/.test(location.hash)) {
      try { history.replaceState(null, '', `${location.pathname}${location.search}#work`); } catch { /* ignore */ }
    }
  }, []);

  return (
    <>
      <canvas id="sky" aria-hidden="true" />
      <Nav />
      <Hero onOpen={openProject} />
      <main>
        <Numbers />
        <Journey onOpen={openProject} />
        <Habits onOpen={openProject} />
        <Skills onOpen={openProject} />
        <Projects onOpen={openProject} />
        <Beyond onOpen={openProject} />
        <Contact />
      </main>
      <footer>© 2026 Aikya Sira Kumar · Built with React, TypeScript and SCSS</footer>
      <ProjectDialog id={open} onClose={closeProject} onNav={openProject} />
    </>
  );
}
