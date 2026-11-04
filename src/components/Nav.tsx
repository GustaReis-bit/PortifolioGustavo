import { useEffect, useState } from 'react';
import { NAV_ROUTES, profile } from '../data/portfolioData';

export default function Nav() {
  const [active, setActive] = useState('');

  // Destaca a rota da seção que está na tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    NAV_ROUTES.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-4 px-5 sm:px-8">
        <a href="#topo" className="shrink-0 font-mono text-sm font-bold">
          <span className="text-teal">gustavo</span>
          <span className="text-muted">@dev:~$</span>
        </a>
        <nav aria-label="Seções" className="no-scrollbar flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {NAV_ROUTES.map(({ id, path }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? 'true' : undefined}
              className={`shrink-0 rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                active === id ? 'bg-teal/15 text-mint' : 'text-muted hover:text-fg'
              }`}
            >
              {path}
            </a>
          ))}
        </nav>
        <a
          href={profile.cv}
          download="Curriculo-Gustavo.pdf"
          className="hidden shrink-0 rounded-lg border border-teal/50 bg-teal/10 px-3 py-1.5 font-mono text-xs font-bold text-mint transition-colors hover:bg-teal hover:text-ink sm:block"
        >
          baixar CV
        </a>
      </div>
    </header>
  );
}
