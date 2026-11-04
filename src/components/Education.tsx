import { education } from '../data/portfolioData';
import Languages from './Languages';
import Reveal from './Reveal';
import Section from './Section';

export default function Education() {
  return (
    <Section id="formacao" path="/formacao" label="Estudos e idiomas">
      <div className="grid gap-5 lg:grid-cols-[1.7fr_1fr]">
        <div className="space-y-5">
          {education.map((item) => (
            <Reveal key={item.institution + item.course}>
              <article className="panel panel-hover p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <h3 className="text-lg font-bold sm:text-xl">{item.course}</h3>
                  <p className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted">
                    {item.current && <span className="rounded-md bg-teal/15 px-2 py-0.5 font-bold text-mint">em andamento</span>}
                    {item.period}
                  </p>
                </div>
                <p className="mt-1 text-sm font-medium text-mint">{item.institution}</p>
                {item.description && <p className="mt-3 leading-relaxed text-muted">{item.description}</p>}
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <Languages />
        </Reveal>
      </div>
    </Section>
  );
}
