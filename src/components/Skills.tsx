import { skillGroups } from '../data/portfolioData';
import RequestDiagram from './RequestDiagram';
import Reveal from './Reveal';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="stack" path="/stack" label="Tecnologias">
      <Reveal className="mb-5">
        <div className="panel flex flex-col items-center justify-around gap-6 p-6 sm:p-7 md:flex-row">
          <div className="max-w-sm">
            <h3 className="text-2xl font-bold tracking-tight">Como as peças se conectam</h3>
            <p className="mt-2 leading-relaxed text-muted">
              Acompanhe uma requisição: ela sai do cliente, passa pela API, valida o acesso, consulta o banco e dispara a automação.
            </p>
          </div>
          <RequestDiagram />
        </div>
      </Reveal>
      <Reveal>
        <div className="panel divide-y divide-line/60 px-6 sm:px-7">
          {skillGroups.map((group) => (
            <div key={group.label} className="grid gap-3 py-5 md:grid-cols-[13rem_1fr] md:items-center">
              <h3 className="font-mono text-sm font-bold text-teal">{group.label}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-2 rounded-lg border border-line bg-white/[0.04] px-2.5 py-1.5 text-sm transition-colors hover:border-teal/50"
                  >
                    {item.icon ? (
                      <img src={`/icons/${item.icon}.svg`} alt="" width={20} height={20} loading="lazy" className="h-5 w-5" />
                    ) : (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-teal" />
                    )}
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
