/* "DECLASSIFIED FILE" format for the Spy Facts shorts.
 * Layout (1080x1920): file header ~170-330, polaroid 360-1150, captions ~1250-1400,
 * typed notes / stamps 1460-1800.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, pop, rand, tween } from "../lib/engine";

export const PAPER = "#efe6cf";
export const MANILA = "#d8b77a";
export const INKC = "#1c1a17";
export const STAMP = "#c8102e";

/* ------------------------------------------------------------ desk + file */
export const Desk: React.FC = () => (
  <>
    <defs>
      <radialGradient id="desk" cx="50%" cy="40%" r="75%">
        <stop offset="0" stopColor="#3a2617" />
        <stop offset="1" stopColor="#120a05" />
      </radialGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#desk)" />
    {Array.from({ length: 22 }, (_, i) => (
      <path
        key={i}
        d={`M0 ${i * 92 + 20} Q540 ${i * 92 + 20 + rand(i) * 30} 1080 ${i * 92 + 30}`}
        stroke="#000"
        strokeOpacity={0.18}
        strokeWidth={3}
        fill="none"
      />
    ))}
    {/* lamp pool */}
    <ellipse cx={540} cy={760} rx={620} ry={760} fill="#ffcf8a" opacity={0.07} />
  </>
);

export const CaseFolder: React.FC<{ file: string; year: string; title: string }> = ({ file, year, title }) => (
  <g>
    {/* back of folder + tab */}
    <path d="M60 210 L330 210 L370 170 L640 170 L680 210 L1020 210 L1020 1880 L60 1880 Z" fill={MANILA} />
    <path d="M60 230 L1020 230 L1020 1880 L60 1880 Z" fill="#e3c48a" />
    <rect x={60} y={230} width={960} height={10} fill="#000" opacity={0.08} />
    <text x={400} y={204} fontFamily="Share Tech Mono" fontSize={30} fill={INKC} opacity={0.8}>
      {file}
    </text>
    <text x={110} y={300} fontFamily="Share Tech Mono" fontSize={40} fill={INKC} letterSpacing={3}>
      {title}
    </text>
    <text x={970} y={300} textAnchor="end" fontFamily="Share Tech Mono" fontSize={40} fill={INKC}>
      {year}
    </text>
    <line x1={110} y1={322} x2={970} y2={322} stroke={INKC} strokeWidth={3} opacity={0.6} />
    {/* paper clip */}
    <path d="M720 150 L720 380 Q720 410 750 410 Q780 410 780 380 L780 190" fill="none" stroke="#9aa3b2" strokeWidth={10} strokeLinecap="round" />
  </g>
);

/** Polaroid frame; children are drawn in a 760x600 photo coordinate space */
export const Polaroid: React.FC<{ rot?: number; at?: number; caption?: string; children: React.ReactNode }> = ({
  rot = -2,
  at = 0,
  caption,
  children,
}) => {
  const f = useCurrentFrame();
  const s = pop(f, at, 0.5);
  return (
    <g transform={`translate(540 760) rotate(${rot}) scale(${0.85 + 0.15 * s}) translate(-430 -390)`} opacity={Math.min(1, s * 1.5)}>
      <rect x={6} y={14} width={860} height={780} fill="#000" opacity={0.35} />
      <rect x={0} y={0} width={860} height={780} fill="#f6f3ea" />
      <svg x={50} y={50} width={760} height={600} viewBox="0 0 760 600">
        <rect width={760} height={600} fill="#1d2433" />
        {children}
        <rect width={760} height={600} fill="#ffcf8a" opacity={0.06} />
      </svg>
      {caption && (
        <text x={430} y={730} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill={INKC}>
          {caption}
        </text>
      )}
      {/* tape */}
      <rect x={340} y={-26} width={180} height={52} fill="#f1e8b8" opacity={0.75} transform="rotate(3 430 0)" />
    </g>
  );
};

/** Rubber stamp that thumps in */
export const RubberStamp: React.FC<{ text: string; x: number; y: number; at: number; rot?: number; size?: number; color?: string }> = ({
  text,
  x,
  y,
  at,
  rot = -10,
  size = 64,
  color = STAMP,
}) => {
  const f = useCurrentFrame();
  if (f / FPS < at) return null;
  const t = (f / FPS - at) / 0.18;
  const sc = t < 1 ? 1.8 - 0.8 * t : 1;
  const w = text.length * size * 0.62 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={0.88}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={10} fill="none" stroke={color} strokeWidth={8} />
      <text x={0} y={size * 0.28} textAnchor="middle" fontFamily="Bebas Neue" fontSize={size * 1.25} letterSpacing={6} fill={color}>
        {text}
      </text>
    </g>
  );
};

