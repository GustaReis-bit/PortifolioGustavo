import type { CSSProperties, ReactNode } from 'react';
import Reveal from './Reveal';

interface SectionProps {
  id: string;
  path: string;
  label: string;
  method?: 'GET' | 'POST';
  status?: string;
  children: ReactNode;
}

// Cada seção é apresentada como uma rota da API, como no README do perfil
export default function Section({
  id,
  path,
  label,
  method = 'GET',
  status = '200 OK',
  children,
}: SectionProps) {
  const isGet = method === 'GET';
  const color = isGet ? 'var(--color-teal)' : 'var(--color-amber)';
  const style = {
    '--route-glow': `color-mix(in srgb, ${color} 20%, transparent)`,
    '--route-color': color,
  } as CSSProperties;

  return (
    <section id={id} aria-labelledby={`${id}-titulo`}>
      <Reveal>
        <div className="route panel mb-5 flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5" style={style}>
          <span
            className="rounded-lg border px-2.5 py-1 font-mono text-xs font-extrabold sm:text-sm"
            style={{
              color,
              borderColor: `color-mix(in srgb, ${color} 60%, transparent)`,
              background: `color-mix(in srgb, ${color} 14%, transparent)`,
            }}
          >
            {method}
          </span>
          <h2 id={`${id}-titulo`} className="min-w-0 font-mono text-lg font-bold sm:text-xl">
            {path}
            <span className="sr-only"> — {label}</span>
          </h2>
          <span aria-hidden="true" className="hidden font-sans text-sm text-muted md:inline">
            {label}
          </span>
          <span className="ml-auto flex shrink-0 items-center gap-2 font-mono text-xs text-muted sm:text-sm">
            <span className="pulse-dot h-2 w-2 rounded-full" style={{ background: color }} />
            {status}
          </span>
        </div>
      </Reveal>
      {children}
    </section>
  );
}
