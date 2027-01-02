import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}

// Respeita quem pediu menos movimento no sistema
export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches);
}

// Digita e apaga as linhas em sequência
export function useTypewriter(lines: string[]) {
  const reduced = useReducedMotion();
  const [state, setState] = useState({ line: 0, chars: 0, deleting: false });

  useEffect(() => {
    if (reduced) return;
    const current = lines[state.line];
    const finished = !state.deleting && state.chars === current.length;
    const delay = finished ? 1800 : state.deleting ? 22 : 48;
    const timer = setTimeout(() => {
      setState((s) => {
        if (finished) return { ...s, deleting: true };
        if (s.deleting && s.chars === 0) {
          return { line: (s.line + 1) % lines.length, chars: 0, deleting: false };
        }
        return { ...s, chars: s.chars + (s.deleting ? -1 : 1) };
      });
    }, delay);
    return () => clearTimeout(timer);
  }, [lines, reduced, state]);

  return reduced ? lines[0] : lines[state.line].slice(0, state.chars);
}

// Marca o elemento como visível na primeira vez que entra na tela
export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// Inclina o elemento .tilt na direção do cursor
export function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType === 'touch') return;
  const { style } = e.currentTarget;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width;
  const y = (e.clientY - box.top) / box.height;
  style.setProperty('--mx', `${x * 100}%`);
  style.setProperty('--my', `${y * 100}%`);
  style.setProperty('--ry', `${(x - 0.5) * 7}deg`);
  style.setProperty('--rx', `${(0.5 - y) * 7}deg`);
}

export function untilt(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty('--rx', '0deg');
  e.currentTarget.style.setProperty('--ry', '0deg');
}
