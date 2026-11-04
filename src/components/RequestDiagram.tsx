import { useReducedMotion } from './useMotion';

// Uma requisição atravessa a API de verdade: os nós acendem quando o pacote chega
type Point = readonly [number, number];

const API: Point = [170, 135];
const CLIENT: Point = [58, 42];
const AUTH: Point = [282, 42];
const DB: Point = [282, 228];
const N8N: Point = [58, 228];
const DURATION = 9;

// Vai do nó ao centro em ângulo reto, como trilhas de circuito
const visits = [CLIENT, AUTH, DB, N8N];
const points: Point[] = [CLIENT];
visits.forEach((node, i) => {
  if (i > 0) points.push([node[0], API[1]], node, [node[0], API[1]]);
  else points.push([node[0], API[1]]);
  points.push(API);
});
points.push([CLIENT[0], API[1]], CLIENT);

const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
const total = lengths.reduce((a, b) => a + b, 0);
const PATH = `M${points.map((p) => p.join(' ')).join(' L')}`;

function arrivalsAt(target: Point) {
  const times: number[] = [];
  let run = 0;
  points.slice(1).forEach((p, i) => {
    run += lengths[i];
    if (p[0] === target[0] && p[1] === target[1]) times.push(run / total);
  });
  return times;
}

function flashKeys(times: number[]) {
  const frames = new Map<number, number>([[0, 0], [1, 0]]);
  for (const raw of times) {
    const t = Math.min(raw, 0.985);
    frames.set(+Math.max(t - 0.005, 0.001).toFixed(4), 0);
    frames.set(+t.toFixed(4), 1);
    frames.set(+Math.min(t + 0.06, 0.999).toFixed(4), 0);
  }
  const sorted = [...frames.entries()].sort((a, b) => a[0] - b[0]);
  return {
    keyTimes: sorted.map(([t]) => t).join(';'),
    values: sorted.map(([, v]) => v).join(';'),
  };
}

interface NodeProps {
  at: Point;
  label: string;
  sub: string;
  color?: string;
  wide?: boolean;
  animated: boolean;
}

function Node({ at, label, sub, color = '#00C9A7', wide = false, animated }: NodeProps) {
  const [x, y] = at;
  const w = wide ? 112 : 92;
  const h = wide ? 58 : 50;
  const flash = flashKeys(arrivalsAt(at));
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx="11" fill="#0d1527" fillOpacity=".92" stroke="#22304d" />
      {animated && (
        <rect x={x - w / 2 - 3} y={y - h / 2 - 3} width={w + 6} height={h + 6} rx="13" fill="none" stroke={color} strokeWidth="2" opacity="0">
          <animate attributeName="opacity" dur={`${DURATION}s`} repeatCount="indefinite" keyTimes={flash.keyTimes} values={flash.values} />
        </rect>
      )}
      <text x={x} y={y - 3} textAnchor="middle" fontSize="13" fontWeight="700" fill="#e8eefb" className="font-mono">
        {label}
      </text>
      <text x={x} y={y + 14} textAnchor="middle" fontSize="10" fill="#8fa0bf" className="font-mono">
        {sub}
      </text>
    </g>
  );
}

export default function RequestDiagram() {
  const reduced = useReducedMotion();
  const animated = !reduced;

  return (
    <svg
      viewBox="0 0 340 270"
      className="w-full max-w-md"
      role="img"
      aria-label="Diagrama: uma requisição sai do cliente, passa pela API, autenticação, banco de dados e automações, e volta ao cliente"
    >
      <defs>
        <filter id="comet-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      {visits.map((n) => (
        <path
          key={n.join()}
          className="edge"
          d={`M${n[0]} ${n[1]} L${n[0]} ${API[1]} L${API[0]} ${API[1]}`}
          fill="none"
          stroke="#4a6187"
          strokeWidth="1.4"
        />
      ))}
      <Node at={CLIENT} label="cliente" sub="HTTP request" animated={animated} />
      <Node at={AUTH} label="auth" sub="JWT · OAuth2" color="#8b7cf6" animated={animated} />
      <Node at={DB} label="postgres" sub="via TypeORM" color="#2f9fe0" animated={animated} />
      <Node at={N8N} label="n8n" sub="automações" color="#f5b14c" animated={animated} />
      <Node at={API} label="API" sub="NestJS" wide animated={animated} />
      {animated && (
        <g>
          <circle r="9" fill="#00C9A7" opacity=".55" filter="url(#comet-glow)">
            <animateMotion dur={`${DURATION}s`} repeatCount="indefinite" path={PATH} />
          </circle>
          {[
            [4, 1, 0],
            [3, 0.7, 0.05],
            [2.3, 0.45, 0.1],
            [1.6, 0.25, 0.15],
          ].map(([r, opacity, lag]) => (
            <circle key={r} r={r} fill="#7fe9d6" opacity={opacity}>
              <animateMotion dur={`${DURATION}s`} begin={`-${lag}s`} repeatCount="indefinite" path={PATH} />
            </circle>
          ))}
        </g>
      )}
    </svg>
  );
}
