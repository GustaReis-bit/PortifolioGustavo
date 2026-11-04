import { useState } from 'react';
import Reveal from './Reveal';
import Section from './Section';

// As imagens são geradas todo dia pelo repositório do perfil no GitHub
const OUTPUT = 'https://raw.githubusercontent.com/GustaReis-bit/GustaReis-bit/output';

export default function Activity() {
  const [failed, setFailed] = useState(false);

  return (
    <Section id="atividade" path="/atividade" label="Contribuições no GitHub">
      <Reveal>
        {failed ? (
          <a href="https://github.com/GustaReis-bit" target="_blank" rel="noreferrer" className="panel block p-6 font-mono text-sm text-teal">
            Ver atividade no GitHub ↗
          </a>
        ) : (
          <a href="https://github.com/GustaReis-bit" target="_blank" rel="noreferrer" className="block space-y-5">
            <img
              src={`${OUTPUT}/skyline.svg`}
              alt="Calendário de contribuições em 3D, atualizado todos os dias"
              width={900}
              height={430}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-auto w-full"
            />
            <img
              src={`${OUTPUT}/github-contribution-grid-snake-dark.svg`}
              alt="Cobrinha percorrendo o gráfico de contribuições"
              width={880}
              height={192}
              loading="lazy"
              className="h-auto w-full"
            />
          </a>
        )}
      </Reveal>
    </Section>
  );
}
