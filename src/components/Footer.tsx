import { profile } from '../data/portfolioData';

const WAVE = 'M0 40 q150 -26 300 0 t300 0 t300 0 t300 0 t300 0 t300 0 t300 0 t300 0 V100 H0 Z';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pt-4">
      <div className="px-5 pb-10 text-center font-mono">
        <p className="font-bold">
          <span className="text-teal">HTTP/1.1 200 OK</span> · obrigado pela visita
        </p>
        <p className="mt-2 text-xs text-muted">
          © {new Date().getFullYear()} {profile.name} · feito com React e Tailwind CSS
        </p>
      </div>
      <div aria-hidden="true" className="relative h-20">
        <svg className="wave-2 absolute bottom-0 left-0 h-full w-[200%]" viewBox="0 0 2400 100" preserveAspectRatio="none">
          <path d={WAVE} fill="#2f9fe0" fillOpacity=".25" />
        </svg>
        <svg className="wave-1 absolute bottom-0 left-0 h-[78%] w-[200%]" viewBox="0 0 2400 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="wave-brand" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#00C9A7" />
              <stop offset=".25" stopColor="#2f9fe0" />
              <stop offset=".5" stopColor="#8b7cf6" />
              <stop offset=".75" stopColor="#2f9fe0" />
              <stop offset="1" stopColor="#00C9A7" />
            </linearGradient>
          </defs>
          <path d={WAVE} fill="url(#wave-brand)" fillOpacity=".6" />
        </svg>
      </div>
    </footer>
  );
}
