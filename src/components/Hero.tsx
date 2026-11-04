import { contact, profile } from '../data/portfolioData';
import RequestDiagram from './RequestDiagram';
import { useTypewriter } from './useMotion';

export default function Hero() {
  const typed = useTypewriter(profile.typedLines);

  return (
    <div id="topo" className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.25fr_1fr] lg:pb-28">
      <div>
        <p className="inline-flex items-center gap-2.5 rounded-full border border-teal/50 bg-teal/10 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-wide text-mint">
          <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
          ABERTO A OPORTUNIDADES
        </p>

        <h1 className="shimmer mt-6 text-5xl font-extrabold tracking-tight sm:text-7xl">{profile.name}</h1>
        <p className="mt-3 text-xl font-medium sm:text-2xl">{profile.title}</p>

        <p className="mt-6 min-h-12 font-mono text-sm leading-6 text-teal sm:min-h-7 sm:text-base" aria-label={profile.typedLines.join('; ')}>
          <span aria-hidden="true">$&nbsp;{typed}</span>
          <span aria-hidden="true" className="caret ml-0.5 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-teal" />
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="rounded-xl bg-teal px-5 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
          >
            Ver projetos
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-xl border border-line bg-panel/70 px-5 py-3 text-sm font-bold transition-colors hover:border-teal/60"
          >
            Falar comigo
          </a>
          <a
            href={profile.cv}
            download="Curriculo-Gustavo.pdf"
            className="rounded-xl border border-line bg-panel/70 px-5 py-3 text-sm font-bold transition-colors hover:border-teal/60"
          >
            Baixar CV
          </a>
        </div>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted">
          {profile.social.map((s) => (
            <li key={s.label}>
              <a href={s.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-teal">
                {s.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex justify-center lg:justify-end">
        <RequestDiagram />
      </div>
    </div>
  );
}
