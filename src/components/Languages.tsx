import { languages } from '../data/portfolioData';
import type { Language } from '../types';

const LEVEL_WIDTH: Record<Language['level'], string> = {
  'Básico': 'w-1/5',
  'Intermediário': 'w-3/5',
  'Avançado': 'w-4/5',
  'Fluente': 'w-11/12',
  'Nativo': 'w-full',
};

export default function Languages() {
  return (
    <div className="panel h-full p-6">
      <h3 className="font-mono text-sm font-bold text-teal">Idiomas</h3>
      <ul className="mt-5 space-y-5">
        {languages.map((lang) => (
          <li key={lang.name}>
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="font-semibold">
                <span className="mr-2 font-mono text-xs text-muted">{lang.code}</span>
                {lang.name}
              </span>
              <span className="font-mono text-xs text-muted">{lang.level}</span>
            </div>
            <div className="h-2 rounded-full bg-line">
              <div className={`h-2 rounded-full bg-gradient-to-r from-teal to-azure ${LEVEL_WIDTH[lang.level]}`} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