/** Typed note line with a redaction bar that slides away to reveal it */
export const Redacted: React.FC<{ text: string; x: number; y: number; at: number; size?: number }> = ({ text, x, y, at, size = 44 }) => {
  const f = useCurrentFrame();
  const w = text.length * size * 0.6;
  const reveal = tween(f, [at, at + 0.5], [0, 1]);
  return (
    <g>
      <text x={x} y={y} fontFamily="Share Tech Mono" fontSize={size} fill={INKC}>
        {text}
      </text>
      <rect x={x - 6 + w * reveal} y={y - size * 0.85} width={Math.max(0, (w + 12) * (1 - reveal))} height={size * 1.1} fill="#0c0c0c" />
    </g>
  );
};

/** Desk + folder wrapper used by every scene */
export const FileScene: React.FC<{
  file: string;
  year: string;
  title: string;
  children: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({ file, year, title, children, overlay }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Desk />
      <CaseFolder file={file} year={year} title={title} />
      {children}
    </svg>
    {overlay}
  </AbsoluteFill>
);

/* -------------------------------------------------------- illustrations
 * All drawn in the polaroid's 760x600 space, outline style.
 */
const O = { stroke: "#0b0b0b", strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const ParkScene: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g>
    <rect width={760} height={600} fill={night ? "#1d2a44" : "#9ccbe8"} />
    <rect y={420} width={760} height={180} fill={night ? "#2c3d2a" : "#7cb46a"} />
    <circle cx={640} cy={110} r={50} fill={night ? "#e8f2ff" : "#ffe28a"} />
    {/* tree */}
    <rect x={70} y={250} width={34} height={190} fill="#6b4a2f" {...O} />
    <circle cx={87} cy={220} r={90} fill={night ? "#2f5a35" : "#4c9a4f"} {...O} />
    {/* bench */}
    <rect x={320} y={360} width={330} height={22} rx={6} fill="#8a5a3c" {...O} />
    <rect x={320} y={400} width={330} height={22} rx={6} fill="#a86b45" {...O} />
    <rect x={340} y={420} width={14} height={50} fill="#444" />
    <rect x={616} y={420} width={14} height={50} fill="#444" />
  </g>
);

/** Two trench-coated figures talking on the bench (silhouettes) */
export const BenchTalkers: React.FC = () => {
  const f = useCurrentFrame();
  const talk = Math.sin(f / 4) * 3;
  return (
    <g>
      {[400, 560].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-42 400 L-34 270 Q0 250 34 270 L42 400 Z" fill="#2b2f3a" {...O} />
          <circle cx={0} cy={236} r={30} fill="#d9a07f" {...O} />
          <ellipse cx={0} cy={212} rx={46} ry={10} fill="#1a1a1a" />
          <path d="M-26 212 Q-24 180 0 178 Q24 180 26 212 Z" fill="#1a1a1a" />
          <ellipse cx={i ? -12 : 12} cy={252 + (i ? talk : -talk) * 0.4} rx={7} ry={3 + Math.abs(talk) * 0.6} fill="#5a2a22" />
        </g>
      ))}
    </g>
  );
};

