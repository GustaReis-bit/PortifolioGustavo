import { useId, useState } from 'react';
import { contact, experiences, profile } from '../data/portfolioData';
import Reveal from './Reveal';
import Section from './Section';

// Respostas montadas com os dados do site: basta atualizar portfolioData.ts
const ROUTES: Record<string, unknown> = {
  '/whoami': {
    nome: profile.fullName,
    cargo: profile.title,
    local: profile.location,
    foco: profile.area,
  },
  '/status': {
    disponivel: true,
    busca: 'oportunidades em desenvolvimento, automação ou tecnologia',
    atualmente: experiences.filter((e) => e.current).map((e) => e.role),
  },
  '/contato': {
    email: contact.email,
    telefone: contact.phone,
    links: profile.social.map((s) => s.url),
  },
};

// Colore o JSON da resposta, como em um cliente de API
function JsonLine({ line }: { line: string }) {
  const parts = line.split(/("(?:[^"\\]|\\.)*"(?:\s*:)?|\btrue\b|\bfalse\b)/g);
  return (
    <div className="min-h-[1.4em] whitespace-pre-wrap break-words">
      {parts.map((part, i) => {
        if (part.startsWith('"') && part.trimEnd().endsWith(':')) {
          return <span key={i} className="text-azure">{part}</span>;
        }
        if (part.startsWith('"')) return <span key={i} className="text-mint">{part}</span>;
        if (part === 'true' || part === 'false') return <span key={i} className="text-amber">{part}</span>;
        return <span key={i} className="text-muted">{part}</span>;
      })}
    </div>
  );
}

function ApiExplorer() {
  const routes = Object.keys(ROUTES);
  const [route, setRoute] = useState(routes[0]);
  const baseId = useId();
  const lines = JSON.stringify(ROUTES[route], null, 2).split('\n');

  return (
    <div className="panel flex h-full flex-col overflow-hidden">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-auto font-mono text-xs text-muted">clique em uma rota</span>
      </div>

      <div role="tablist" aria-label="Rotas de exemplo" className="flex flex-wrap gap-2 px-4 pt-4">
        {routes.map((r) => (
          <button
            key={r}
            type="button"
            role="tab"
            id={`${baseId}-${r}`}
            aria-selected={route === r}
            aria-controls={`${baseId}-resposta`}
            onClick={() => setRoute(r)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
              route === r
                ? 'border-teal/60 bg-teal/15 text-mint'
                : 'border-line text-muted hover:border-teal/40 hover:text-fg'
            }`}
          >
            <b className="text-teal">GET</b> {r}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-resposta`}
        aria-labelledby={`${baseId}-${route}`}
        className="flex-1 p-4 font-mono text-[13px] leading-relaxed"
      >
        <p className="mb-3 text-xs text-muted">
          <span className="text-teal">HTTP/1.1 200 OK</span> · application/json
        </p>
        <div key={route} className="fade-lines">
          {lines.map((line, i) => (
            <div key={i} style={{ animationDelay: `${i * 35}ms` }}>
              <JsonLine line={line} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <Section id="whoami" path="/whoami" label="Sobre mim">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="panel flex h-full flex-col gap-6 p-6 sm:flex-row sm:p-7 lg:flex-col xl:flex-row">
            <div className="shrink-0 self-start rounded-2xl bg-gradient-to-br from-teal via-azure to-iris p-0.5">
              <img
                src={profile.avatar}
                alt={`Foto de ${profile.name}`}
                width={176}
                height={176}
                className="h-44 w-44 max-w-none rounded-[14px] object-cover"
              />
            </div>
            <div className="min-w-0 space-y-4">
              <p className="font-mono text-sm text-muted">
                <span className="text-teal">$</span> cat sobre.txt
              </p>
              {profile.description.map((text) => (
                <p key={text} className="leading-relaxed text-fg/90">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <ApiExplorer />
        </Reveal>
      </div>
    </Section>
  );
}
