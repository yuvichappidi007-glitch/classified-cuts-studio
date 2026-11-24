/* Bright, chunky-outline cartoon kit for the KIDS CARTOON MODE shorts.
 * Characters are drawn with their feet at (0, 0).
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, rand } from "../lib/engine";

export const INK = "#1d1d2b";
const SW = 8; // outline width
const o = { stroke: INK, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type Mood = "happy" | "shock" | "smug" | "sad" | "dizzy" | "determined";

/* ------------------------------------------------------------------ faces */
const Eye: React.FC<{ x: number; y: number; r: number; mood: Mood; lookX?: number; lookY?: number; blink?: boolean }> = ({
  x,
  y,
  r,
  mood,
  lookX = 0,
  lookY = 0,
  blink,
}) => {
  const frame = useCurrentFrame();
  if (mood === "dizzy") {
    const a = frame * 20;
    return (
      <g transform={`rotate(${a} ${x} ${y})`}>
        <circle cx={x} cy={y} r={r} fill="#fff" {...o} />
        <path d={`M${x} ${y} m-${r * 0.6} 0 a${r * 0.6} ${r * 0.6} 0 1 1 ${r * 0.6} ${r * 0.6} a${r * 0.35} ${r * 0.35} 0 1 1 0 -${r * 0.7}`} fill="none" stroke={INK} strokeWidth={5} />
      </g>
    );
  }
  if (blink) return <path d={`M${x - r} ${y} Q${x} ${y + r * 0.5} ${x + r} ${y}`} fill="none" {...o} />;
  const big = mood === "shock" ? 1.25 : 1;
  const lid = mood === "smug" ? 0.45 : mood === "determined" ? 0.3 : mood === "sad" ? 0.2 : 0;
  return (
    <g>
      <circle cx={x} cy={y} r={r * big} fill="#fff" {...o} />
      <circle cx={x + lookX * r * 0.35} cy={y + lookY * r * 0.35} r={r * (mood === "shock" ? 0.32 : 0.45)} fill={INK} />
      <circle cx={x + lookX * r * 0.35 + r * 0.15} cy={y + lookY * r * 0.35 - r * 0.15} r={r * 0.13} fill="#fff" />
      {lid > 0 && (
        <path
          d={`M${x - r * 1.05} ${y - r * 0.2 + r * lid * 0.6} L${x + r * 1.05} ${y - r * 0.2 + r * lid * (mood === "sad" ? -0.4 : 0.6)} L${x + r * 1.05} ${y - r * 1.2} L${x - r * 1.05} ${y - r * 1.2} Z`}
          fill="currentColor"
          stroke={INK}
          strokeWidth={6}
        />
      )}
    </g>
  );
};

const Mouth: React.FC<{ x: number; y: number; w: number; mood: Mood; open?: number }> = ({ x, y, w, mood, open = 0 }) => {
  if (mood === "shock" || open > 0.3)
    return <ellipse cx={x} cy={y + 6} rx={w * 0.32} ry={w * (0.3 + open * 0.2)} fill="#7a1f2b" {...o} />;
  if (mood === "sad") return <path d={`M${x - w / 2} ${y + 12} Q${x} ${y - 14} ${x + w / 2} ${y + 12}`} fill="none" {...o} />;
  if (mood === "dizzy") return <path d={`M${x - w / 2} ${y} q${w / 6} -12 ${w / 3} 0 t${w / 3} 0 t${w / 3} 0`} fill="none" {...o} />;
  return (
    <path
      d={`M${x - w / 2} ${y - 4} Q${x} ${y + w * 0.55} ${x + w / 2} ${y - 4} Z`}
      fill="#7a1f2b"
      {...o}
    />
  );
};

/* -------------------------------------------------------------- Grandpa */
export type CharProps = {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  rot?: number; // whole-body rotation (pivot at feet)
  mood?: Mood;
  walk?: number;
  armF?: number;
  armB?: number;
  squash?: number; // 1 = normal, <1 squashed, >1 stretched
  lookX?: number;
  lookY?: number;
  children?: React.ReactNode;
};

const Wrap: React.FC<{ p: CharProps; pivotY?: number; children: React.ReactNode }> = ({ p, pivotY = 0, children }) => {
  const s = p.s ?? 1;
  const sq = p.squash ?? 1;
  return (
    <g
      transform={`translate(${p.x} ${p.y}) rotate(${p.rot ?? 0} 0 ${pivotY * s}) scale(${(p.flip ? -s : s) / Math.sqrt(sq)} ${s * sq})`}
    >
      {children}
    </g>
  );
};

