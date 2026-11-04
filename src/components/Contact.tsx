import { useState } from 'react';
import { contact, profile } from '../data/portfolioData';
import Reveal from './Reveal';
import Section from './Section';

const linkClass =
  'flex items-center justify-between gap-3 rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 font-semibold transition-colors hover:border-teal/60';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sem permissão para a área de transferência: o e-mail continua visível na tela
      setCopied(false);
    }
  };

  return (
    <Section id="contato" path="/contato" label="Vamos conversar" method="POST" status="202 aguardando você">
      <Reveal>
        <div className="panel grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1fr_1fr] lg:items-center">
          <figure className="flex flex-col items-center gap-2">
            <div className="rounded-2xl bg-gradient-to-br from-teal via-azure to-iris p-0.5">
              <img src="/dog.webp" alt="Mascote: um cachorro de óculos escuros programando" width={150} height={150} loading="lazy" className="h-36 w-36 rounded-[14px] object-cover" />
            </div>
            <figcaption className="font-mono text-xs text-muted">eu em produção</figcaption>
          </figure>

          <div>
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">Tem uma vaga ou um projeto em mente?</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Fique à vontade para chamar, seja para uma oportunidade, um projeto ou só para trocar uma ideia.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={`mailto:${contact.email}?subject=Vi%20seu%20portf%C3%B3lio`} className="rounded-xl bg-teal px-5 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">
                Enviar e-mail
              </a>
              <button type="button" onClick={copyEmail} className="cursor-pointer rounded-xl border border-line px-4 py-3 font-mono text-xs transition-colors hover:border-teal/60">
                <span aria-live="polite">{copied ? 'copiado ✓' : contact.email}</span>
              </button>
            </div>
          </div>

          <ul className="space-y-3">
            {profile.social.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noreferrer" className={linkClass}>
                  {s.label}
                  <span aria-hidden="true" className="text-teal">→</span>
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} download="Curriculo-Gustavo.pdf" className={linkClass}>
                Baixar currículo
                <span aria-hidden="true" className="text-teal">↓</span>
              </a>
            </li>
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
