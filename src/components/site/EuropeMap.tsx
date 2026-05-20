import { motion } from "framer-motion";

// Stylized Europe SVG with animated routes & hubs.
const HUBS = [
  { name: "Paris", x: 245, y: 180 },
  { name: "Bruxelles", x: 268, y: 150 },
  { name: "Amsterdam", x: 280, y: 122 },
  { name: "Luxembourg", x: 285, y: 168 },
  { name: "Berlin", x: 350, y: 130 },
  { name: "Milan", x: 310, y: 230 },
  { name: "Madrid", x: 160, y: 280 },
  { name: "Lisbonne", x: 95, y: 285 },
  { name: "Londres", x: 215, y: 130 },
  { name: "Vienne", x: 370, y: 195 },
  { name: "Varsovie", x: 410, y: 140 },
];

const ROUTES: [number, number][] = [
  [0, 1], [0, 6], [0, 8], [0, 5], [1, 2], [1, 3], [3, 4], [4, 9], [4, 10], [5, 9], [6, 7], [0, 4],
];

export function EuropeMap() {
  return (
    <div className="relative aspect-[4/3] w-full">
      <svg viewBox="0 0 500 380" className="w-full h-full">
        {/* Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="oklch(0.7 0.21 148)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="oklch(0.7 0.21 148)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(0.7 0.21 148)" stopOpacity="0" />
            <stop offset="50%" stopColor="oklch(0.7 0.21 148)" stopOpacity="1" />
            <stop offset="100%" stopColor="oklch(0.7 0.21 148)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="500" height="380" fill="url(#grid)" />

        {/* Stylized Europe blob */}
        <path
          d="M70,260 C50,220 60,170 110,140 C140,90 200,80 240,100 C260,80 320,75 360,95 C420,90 460,130 450,180 C470,210 460,260 410,280 C380,320 320,330 270,310 C230,330 170,330 130,310 C100,310 75,290 70,260 Z"
          fill="rgba(255,255,255,0.04)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* Routes */}
        {ROUTES.map(([a, b], i) => {
          const p1 = HUBS[a];
          const p2 = HUBS[b];
          const cx = (p1.x + p2.x) / 2;
          const cy = (p1.y + p2.y) / 2 - 25;
          return (
            <g key={i}>
              <path
                d={`M${p1.x},${p1.y} Q${cx},${cy} ${p2.x},${p2.y}`}
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                opacity="0.8"
              >
                <animate attributeName="stroke-dashoffset" from="0" to="-100" dur="6s" repeatCount="indefinite" />
              </path>
            </g>
          );
        })}

        {/* Hubs */}
        {HUBS.map((h, i) => (
          <motion.g
            key={h.name}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 * i, duration: 0.4 }}
          >
            <circle cx={h.x} cy={h.y} r="14" fill="url(#glow)" />
            <circle cx={h.x} cy={h.y} r="3" fill="oklch(0.78 0.2 150)" />
            <circle cx={h.x} cy={h.y} r="3" fill="none" stroke="oklch(0.78 0.2 150)" strokeWidth="1">
              <animate attributeName="r" from="3" to="12" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.8" to="0" dur="2s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
            </circle>
            <text x={h.x + 8} y={h.y - 6} fill="rgba(255,255,255,0.6)" fontSize="9" fontFamily="system-ui">
              {h.name}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