export const Grandpa: React.FC<CharProps & { cane?: boolean }> = (p) => {
  const mood = p.mood ?? "happy";
  const leg = Math.sin(p.walk ?? 0) * 22;
  return (
    <Wrap p={p}>
      {/* back arm */}
      <g transform={`rotate(${p.armB ?? 10} -70 -360)`}>
        <rect x={-95} y={-370} width={46} height={190} rx={23} fill="#2f9e92" {...o} />
        <circle cx={-72} cy={-178} r={26} fill="#f4c7a1" {...o} />
      </g>
      {/* legs */}
      <g transform={`rotate(${leg} -35 -190)`}>
        <rect x={-62} y={-200} width={50} height={190} rx={18} fill="#8a5a3c" {...o} />
        <ellipse cx={-42} cy={-12} rx={46} ry={20} fill="#3b2a20" {...o} />
      </g>
      <g transform={`rotate(${-leg} 35 -190)`}>
        <rect x={12} y={-200} width={50} height={190} rx={18} fill="#8a5a3c" {...o} />
        <ellipse cx={42} cy={-12} rx={46} ry={20} fill="#3b2a20" {...o} />
      </g>
      {/* body: round cardigan */}
      <ellipse cx={0} cy={-300} rx={125} ry={140} fill="#3fb6a8" {...o} />
      <line x1={0} y1={-420} x2={0} y2={-175} stroke={INK} strokeWidth={5} />
      {[-370, -310, -250].map((yy) => (
        <circle key={yy} cx={14} cy={yy} r={9} fill="#ffe14d" stroke={INK} strokeWidth={4} />
      ))}
      {/* head */}
      <g style={{ color: "#f4c7a1" }}>
        <circle cx={0} cy={-520} r={110} fill="#f4c7a1" {...o} />
        {/* white hair tufts + mustache */}
        <ellipse cx={-105} cy={-540} rx={34} ry={44} fill="#fff" {...o} />
        <ellipse cx={105} cy={-540} rx={34} ry={44} fill="#fff" {...o} />
        <path d="M-30 -630 q10 -30 20 0 q10 -30 20 0" fill="none" stroke={INK} strokeWidth={5} />
        <Eye x={-40} y={-545} r={30} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        <Eye x={40} y={-545} r={30} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        {/* glasses */}
        <circle cx={-40} cy={-545} r={42} fill="none" stroke={INK} strokeWidth={6} />
        <circle cx={40} cy={-545} r={42} fill="none" stroke={INK} strokeWidth={6} />
        <line x1={-2} y1={-548} x2={2} y2={-548} stroke={INK} strokeWidth={6} />
        {/* eyebrows */}
        <path d={mood === "shock" ? "M-70 -610 q30 -22 55 -4" : "M-70 -598 q30 -12 55 0"} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        <path d={mood === "shock" ? "M70 -610 q-30 -22 -55 -4" : "M70 -598 q-30 -12 -55 0"} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        <ellipse cx={0} cy={-495} rx={30} ry={26} fill="#f0a07c" {...o} />
        <Mouth x={0} y={-445} w={56} mood={mood} />
        <path d="M-70 -462 Q-35 -490 0 -470 Q35 -490 70 -462 Q35 -455 0 -462 Q-35 -455 -70 -462 Z" fill="#fff" {...o} />
      </g>
      {/* front arm (+cane) */}
      <g transform={`rotate(${p.armF ?? -10} 70 -360)`}>
        <rect x={48} y={-370} width={46} height={190} rx={23} fill="#3fb6a8" {...o} />
        {p.cane !== false && (
          <path d="M72 -180 L72 20 M72 -180 q0 -45 -40 -45" fill="none" stroke="#7a4b2a" strokeWidth={18} strokeLinecap="round" />
        )}
        <circle cx={72} cy={-178} r={26} fill="#f4c7a1" {...o} />
        <g transform="translate(72 -178)">{p.children}</g>
      </g>
    </Wrap>
  );
};

