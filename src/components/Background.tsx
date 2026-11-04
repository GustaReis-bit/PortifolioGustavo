// Estrelas com posição fixa, para o desenho ser igual a cada carregamento
const STARS = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 137.5) % 100,
  y: (i * 61.8) % 100,
  r: [0.7, 0.9, 1.2, 1.5][i % 4],
  delay: (i * 0.37) % 6,
}));

export default function Background() {
  return (
    <div className="aurora" aria-hidden="true">
      <i className="a1" />
      <i className="a2" />
      <i className="a3" />
      <div className="dots" />
      <svg className="absolute inset-0 h-full w-full">
        {STARS.map((s, i) => (
          <circle
            key={i}
            className="star"
            cx={`${s.x}%`}
            cy={`${s.y}%`}
            r={s.r}
            style={{ animationDelay: `-${s.delay}s` }}
          />
        ))}
      </svg>
    </div>
  );
}