/** Original tabby cat with a tiny antenna & earpiece. Feet at (0,0). */
export const SpyCat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; wired?: boolean; mood?: "calm" | "bored" | "smug" }> = ({
  x,
  y,
  s = 1,
  flip = false,
  wired = true,
  mood = "calm",
}) => {
  const f = useCurrentFrame();
  const tail = Math.sin(f / 6) * 10;
  const blink = f % 70 < 4;
  const lid = mood === "bored" ? 0.55 : mood === "smug" ? 0.4 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M70 -40 C150 -40 160 -120 ${120 + tail} -170`} fill="none" stroke="#0b0b0b" strokeWidth={30} strokeLinecap="round" />
      <path d={`M70 -40 C150 -40 160 -120 ${120 + tail} -170`} fill="none" stroke="#e08a3c" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={-80} rx={95} ry={80} fill="#e08a3c" {...O} />
      <ellipse cx={-10} cy={-70} rx={50} ry={50} fill="#f6d9b0" />
      {/* head */}
      <path d="M-78 -170 L-84 -250 L-30 -205 Z" fill="#e08a3c" {...O} />
      <path d="M78 -170 L84 -250 L30 -205 Z" fill="#e08a3c" {...O} />
      <ellipse cx={0} cy={-170} rx={88} ry={72} fill="#e08a3c" {...O} />
      {[-36, 0, 36].map((d) => (
        <path key={d} d={`M${d - 10} -238 q10 18 20 0`} fill="none" stroke="#b5641f" strokeWidth={6} />
      ))}
      {[-32, 32].map((ex) =>
        blink ? (
          <path key={ex} d={`M${ex - 16} -176 q16 8 32 0`} fill="none" {...O} />
        ) : (
          <g key={ex}>
            <ellipse cx={ex} cy={-178} rx={18} ry={22} fill="#f7f3c8" {...O} />
            <ellipse cx={ex + 3} cy={-176} rx={6} ry={15} fill="#0b0b0b" />
            {lid > 0 && <rect x={ex - 22} y={-204} width={44} height={44 * lid} fill="#e08a3c" stroke="#0b0b0b" strokeWidth={5} />}
          </g>
        ),
      )}
      <path d="M-9 -146 L9 -146 L0 -136 Z" fill="#ff7f9a" stroke="#0b0b0b" strokeWidth={4} />
      <path d="M-14 -126 Q0 -116 14 -126" fill="none" stroke="#0b0b0b" strokeWidth={5} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <line x1={sd * 40} y1={-140} x2={sd * 110} y2={-150} stroke="#0b0b0b" strokeWidth={3} />
          <line x1={sd * 40} y1={-130} x2={sd * 110} y2={-126} stroke="#0b0b0b" strokeWidth={3} />
        </g>
      ))}
      <ellipse cx={-45} cy={-6} rx={32} ry={16} fill="#e08a3c" {...O} />
      <ellipse cx={45} cy={-6} rx={32} ry={16} fill="#e08a3c" {...O} />
      {wired && (
        <g>
          {/* earpiece glow in the right ear + antenna along the back */}
          <circle cx={56} cy={-214} r={9} fill="#38f2ff" />
          <circle cx={56} cy={-214} r={18} fill="#38f2ff" opacity={0.25 + 0.2 * Math.sin(f / 3)} />
          <line x1={-60} y1={-140} x2={-110} y2={-290} stroke="#222" strokeWidth={4} />
          <circle cx={-110} cy={-292} r={8} fill="#ff3b4e" opacity={Math.floor(f / 10) % 2 ? 1 : 0.3} />
        </g>
      )}
    </g>
  );
};

/** Sound-wave arcs emanating from a point */
export const Waves: React.FC<{ x: number; y: number; color?: string; dir?: number }> = ({ x, y, color = "#38f2ff", dir = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const p = ((f / FPS) * 1.2 + i / 3) % 1;
        const r = 20 + p * 90;
        return (
          <path
            key={i}
            d={`M${x} ${y - r} A${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x} ${y + r}`}
            fill="none"
            stroke={color}
            strokeWidth={6}
            opacity={1 - p}
          />
        );
      })}
    </g>
  );
};

/** Mechanical dragonfly drone. Center at (0,0). */
export const DroneFly: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => {
  const f = useCurrentFrame();
  const flap = Math.sin(f * 1.8) * 22;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <ellipse cx={-30} cy={sd * 60} rx={110} ry={26} fill="#cfe9ff" fillOpacity={0.55} stroke="#0b0b0b" strokeWidth={4} transform={`rotate(${sd * (flap - 8)} -10 0)`} />
          <ellipse cx={40} cy={sd * 52} rx={90} ry={22} fill="#cfe9ff" fillOpacity={0.55} stroke="#0b0b0b" strokeWidth={4} transform={`rotate(${sd * (-flap + 8)} 30 0)`} />
        </g>
      ))}
      {/* tail segments */}
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={-60 - i * 28} y={-9} width={26} height={18} rx={7} fill={i % 2 ? "#3d5a73" : "#5b7f9d"} stroke="#0b0b0b" strokeWidth={4} />
      ))}
      <ellipse cx={20} cy={0} rx={55} ry={26} fill="#5b7f9d" stroke="#0b0b0b" strokeWidth={5} />
      <circle cx={88} cy={0} r={28} fill="#2f4558" stroke="#0b0b0b" strokeWidth={5} />
      <circle cx={98} cy={-12} r={11} fill="#ff3b4e" />
      <circle cx={98} cy={12} r={11} fill="#ff3b4e" />
      {/* tiny engine + mic */}
      <rect x={0} y={20} width={34} height={18} rx={4} fill="#9aa3b2" stroke="#0b0b0b" strokeWidth={3} />
      <circle cx={-6} cy={-26} r={6} fill="#38f2ff" />
    </g>
  );
};

export const Bumblebee: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const flap = Math.sin(f * 2.2) * 25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-10} cy={-40} rx={34} ry={20} fill="#e6f4ff" fillOpacity={0.7} stroke="#0b0b0b" strokeWidth={4} transform={`rotate(${-20 + flap} 0 -20)`} />
      <ellipse cx={20} cy={-40} rx={30} ry={18} fill="#e6f4ff" fillOpacity={0.7} stroke="#0b0b0b" strokeWidth={4} transform={`rotate(${20 - flap} 10 -20)`} />
      <ellipse cx={0} cy={0} rx={52} ry={38} fill="#ffcf2e" stroke="#0b0b0b" strokeWidth={5} />
      <rect x={-18} y={-36} width={14} height={72} fill="#0b0b0b" />
      <rect x={10} y={-36} width={14} height={72} fill="#0b0b0b" />
      <circle cx={46} cy={-6} r={18} fill="#0b0b0b" />
    </g>
  );
};

/** Plump grey rat lying on its side; hollow option shows a message capsule. Center bottom at (0,0). */
export const Rat: React.FC<{ x: number; y: number; s?: number; open?: number; stitched?: boolean }> = ({ x, y, s = 1, open = 0, stitched = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M110 -30 C200 -20 230 -70 290 -50" fill="none" stroke="#e8a0aa" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={-60} rx={130} ry={62} fill="#8d8a94" {...O} />
    {open > 0 && (
      <g>
        <ellipse cx={-10} cy={-66} rx={80 * open} ry={30 * open} fill="#3a2028" stroke="#0b0b0b" strokeWidth={4} />
        <rect x={-60 * open} y={-80} width={110 * open} height={26} rx={13} fill="#c9ccd4" stroke="#0b0b0b" strokeWidth={4} />
        <rect x={-30 * open} y={-74} width={40 * open} height={14} fill="#efe6cf" />
      </g>
    )}
    {stitched &&
      Array.from({ length: 6 }, (_, i) => (
        <line key={i} x1={-70 + i * 26} y1={-82} x2={-58 + i * 26} y2={-50} stroke="#0b0b0b" strokeWidth={4} />
      ))}
    <ellipse cx={-150} cy={-70} rx={52} ry={40} fill="#8d8a94" {...O} />
    <circle cx={-130} cy={-112} r={22} fill="#a9a6b0" {...O} />
    <path d="M-170 -80 l12 -12 m0 12 l-12 -12" stroke="#0b0b0b" strokeWidth={4} />
    <circle cx={-200} cy={-66} r={8} fill="#e8a0aa" />
    {[-60, 40].map((lx) => (
      <ellipse key={lx} cx={lx} cy={-6} rx={22} ry={10} fill="#e8a0aa" {...O} />
    ))}
  </g>
);

/** Stink lines rising */
export const Stink: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = "#7fbf3f" }) => {
  const f = useCurrentFrame();
  return (
    <g opacity={0.9}>
      {[-50, 0, 50].map((dx, i) => {
        const o = ((f / 20 + i * 0.33) % 1) * 60;
        return (
          <path
            key={dx}
            d={`M${x + dx} ${y - o} q20 -25 0 -50 q-20 -25 0 -50`}
            fill="none"
            stroke={color}
            strokeWidth={8}
            strokeLinecap="round"
            opacity={1 - o / 60}
          />
        );
      })}
    </g>
  );
};

/* ----------------------------------------------------------- shared end card */
export const EndCard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {children}
      <g opacity={tween(f, [0.6, 1.0], [0, 1])}>
        <rect x={110} y={1520} width={860} height={110} fill={INKC} />
        <text x={540} y={1596} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={56} fill={PAPER} letterSpacing={2}>
          SOURCE: cia.gov
        </text>
      </g>
      <g opacity={tween(f, [1.4, 1.8], [0, 1])}>
        <text x={540} y={1735} textAnchor="middle" fontFamily="Bebas Neue" fontSize={92} fill={STAMP} letterSpacing={3}>
          FOLLOW FOR A NEW FILE DAILY
        </text>
      </g>
    </g>
  );
};