/* -------------------------------------------------------------------- Kid */
export const Kid: React.FC<CharProps> = (p) => {
  const mood = p.mood ?? "happy";
  const leg = Math.sin(p.walk ?? 0) * 25;
  return (
    <Wrap p={p}>
      <g transform={`rotate(${p.armB ?? 10} -60 -300)`}>
        <rect x={-85} y={-310} width={40} height={150} rx={20} fill="#ffcf3a" {...o} />
        <circle cx={-65} cy={-158} r={22} fill="#c98a5e" {...o} />
      </g>
      <g transform={`rotate(${leg} -28 -150)`}>
        <rect x={-50} y={-160} width={42} height={150} rx={16} fill="#c98a5e" {...o} />
        <ellipse cx={-32} cy={-12} rx={40} ry={18} fill="#e84855" {...o} />
      </g>
      <g transform={`rotate(${-leg} 28 -150)`}>
        <rect x={8} y={-160} width={42} height={150} rx={16} fill="#c98a5e" {...o} />
        <ellipse cx={32} cy={-12} rx={40} ry={18} fill="#e84855" {...o} />
      </g>
      <path d="M-70 -200 L70 -200 L75 -130 L-75 -130 Z" fill="#3a6ea5" {...o} />
      <rect x={-85} y={-340} width={170} height={150} rx={50} fill="#ffcf3a" {...o} />
      <rect x={-80} y={-290} width={160} height={22} fill="#ff8c42" />
      <rect x={-80} y={-245} width={160} height={22} fill="#ff8c42" />
      <g style={{ color: "#c98a5e" }}>
        <circle cx={0} cy={-445} r={105} fill="#c98a5e" {...o} />
        <Eye x={-38} y={-455} r={30} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        <Eye x={38} y={-455} r={30} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        <Mouth x={0} y={-395} w={60} mood={mood} />
        <circle cx={-70} cy={-405} r={14} fill="#ff8c8c" opacity={0.6} />
        <circle cx={70} cy={-405} r={14} fill="#ff8c8c" opacity={0.6} />
        {/* red cap */}
        <path d="M-100 -480 Q-100 -570 0 -572 Q100 -570 100 -480 Z" fill="#e84855" {...o} />
        <path d="M60 -490 Q150 -500 165 -478 Q120 -470 60 -476 Z" fill="#e84855" {...o} />
        <circle cx={0} cy={-572} r={12} fill="#e84855" {...o} />
      </g>
      <g transform={`rotate(${p.armF ?? -10} 60 -300)`}>
        <rect x={45} y={-310} width={40} height={150} rx={20} fill="#ffcf3a" {...o} />
        <circle cx={65} cy={-158} r={22} fill="#c98a5e" {...o} />
        <g transform="translate(65 -158)">{p.children}</g>
      </g>
    </Wrap>
  );
};

/* -------------------------------------------------------------------- Cat */
export const Cat: React.FC<CharProps> = (p) => {
  const frame = useCurrentFrame();
  const mood = p.mood ?? "happy";
  const tail = Math.sin(frame / 6) * 12;
  return (
    <Wrap p={p}>
      <path
        d={`M90 -60 C220 -60 230 -200 ${170 + tail} -280`}
        fill="none"
        stroke={INK}
        strokeWidth={46}
        strokeLinecap="round"
      />
      <path d={`M90 -60 C220 -60 230 -200 ${170 + tail} -280`} fill="none" stroke="#ff9f43" strokeWidth={30} strokeLinecap="round" />
      <ellipse cx={0} cy={-130} rx={140} ry={130} fill="#ff9f43" {...o} />
      <ellipse cx={0} cy={-110} rx={80} ry={80} fill="#ffe0b8" />
      <ellipse cx={-60} cy={-10} rx={45} ry={24} fill="#ff9f43" {...o} />
      <ellipse cx={60} cy={-10} rx={45} ry={24} fill="#ff9f43" {...o} />
      <g style={{ color: "#ff9f43" }}>
        <path d="M-110 -330 L-120 -440 L-40 -380 Z" fill="#ff9f43" {...o} />
        <path d="M110 -330 L120 -440 L40 -380 Z" fill="#ff9f43" {...o} />
        <path d="M-100 -360 L-106 -415 L-62 -382 Z" fill="#ffb3c1" />
        <path d="M100 -360 L106 -415 L62 -382 Z" fill="#ffb3c1" />
        <ellipse cx={0} cy={-300} rx={135} ry={115} fill="#ff9f43" {...o} />
        {[-60, 0, 60].map((dx) => (
          <path key={dx} d={`M${dx - 14} -410 q14 26 28 0`} fill="none" stroke="#e07b1a" strokeWidth={8} />
        ))}
        <Eye x={-48} y={-315} r={36} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        <Eye x={48} y={-315} r={36} mood={mood} lookX={p.lookX} lookY={p.lookY} />
        <path d="M-12 -262 L12 -262 L0 -248 Z" fill="#ff6b8a" stroke={INK} strokeWidth={4} />
        <Mouth x={0} y={-232} w={46} mood={mood} />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <line x1={sd * 60} y1={-255} x2={sd * 150} y2={-270} stroke={INK} strokeWidth={4} />
            <line x1={sd * 60} y1={-242} x2={sd * 150} y2={-236} stroke={INK} strokeWidth={4} />
          </g>
        ))}
      </g>
      {/* front paws/arms for reaching */}
      <g transform={`rotate(${p.armF ?? 0} 70 -170)`}>
        <rect x={50} y={-180} width={40} height={110} rx={20} fill="#ff9f43" {...o} />
        <g transform="translate(70 -70)">{p.children}</g>
      </g>
      <g transform={`rotate(${p.armB ?? 0} -70 -170)`}>
        <rect x={-90} y={-180} width={40} height={110} rx={20} fill="#ff9f43" {...o} />
      </g>
    </Wrap>
  );
};

