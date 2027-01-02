import { useEffect, useRef } from 'react';
import { profile } from '../data/portfolioData';
import { useReducedMotion } from './useMotion';

// Duas metades iguais: ao andar 50%, o letreiro recomeça sem emenda
const NAMES = Array.from({ length: 10 }, (_, i) => <span key={i}>{profile.name}</span>);

export default function NameMarquee() {
  const bandRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const band = bandRef.current;
    if (!band || reduced) return;
    const abort = new AbortController();
    let lastY = window.scrollY;
    let rate = 1;
    let frame = 0;

    // A rolagem acelera o nome, que volta aos poucos ao ritmo normal
    const settle = () => {
      rate += (1 - rate) * 0.06;
      if (rate < 1.02) rate = 1;
      band.getAnimations({ subtree: true }).forEach((a) => a.updatePlaybackRate(rate));
      frame = rate > 1 ? requestAnimationFrame(settle) : 0;
    };
    window.addEventListener('scroll', () => {
      rate = Math.min(7, Math.max(rate, 1 + Math.abs(window.scrollY - lastY) / 10));
      lastY = window.scrollY;
      if (!frame) frame = requestAnimationFrame(settle);
    }, { passive: true, signal: abort.signal });

    // O contorno se preenche em volta do cursor
    band.addEventListener('pointermove', (e) => {
      const box = band.getBoundingClientRect();
      band.style.setProperty('--x', `${e.clientX - box.left}px`);
      band.style.setProperty('--y', `${e.clientY - box.top}px`);
    }, { signal: abort.signal });

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div ref={bandRef} className="name-band" aria-hidden="true">
      <div className="name-wire">
        <div className="name-track">{NAMES}</div>
      </div>
      <div className="name-fill">
        <div className="name-track">{NAMES}</div>
      </div>
    </div>
  );
}
