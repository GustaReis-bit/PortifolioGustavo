import { useState } from 'react';
import { contact, profile } from '../data/portfolioData';
import NameMarquee from './NameMarquee';
import { tilt, untilt, useTypewriter } from './useMotion';

export default function Hero() {
  const typed = useTypewriter(profile.typedLines);
  const [paused, setPaused] = useState(false);

  return (
    <div id="topo" className={`hero ${paused ? 'is-paused' : ''}`}>
      <div className="hero-grid">
        <div>
          {/* O nome visível é o do letreiro; aqui ele fica para leitores de tela e buscadores */}
          <h1 className="text-[clamp(2.1rem,5.4vw,4.75rem)] leading-[1.06] tracking-[-0.035em]">
            <span className="sr-only">{profile.name}, </span>
            {profile.title.split(' | ').map((part, i) => (
              <span key={part} className="rise">
                <span className={`text-balance ${i === 0 ? 'font-extrabold' : 'font-light text-mint'}`}>{part}</span>
              </span>
            ))}
          </h1>

          <div className="hero-after">
            <p className="mt-5 min-h-12 font-mono text-sm leading-6 text-teal sm:min-h-7 sm:text-base" aria-label={profile.typedLines.join('; ')}>
              <span aria-hidden="true">$&nbsp;{typed}</span>
              <span aria-hidden="true" className="caret ml-0.5 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-teal" />
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projetos"
                className="rounded-xl bg-teal px-5 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5"
              >
                Ver projetos
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="rounded-xl border border-line bg-panel/80 px-5 py-3 text-sm font-bold transition-colors hover:border-teal/60"
              >
                Falar comigo
              </a>
              <a
                href={profile.cv}
                download="Curriculo-Gustavo.pdf"
                className="rounded-xl border border-line bg-panel/80 px-5 py-3 text-sm font-bold transition-colors hover:border-teal/60"
              >
                Baixar CV
              </a>
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm text-muted">
              {profile.social.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-teal">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="frame-wrap">
          <div className="frame tilt" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="frame-photo">
              <img src={profile.avatar} alt={`Foto de ${profile.name}`} width={792} height={990} fetchPriority="high" />
            </div>
          </div>
          <figcaption>
            <span className="font-semibold">{profile.location}</span>
            <span className="inline-flex items-center gap-2 text-mint">
              <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
              Aberto a oportunidades
            </span>
          </figcaption>
        </figure>
      </div>

      <NameMarquee />

      <button type="button" className="hero-pause" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        Pausar animação
      </button>
    </div>
  );
}