/* ------------------------------------------------------------------ Mouse */
export const Mouse: React.FC<CharProps> = (p) => {
  const mood = p.mood ?? "smug";
  return (
    <Wrap p={p}>
      <path d="M50 -30 C150 -20 140 -120 200 -110" fill="none" stroke="#ff9fb2" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={0} cy={-70} rx={70} ry={66} fill="#a4b0be" {...o} />
      <g style={{ color: "#a4b0be" }}>
        <circle cx={-62} cy={-210} r={48} fill="#a4b0be" {...o} />
        <circle cx={62} cy={-210} r={48} fill="#a4b0be" {...o} />
        <circle cx={-62} cy={-210} r={28} fill="#ffb3c1" />
        <circle cx={62} cy={-210} r={28} fill="#ffb3c1" />
        <ellipse cx={0} cy={-165} rx={70} ry={62} fill="#a4b0be" {...o} />
        <Eye x={-26} y={-175} r={18} mood={mood} />
        <Eye x={26} y={-175} r={18} mood={mood} />
        <circle cx={0} cy={-140} r={10} fill="#ff6b8a" stroke={INK} strokeWidth={4} />
        <Mouth x={0} y={-122} w={30} mood={mood === "smug" ? "happy" : mood} />
      </g>
      <g transform={`rotate(${p.armF ?? -40} 40 -90)`}>
        <rect x={28} y={-96} width={24} height={60} rx={12} fill="#a4b0be" {...o} />
        <g transform="translate(40 -36)">{p.children}</g>
      </g>
    </Wrap>
  );
};

/* -------------------------------------------------------------------- Dog */
export const Dog: React.FC<CharProps & { tongue?: boolean }> = (p) => {
  const frame = useCurrentFrame();
  const mood = p.mood ?? "happy";
  const wag = Math.sin(frame / 2.5) * 20;
  const leg = Math.sin(p.walk ?? 0) * 18;
  return (
    <Wrap p={p}>
      <g transform={`rotate(${wag} -150 -170)`}>
        <path d="M-150 -170 Q-220 -230 -210 -290" fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" />
        <path d="M-150 -170 Q-220 -230 -210 -290" fill="none" stroke="#c47a3f" strokeWidth={22} strokeLinecap="round" />
      </g>
      {[-100, -40, 50, 110].map((lx, i) => (
        <g key={lx} transform={`rotate(${i % 2 ? leg : -leg} ${lx} -100)`}>
          <rect x={lx - 20} y={-110} width={40} height={110} rx={16} fill="#f6efe6" {...o} />
        </g>
      ))}
      <ellipse cx={0} cy={-150} rx={170} ry={90} fill="#f6efe6" {...o} />
      <path d="M-120 -215 Q-40 -260 40 -220 Q20 -150 -110 -160 Z" fill="#c47a3f" />
      <g style={{ color: "#f6efe6" }}>
        <ellipse cx={150} cy={-300} rx={105} ry={95} fill="#f6efe6" {...o} />
        <path d="M80 -360 Q140 -400 210 -365 L200 -330 Q150 -350 95 -320 Z" fill="#c47a3f" />
        <ellipse cx={240} cy={-270} rx={46} ry={36} fill="#f6efe6" {...o} />
        <circle cx={278} cy={-282} r={16} fill={INK} />
        <Eye x={130} y={-320} r={24} mood={mood} lookX={p.lookX ?? 0.4} lookY={p.lookY} />
        <Eye x={190} y={-320} r={24} mood={mood} lookX={p.lookX ?? 0.4} lookY={p.lookY} />
        {p.tongue !== false && <path d="M235 -240 q10 40 30 0 Z" fill="#ff6b8a" stroke={INK} strokeWidth={5} />}
        <path d="M60 -350 Q20 -300 50 -220 Q90 -260 95 -330 Z" fill="#8a4f24" {...o} />
        <path d="M200 -380 Q250 -400 260 -360" fill="none" />
      </g>
      <g transform="translate(150 -200)">{p.children}</g>
    </Wrap>
  );
};

