import { experiences } from '../data/portfolioData';
import Reveal from './Reveal';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experiencia" path="/experiencia" label="Onde já atuei">
      <ol className="relative space-y-5 sm:pl-8">
        <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-4 hidden w-px bg-gradient-to-b from-teal via-azure to-transparent sm:block" />
        {experiences.map((item) => (
          <li key={item.company + item.role} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-8 top-8 hidden h-[15px] w-[15px] rounded-full border-2 border-ink sm:block ${
                item.current ? 'pulse-dot bg-teal' : 'bg-line'
              }`}
            />
            <Reveal>
              <article className="panel panel-hover p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold sm:text-xl">{item.role}</h3>
                    <p className="mt-0.5 text-sm font-medium text-mint">{item.company}</p>
                  </div>
                  <p className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted">
                    {item.current && <span className="rounded-md bg-teal/15 px-2 py-0.5 font-bold text-mint">atual</span>}
                    {item.period}
                  </p>
                </div>
                <ul className="mt-4 space-y-2 leading-relaxed text-muted">
                  {item.highlights.map((text) => (
                    <li key={text} className="flex gap-3">
                      <span aria-hidden="true" className="select-none font-mono text-teal">›</span>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
                {item.clients && (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-muted">clientes:</span>
                    {item.clients.map((client) => (
                      <span key={client} className="rounded-md border border-line bg-white/5 px-2.5 py-1 font-mono text-xs text-[#c4d2ec]">
                        {client}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