/* ----------------------------------------------------------------- Monkey */
export const Monkey: React.FC<CharProps> = (p) => {
  const mood = p.mood ?? "happy";
  return (
    <Wrap p={p}>
      <path d="M60 -80 C180 -60 170 -220 110 -230" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d="M60 -80 C180 -60 170 -220 110 -230" fill="none" stroke="#8d5b3a" strokeWidth={16} strokeLinecap="round" />
      <ellipse cx={0} cy={-120} rx={90} ry={110} fill="#8d5b3a" {...o} />
      <ellipse cx={0} cy={-105} rx={55} ry={70} fill="#f2c9a0" />
      <g style={{ color: "#8d5b3a" }}>
        <circle cx={-95} cy={-300} r={36} fill="#f2c9a0" {...o} />
        <circle cx={95} cy={-300} r={36} fill="#f2c9a0" {...o} />
        <circle cx={0} cy={-300} r={95} fill="#8d5b3a" {...o} />
        <path d="M-70 -300 Q-70 -360 -10 -340 Q0 -370 10 -340 Q70 -360 70 -300 Q70 -220 0 -225 Q-70 -220 -70 -300 Z" fill="#f2c9a0" />
        <Eye x={-30} y={-310} r={24} mood={mood} />
        <Eye x={30} y={-310} r={24} mood={mood} />
        <Mouth x={0} y={-258} w={50} mood={mood} />
      </g>
    </Wrap>
  );
};

/* ------------------------------------------------------------- backgrounds */
export const Sky: React.FC<{ top?: string; bottom?: string }> = ({ top = "#5ec8ff", bottom = "#c9f0ff" }) => (
  <>
    <defs>
      <linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#ksky)" />
  </>
);

export const Sun: React.FC<{ x?: number; y?: number }> = ({ x = 860, y = 300 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`rotate(${frame * 0.6} ${x} ${y})`}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${x} ${y - 120} L${x - 18} ${y - 170} L${x + 18} ${y - 170} Z`} fill="#ffd23f" transform={`rotate(${i * 30} ${x} ${y})`} />
      ))}
      <circle cx={x} cy={y} r={95} fill="#ffe14d" {...o} />
    </g>
  );
};

export const Clouds: React.FC<{ drift?: number }> = ({ drift = 0.6 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[
        { x: 120, y: 420, s: 1 },
        { x: 640, y: 620, s: 0.8 },
        { x: 360, y: 220, s: 0.6 },
      ].map((c, i) => {
        const x = ((c.x + frame * drift * (1 + i * 0.3)) % 1400) - 200;
        return (
          <g key={i} transform={`translate(${x} ${c.y}) scale(${c.s})`}>
            <path d="M0 0 a60 60 0 0 1 90 -50 a80 80 0 0 1 150 10 a55 55 0 0 1 60 90 Z" fill="#fff" {...o} />
          </g>
        );
      })}
    </g>
  );
};

export const Park: React.FC<{ ground?: number }> = ({ ground = 1450 }) => (
  <g>
    <Sky />
    <Sun />
    <Clouds />
    <path d={`M-50 ${ground - 150} Q270 ${ground - 330} 600 ${ground - 170} T1150 ${ground - 200} L1150 2000 L-50 2000 Z`} fill="#7ed957" {...o} />
    <path d={`M-50 ${ground - 40} Q540 ${ground - 110} 1150 ${ground - 40} L1150 2000 L-50 2000 Z`} fill="#5cc23a" {...o} />
    {/* tree */}
    <g transform={`translate(880 ${ground - 120})`}>
      <rect x={-25} y={-260} width={50} height={260} fill="#8a5a3c" {...o} />
      <circle cx={0} cy={-330} r={130} fill="#3fa34d" {...o} />
      <circle cx={-90} cy={-260} r={80} fill="#3fa34d" {...o} />
      <circle cx={90} cy={-260} r={80} fill="#3fa34d" {...o} />
    </g>
    <rect x={-50} y={ground} width={1180} height={600} fill="#e8c48a" {...o} />
    <rect x={-50} y={ground + 30} width={1180} height={8} fill="#d4a967" />
  </g>
);

export const Kitchen: React.FC<{ shelfY?: number }> = ({ shelfY = 520 }) => (
  <g>
    <rect width="1080" height="1920" fill="#ffe8d1" />
    {Array.from({ length: 12 }, (_, r) =>
      Array.from({ length: 7 }, (_, c) =>
        (r + c) % 2 ? <rect key={`${r}-${c}`} x={c * 160} y={900 + r * 90} width={160} height={90} fill="#ffd6b0" /> : null,
      ),
    )}
    {/* window */}
    <rect x={90} y={760} width={360} height={360} rx={20} fill="#9be3ff" {...o} />
    <line x1={270} y1={760} x2={270} y2={1120} stroke={INK} strokeWidth={SW} />
    <line x1={90} y1={940} x2={450} y2={940} stroke={INK} strokeWidth={SW} />
    {/* high shelf */}
    <rect x={560} y={shelfY} width={480} height={40} rx={8} fill="#b07a4f" {...o} />
    <path d={`M600 ${shelfY + 40} L640 ${shelfY + 120} M1000 ${shelfY + 40} L960 ${shelfY + 120}`} stroke={INK} strokeWidth={SW} />
    {/* floor */}
    <rect x={-20} y={1560} width={1120} height={400} fill="#c9935f" {...o} />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={i * 200} y1={1560} x2={i * 200 - 80} y2={1920} stroke="#a8774a" strokeWidth={6} />
    ))}
  </g>
);

export const Backyard: React.FC<{ ground?: number }> = ({ ground = 1500 }) => (
  <g>
    <Sky />
    <Sun x={200} y={280} />
    <Clouds />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M${i * 100 - 10} ${ground} L${i * 100 - 10} ${ground - 300} L${i * 100 + 35} ${ground - 350} L${i * 100 + 80} ${ground - 300} L${i * 100 + 80} ${ground} Z`} fill="#f7f1e3" {...o} />
    ))}
    <rect x={-50} y={ground - 240} width={1180} height={30} fill="#f7f1e3" {...o} />
    <rect x={-50} y={ground} width={1180} height={600} fill="#6cc644" {...o} />
    {Array.from({ length: 30 }, (_, i) => (
      <path key={i} d={`M${i * 40} ${ground + 40 + (i % 3) * 60} l10 -26 l10 26`} fill="none" stroke="#4fa52e" strokeWidth={6} />
    ))}
  </g>
);

export const Space: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width="1080" height="1920" fill="#16134a" />
      {Array.from({ length: 80 }, (_, i) => {
        const tw = 0.5 + 0.5 * Math.sin(frame / 6 + i);
        return <circle key={i} cx={((rand(i) + 1) / 2) * 1080} cy={((rand(i + 50) + 1) / 2) * 1920} r={3 + (i % 3) * 2} fill="#fff" opacity={tw} />;
      })}
      <g transform="translate(800 520)">
        <circle r={190} fill="#f1f2f6" {...o} />
        <circle cx={-60} cy={-40} r={36} fill="#dfe4ea" stroke={INK} strokeWidth={5} />
        <circle cx={70} cy={50} r={26} fill="#dfe4ea" stroke={INK} strokeWidth={5} />
        <circle cx={-10} cy={90} r={18} fill="#dfe4ea" stroke={INK} strokeWidth={5} />
      </g>
      <g transform="translate(160 1500)">
        <circle r={120} fill="#4dabf7" {...o} />
        <path d="M-80 -40 q40 -40 80 0 q30 30 60 0 L80 60 q-40 40 -100 10 Z" fill="#69db7c" />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ props */
export const BananaPeel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={16} fill="#000" opacity={0.15} />
    <path d="M0 -20 Q-90 -40 -110 0 Q-60 -10 -10 -5 Z" fill="#ffe14d" {...o} />
    <path d="M0 -20 Q90 -40 110 0 Q60 -10 10 -5 Z" fill="#ffd23f" {...o} />
    <path d="M0 -20 Q-20 -80 -60 -90 Q-20 -60 -5 -10 Z" fill="#ffe14d" {...o} />
    <path d="M0 -20 Q25 -70 55 -75 Q20 -50 5 -10 Z" fill="#ffd23f" {...o} />
    <rect x={-10} y={-50} width={20} height={34} rx={6} fill="#8a5a3c" {...o} />
  </g>
);

export const Banana: React.FC<{ x: number; y: number; s?: number; rot?: number; bitten?: number }> = ({ x, y, s = 1, rot = 0, bitten = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-80 -20 Q0 60 90 -40 Q100 -60 85 -60 Q10 20 -70 -40 Z" fill="#ffe14d" {...o} />
    <rect x={80} y={-80} width={16} height={26} rx={5} fill="#8a5a3c" {...o} />
    {bitten > 0 && <circle cx={-80} cy={-30} r={30 * bitten + 5} fill="currentColor" />}
  </g>
);

export const Skateboard: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-170 -40 Q-190 -40 -190 -60 L-150 -50 L150 -50 L190 -60 Q190 -40 170 -40 Z" fill="#9b5de5" {...o} />
    <circle cx={-110} cy={-18} r={22} fill="#ffe14d" {...o} />
    <circle cx={110} cy={-18} r={22} fill="#ffe14d" {...o} />
  </g>
);

export const Bench: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-230} y={-200} width={460} height={34} rx={10} fill="#c0763a" {...o} />
    <rect x={-230} y={-140} width={460} height={34} rx={10} fill="#c0763a" {...o} />
    <rect x={-250} y={-100} width={500} height={40} rx={10} fill="#d98b4b" {...o} />
    <rect x={-210} y={-60} width={24} height={60} fill="#555" {...o} />
    <rect x={186} y={-60} width={24} height={60} fill="#555" {...o} />
  </g>
);

export const CookieJar: React.FC<{ x: number; y: number; s?: number; lid?: number; cookie?: boolean }> = ({ x, y, s = 1, lid = 0, cookie = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 -20 Q-130 -150 -90 -220 L90 -220 Q130 -150 110 -20 Q0 10 -110 -20 Z" fill="#bde0fe" fillOpacity={0.85} {...o} />
    {cookie && <Cookie x={0} y={-90} s={0.9} />}
    <rect x={-80} y={-150} width={160} height={50} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
    <text x={0} y={-112} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={34} fill="#e84855">COOKIES</text>
    <g transform={`translate(${lid * 140} ${-lid * 160}) rotate(${lid * 40} 0 -230)`}>
      <rect x={-100} y={-250} width={200} height={34} rx={14} fill="#e84855" {...o} />
      <circle cx={0} cy={-262} r={18} fill="#e84855" {...o} />
    </g>
  </g>
);

export const Cookie: React.FC<{ x: number; y: number; s?: number; bite?: boolean }> = ({ x, y, s = 1, bite = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={50} fill="#d9a066" {...o} />
    {bite && <circle cx={42} cy={-30} r={24} fill="#bde0fe" stroke={INK} strokeWidth={SW} />}
    {[
      [-18, -15],
      [15, -5],
      [-5, 20],
      [22, 22],
      [-25, 12],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r={8} fill="#5a3418" />
    ))}
  </g>
);

export const Pillows: React.FC<{ x: number; y: number; n?: number; wobble?: number; fall?: number }> = ({ x, y, n = 6, wobble = 0, fall = 0 }) => {
  const colors = ["#ff6b8a", "#4dabf7", "#ffe14d", "#69db7c", "#b197fc", "#ffa94d"];
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => {
        const sway = Math.sin(wobble + i * 0.5) * i * 8 * (1 - fall);
        const fx = fall * (i % 2 ? 1 : -1) * (80 + i * 70);
        const fy = fall * (i * 120);
        const fr = fall * (i % 2 ? 1 : -1) * (30 + i * 15);
        return (
          <g key={i} transform={`translate(${sway + fx} ${-i * 110 + fy}) rotate(${fr})`}>
            <rect x={-150} y={-110} width={300} height={110} rx={50} fill={colors[i % 6]} {...o} />
          </g>
        );
      })}
    </g>
  );
};

export const Balloons: React.FC<{ x: number; y: number; n?: number; popped?: number }> = ({ x, y, n = 5, popped = 0 }) => {
  const frame = useCurrentFrame();
  const colors = ["#ff6b8a", "#4dabf7", "#ffe14d", "#69db7c", "#b197fc"];
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => {
        if (i < popped) return null;
        const bx = (i - (n - 1) / 2) * 90 + Math.sin(frame / 10 + i) * 8;
        const by = -360 - (i % 2) * 70;
        return (
          <g key={i}>
            <path d={`M0 0 Q${bx * 0.5} ${by / 2} ${bx} ${by + 70}`} fill="none" stroke={INK} strokeWidth={4} />
            <ellipse cx={bx} cy={by} rx={62} ry={74} fill={colors[i]} {...o} />
            <ellipse cx={bx - 20} cy={by - 30} rx={12} ry={18} fill="#fff" opacity={0.7} />
          </g>
        );
      })}
    </g>
  );
};

export const Spoon: React.FC<{ x: number; y: number; angle?: number; s?: number }> = ({ x, y, angle = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 0 L0 -80 L120 0 Z" fill="#ffa94d" {...o} />
    <g transform={`rotate(${angle} 0 -80)`}>
      <rect x={-330} y={-96} width={420} height={32} rx={16} fill="#ced4da" {...o} />
      <ellipse cx={-360} cy={-110} rx={90} ry={50} fill="#dee2e6" {...o} />
    </g>
  </g>
);

export const Soda: React.FC<{ x: number; y: number; s?: number; rot?: number; level?: number }> = ({ x, y, s = 1, rot = 0, level = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70 0 L-70 -260 Q-70 -320 -30 -340 L-30 -400 L30 -400 L30 -340 Q70 -320 70 -260 L70 0 Z" fill="#c3f0ff" fillOpacity={0.7} {...o} />
    <clipPath id="sodaclip">
      <path d="M-66 -4 L-66 -258 Q-66 -316 -26 -336 L-26 -396 L26 -396 L26 -336 Q66 -316 66 -258 L66 -4 Z" />
    </clipPath>
    <g clipPath="url(#sodaclip)">
      <rect x={-80} y={-400 * level} width={160} height={400} fill="#e8590c" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={-30 + i * 15} cy={-50 - i * 50} r={8} fill="#fff" opacity={0.6} />
      ))}
    </g>
    <rect x={-72} y={-220} width={144} height={90} fill="#e84855" stroke={INK} strokeWidth={5} />
    <text x={0} y={-160} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={44} fill="#fff">FIZZ</text>
    <rect x={-36} y={-430} width={72} height={34} rx={6} fill="#e84855" {...o} />
  </g>
);

export const Rocket: React.FC<{ x: number; y: number; s?: number; rot?: number; flame?: number }> = ({ x, y, s = 1, rot = 0, flame = 0 }) => {
  const frame = useCurrentFrame();
  const fl = flame * (0.85 + 0.15 * Math.sin(frame * 1.3));
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {flame > 0 && (
        <g>
          <path d={`M-60 0 Q0 ${260 * fl} 60 0 Z`} fill="#ff922b" {...o} />
          <path d={`M-30 0 Q0 ${150 * fl} 30 0 Z`} fill="#ffe14d" />
        </g>
      )}
      <path d="M-110 0 L-170 60 L-170 -60 L-110 -120 Z" fill="#e84855" {...o} />
      <path d="M110 0 L170 60 L170 -60 L110 -120 Z" fill="#e84855" {...o} />
      <rect x={-110} y={-420} width={220} height={420} rx={10} fill="#d4a373" {...o} />
      <path d="M-110 -420 L0 -580 L110 -420 Z" fill="#e84855" {...o} />
      <circle cx={0} cy={-300} r={56} fill="#9be3ff" {...o} />
      <text x={0} y={-120} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={42} fill={INK}>BURP-1</text>
      <path d="M-90 -200 L-60 -170 M60 -60 L90 -30" stroke="#a87d50" strokeWidth={6} />
    </g>
  );
};

export const Fridge: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-150} y={-700} width={300} height={700} rx={30} fill="#e9ecef" {...o} />
    <line x1={-150} y1={-460} x2={150} y2={-460} stroke={INK} strokeWidth={SW} />
    <rect x={100} y={-640} width={18} height={120} rx={9} fill="#adb5bd" {...o} />
    <rect x={100} y={-400} width={18} height={160} rx={9} fill="#adb5bd" {...o} />
  </g>
);

/* --------------------------------------------------------------- effects */
export const Burst: React.FC<{ x: number; y: number; text: string; t: number; color?: string; size?: number }> = ({
  x,
  y,
  text,
  t,
  color = "#ffe14d",
  size = 1,
}) => {
  if (t <= 0 || t > 1.2) return null;
  const sc = Math.min(1, t * 6) * (1 + 0.08 * Math.sin(t * 30)) * size;
  const pts = Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 ? 120 : 200;
    const a = (i / 24) * Math.PI * 2;
    return `${Math.cos(a) * r},${Math.sin(a) * r * 0.8}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(-8)`} opacity={t > 0.9 ? (1.2 - t) / 0.3 : 1}>
      <polygon points={pts} fill={color} {...o} />
      <text y={26} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={84} fill="#e84855" stroke={INK} strokeWidth={6} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

export const DizzyStars: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 110 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const a = frame / 5 + (i * Math.PI * 2) / 3;
        const sx = x + Math.cos(a) * r;
        const sy = y + Math.sin(a) * r * 0.3;
        return (
          <path
            key={i}
            transform={`translate(${sx} ${sy}) scale(0.9)`}
            d="M0 -30 L9 -9 L30 -9 L13 5 L19 27 L0 14 L-19 27 L-13 5 L-30 -9 L-9 -9 Z"
            fill="#ffe14d"
            stroke={INK}
            strokeWidth={4}
          />
        );
      })}
    </g>
  );
};

export const SpeedLines: React.FC<{ dir?: number; opacity?: number }> = ({ dir = 1, opacity = 0.7 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: 14 }, (_, i) => {
        const y = 200 + i * 120 + rand(i) * 40;
        const len = 200 + ((rand(i + 3) + 1) / 2) * 300;
        const x = (((rand(i + 7) + 1) / 2) * 1400 - frame * 60 * dir) % 1400;
        const xx = dir > 0 ? ((x % 1400) + 1400) % 1400 - 200 : x;
        return <line key={i} x1={xx} y1={y} x2={xx + len} y2={y} stroke="#fff" strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const Puff: React.FC<{ x: number; y: number; t: number; color?: string }> = ({ x, y, t, color = "#ffffff" }) =>
  t <= 0 || t > 1 ? null : (
    <g opacity={1 - t}>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * t * 160} cy={y + Math.sin(a) * t * 70} r={30 + t * 40} fill={color} stroke={INK} strokeWidth={5} />;
      })}
    </g>
  );

/** Little helper: a looping bob for idle characters */
export const bob = (frame: number, speed = 6, amp = 8) => Math.sin(frame / speed) * amp;
export const secs = (frame: number) => frame / FPS;
