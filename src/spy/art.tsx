/* Neo-noir vector art kit for the SPY MODE shorts.
 * Every figure is drawn with its feet at (0, 0) so it can be placed with x/y.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, rand } from "../lib/engine";

export const NEON = "#38f2ff";
export const RED = "#ff3b4e";
export const GOLD = "#f5c451";

/* ------------------------------------------------------------ backgrounds */
export const NightSky: React.FC<{ hue?: string }> = ({ hue = "#0d1b3a" }) => (
  <>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#020409" />
        <stop offset="0.7" stopColor={hue} />
        <stop offset="1" stopColor="#1b2a4a" />
      </linearGradient>
    </defs>
    <rect width="1080" height="1920" fill="url(#sky)" />
  </>
);

export const Skyline: React.FC<{ y?: number; parallax?: number; seed?: number }> = ({
  y = 1300,
  parallax = 0,
  seed = 1,
}) => {
  const frame = useCurrentFrame();
  const blds = Array.from({ length: 14 }, (_, i) => {
    const w = 110 + ((rand(i * 3 + seed) + 1) / 2) * 90;
    const h = 250 + ((rand(i * 7 + seed) + 1) / 2) * 520;
    return { w, h };
  });
  let x = -200 - (parallax % 400);
  return (
    <g>
      {blds.map((b, i) => {
        const bx = x;
        x += b.w + 6;
        return (
          <g key={i}>
            <rect x={bx} y={y - b.h} width={b.w} height={b.h + 800} fill={i % 2 ? "#0a1122" : "#0d1630"} />
            {Array.from({ length: Math.floor(b.h / 60) }, (_, r) =>
              Array.from({ length: 3 }, (_, c) => {
                const lit = rand(i * 31 + r * 7 + c + seed) > 0.25;
                const flick = rand(i + r + c + Math.floor(frame / 40)) > 0.97;
                return lit && !flick ? (
                  <rect
                    key={`${r}-${c}`}
                    x={bx + 18 + c * ((b.w - 36) / 3)}
                    y={y - b.h + 30 + r * 60}
                    width={(b.w - 60) / 3}
                    height={26}
                    fill={rand(i * r + c) > 0.6 ? "#ffd27a" : "#5fb8ff"}
                    opacity={0.55}
                  />
                ) : null;
              }),
            )}
          </g>
        );
      })}
    </g>
  );
};

export const Moon: React.FC<{ x?: number; y?: number }> = ({ x = 820, y = 360 }) => (
  <g>
    <circle cx={x} cy={y} r={170} fill="#cfe6ff" opacity={0.08} />
    <circle cx={x} cy={y} r={110} fill="#e8f2ff" />
    <circle cx={x + 30} cy={y - 20} r={22} fill="#c9d8ea" />
    <circle cx={x - 35} cy={y + 30} r={14} fill="#c9d8ea" />
  </g>
);

export const Rain: React.FC<{ count?: number; opacity?: number }> = ({ count = 70, opacity = 0.35 }) => {
  const frame = useCurrentFrame();
  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, i) => {
        const x = ((rand(i) + 1) / 2) * 1180 - 50;
        const speed = 55 + ((rand(i + 5) + 1) / 2) * 30;
        const y = (((rand(i + 9) + 1) / 2) * 2200 + frame * speed) % 2200 - 200;
        return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 70} stroke="#9fc7ff" strokeWidth={3} />;
      })}
    </g>
  );
};

export const Cafe: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker = rand(Math.floor(frame / 3)) > 0.92 ? 0.35 : 1;
  return (
    <g>
      <rect width="1080" height="1920" fill="#140b14" />
      {/* brick rows */}
      {Array.from({ length: 30 }, (_, r) => (
        <g key={r} opacity={0.35}>
          {Array.from({ length: 8 }, (_, c) => (
            <rect
              key={c}
              x={c * 150 - (r % 2) * 75}
              y={r * 52}
              width={144}
              height={46}
              fill="#2a1420"
            />
          ))}
        </g>
      ))}
      {/* rainy window */}
      <rect x={90} y={300} width={900} height={620} fill="#0a1630" stroke="#3a2a35" strokeWidth={24} />
      <g clipPath="url(#win)">
        <clipPath id="win">
          <rect x={102} y={312} width={876} height={596} />
        </clipPath>
        <Skyline y={960} seed={4} />
        <Rain count={40} opacity={0.5} />
      </g>
      <line x1={540} y1={300} x2={540} y2={920} stroke="#3a2a35" strokeWidth={18} />
      {/* neon sign */}
      <text
        x={540}
        y={230}
        textAnchor="middle"
        fontFamily="Bebas Neue"
        fontSize={150}
        fill="#ff4fa3"
        opacity={flicker}
        style={{ filter: "drop-shadow(0 0 18px #ff4fa3) drop-shadow(0 0 40px #ff4fa3)" }}
      >
        CAFÉ NOIR
      </text>
      {/* counter */}
      <rect x={0} y={1380} width={1080} height={540} fill="#2b1a12" />
      <rect x={0} y={1360} width={1080} height={40} fill="#5a3b26" />
      <rect x={0} y={1360} width={1080} height={6} fill="#ffb37a" opacity={0.5} />
      {/* pendant lights */}
      {[260, 820].map((x) => (
        <g key={x}>
          <line x1={x} y1={0} x2={x} y2={980} stroke="#000" strokeWidth={4} />
          <path d={`M${x - 70} 1040 L${x - 30} 980 L${x + 30} 980 L${x + 70} 1040 Z`} fill="#c08a3e" />
          <ellipse cx={x} cy={1050} rx={180} ry={40} fill="#ffcf8a" opacity={0.15} />
        </g>
      ))}
    </g>
  );
};

export const Bunker: React.FC = () => {
  const frame = useCurrentFrame();
  const sweep = (frame / FPS) * 220;
  return (
    <g>
      <rect width="1080" height="1920" fill="#15171c" />
      {Array.from({ length: 8 }, (_, r) => (
        <line key={r} x1={0} y1={r * 260 + 80} x2={1080} y2={r * 260 + 80} stroke="#0c0d10" strokeWidth={6} />
      ))}
      {Array.from({ length: 5 }, (_, c) => (
        <line key={c} x1={c * 260 + 30} y1={0} x2={c * 260 + 30} y2={1920} stroke="#0c0d10" strokeWidth={6} />
      ))}
      {/* rotating red emergency light */}
      <circle cx={540} cy={140} r={50} fill={RED} />
      <g transform={`rotate(${sweep} 540 140)`} opacity={0.22}>
        <path d="M540 140 L-400 -300 L-400 600 Z" fill={RED} />
      </g>
      <rect x={0} y={1500} width={1080} height={420} fill="#0e0f13" />
      <AlarmWash />
    </g>
  );
};

const AlarmWash: React.FC = () => {
  const frame = useCurrentFrame();
  const o = 0.12 + 0.12 * Math.sin((frame / FPS) * Math.PI * 2 * 1.2);
  return <rect width="1080" height="1920" fill={RED} opacity={o} />;
};

export const Rooftop: React.FC<{ y?: number; scroll?: number }> = ({ y = 1500, scroll = 0 }) => (
  <g>
    <rect x={-50} y={y} width={1200} height={600} fill="#06080f" />
    <rect x={-50} y={y} width={1200} height={14} fill={NEON} opacity={0.35} />
    {/* vents / antennas scrolling */}
    {Array.from({ length: 6 }, (_, i) => {
      const x = ((i * 380 - scroll) % 2280 + 2280) % 2280 - 300;
      return (
        <g key={i}>
          <rect x={x} y={y - 90} width={120} height={90} fill="#0b1020" />
          <line x1={x + 160} y1={y} x2={x + 160} y2={y - 260} stroke="#0b1020" strokeWidth={10} />
          <circle cx={x + 160} cy={y - 262} r={8} fill={RED} />
        </g>
      );
    })}
  </g>
);

/* ---------------------------------------------------------------- people */
export type PersonProps = {
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  walk?: number; // walk phase in radians (animate with frame)
  armF?: number; // front arm angle in deg (0 = hanging, -90 = forward)
  armB?: number;
  hat?: "fedora" | "cap" | "none";
  hair?: "bob" | "short" | "bun";
  coat?: string;
  apron?: boolean;
  badge?: boolean;
  shades?: boolean;
  rim?: string;
  opacity?: number;
  mono?: string; // render as a single-color silhouette (holograms)
  smile?: boolean;
  bulk?: number;
  children?: React.ReactNode; // rendered in the front hand
};

export const Person: React.FC<PersonProps> = ({
  x,
  y,
  s = 1,
  flip = false,
  walk = 0,
  armF = 0,
  armB = 0,
  hat = "fedora",
  hair = "bob",
  coat = "#22304f",
  apron = false,
  badge = false,
  shades = true,
  rim = NEON,
  opacity = 1,
  mono,
  smile = false,
  bulk = 1,
  children,
}) => {
  const skin = mono ?? "#c98f74";
  const dark = mono ?? "#0a0d16";
  const c = mono ?? coat;
  const hairC = mono ?? "#1a0f14";
  const legA = Math.sin(walk) * 28;
  const w = bulk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      {/* back arm */}
      <g transform={`rotate(${armB} ${-60 * w} -540)`}>
        <rect x={-88 * w} y={-545} width={50} height={270} rx={24} fill={c} />
        <circle cx={-63 * w} cy={-270} r={26} fill={skin} />
      </g>
      {/* legs */}
      <g transform={`rotate(${legA} -30 -260)`}>
        <rect x={-55} y={-270} width={48} height={270} rx={14} fill={dark} />
        <rect x={-62} y={-26} width={78} height={26} rx={10} fill={mono ?? "#000"} />
      </g>
      <g transform={`rotate(${-legA} 30 -260)`}>
        <rect x={8} y={-270} width={48} height={270} rx={14} fill={dark} />
        <rect x={0} y={-26} width={78} height={26} rx={10} fill={mono ?? "#000"} />
      </g>
      {/* coat */}
      <path
        d={`M${-95 * w} -560 Q0 -590 ${95 * w} -560 L${135 * w} -200 Q0 -180 ${-135 * w} -200 Z`}
        fill={c}
        stroke={mono ? "none" : rim}
        strokeOpacity={0.85}
        strokeWidth={6}
      />
      {!mono && (
        <>
          <path d="M-40 -575 L0 -470 L40 -575" fill="none" stroke="#000" strokeWidth={8} strokeOpacity={0.5} />
          <rect x={-118 * w} y={-360} width={236 * w} height={20} fill="#000" opacity={0.45} />
          <circle cx={0} cy={-350} r={12} fill={GOLD} opacity={0.8} />
        </>
      )}
      {apron && !mono && (
        <path d="M-70 -520 L70 -520 L95 -230 L-95 -230 Z" fill="#2f6b4f" stroke="#1d4634" strokeWidth={6} />
      )}
      {badge && !mono && (
        <g transform="translate(-45 -470)">
          <path d="M0 -30 L22 -10 L16 22 L-16 22 L-22 -10 Z" fill={GOLD} stroke="#000" strokeWidth={4} />
        </g>
      )}
      {/* neck + head */}
      <rect x={-18} y={-600} width={36} height={40} fill={skin} />
      <circle cx={0} cy={-650} r={62} fill={skin} />
      {/* hair */}
      {hair === "bob" && (
        <path d="M-70 -660 Q-75 -720 0 -722 Q75 -720 70 -660 L72 -600 L40 -605 L42 -660 L-42 -660 L-40 -605 L-72 -600 Z" fill={hairC} />
      )}
      {hair === "short" && <path d="M-62 -660 Q-60 -715 0 -716 Q60 -715 62 -660 L52 -675 L-52 -675 Z" fill={hairC} />}
      {hair === "bun" && (
        <>
          <path d="M-62 -655 Q-60 -715 0 -716 Q60 -715 62 -655 L50 -680 L-50 -680 Z" fill={hairC} />
          <circle cx={0} cy={-728} r={30} fill={hairC} />
        </>
      )}
      {/* face */}
      {!mono && (
        <>
          {shades ? (
            <g>
              <rect x={-8} y={-668} width={64} height={24} rx={8} fill="#05060a" />
              <rect x={6} y={-664} width={20} height={6} rx={3} fill={NEON} opacity={0.6} />
            </g>
          ) : (
            <>
              <circle cx={18} cy={-656} r={7} fill="#111" />
              <circle cx={46} cy={-656} r={7} fill="#111" />
            </>
          )}
          <path
            d={smile ? "M18 -620 Q34 -604 52 -620" : "M20 -615 L50 -615"}
            fill="none"
            stroke="#5a2a22"
            strokeWidth={6}
            strokeLinecap="round"
          />
        </>
      )}
      {/* hats */}
      {hat === "fedora" && (
        <g>
          <ellipse cx={0} cy={-700} rx={112} ry={22} fill={mono ?? "#0a0c12"} />
          <path d="M-62 -702 Q-60 -770 0 -772 Q60 -770 62 -702 Z" fill={mono ?? "#0a0c12"} />
          {!mono && <rect x={-62} y={-722} width={124} height={14} fill={RED} opacity={0.85} />}
        </g>
      )}
      {hat === "cap" && (
        <g>
          <path d="M-64 -690 Q-60 -750 0 -752 Q60 -750 64 -690 Z" fill={mono ?? "#1e2638"} />
          <rect x={20} y={-698} width={90} height={16} rx={8} fill={mono ?? "#1e2638"} />
        </g>
      )}
      {/* front arm */}
      <g transform={`rotate(${armF} ${60 * w} -540)`}>
        <rect x={38 * w} y={-545} width={50} height={270} rx={24} fill={c} stroke={mono ? "none" : rim} strokeOpacity={0.4} strokeWidth={3} />
        <circle cx={63 * w} cy={-270} r={26} fill={skin} />
        <g transform={`translate(${63 * w} -270)`}>{children}</g>
      </g>
    </g>
  );
};

/* ----------------------------------------------------------------- props */
export const Cup: React.FC<{ x: number; y: number; s?: number; lid?: number; label?: string; glow?: boolean }> = ({
  x,
  y,
  s = 1,
  lid = 0,
  label = "NOIR",
  glow = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <ellipse cx={0} cy={-120} rx={170} ry={190} fill={NEON} opacity={0.12} />}
    <path d="M-90 -230 L90 -230 L70 0 L-70 0 Z" fill="#efe8dc" />
    <path d="M-84 -160 L84 -160 L78 -80 L-78 -80 Z" fill="#7a4a2a" />
    <text x={0} y={-108} textAnchor="middle" fontFamily="Bebas Neue" fontSize={46} fill="#efe8dc">
      {label}
    </text>
    <g transform={`translate(0 ${-lid * 160}) rotate(${-lid * 25} 90 -240)`}>
      <rect x={-100} y={-262} width={200} height={34} rx={10} fill="#1b1b1f" />
      <rect x={-70} y={-282} width={140} height={24} rx={8} fill="#1b1b1f" />
    </g>
  </g>
);

export const Chip: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  const g = 0.6 + 0.4 * Math.sin(frame / 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#0f4d2c" stroke={NEON} strokeWidth={3} />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <rect x={-52 + i * 20} y={-54} width={8} height={14} fill={GOLD} />
          <rect x={-52 + i * 20} y={40} width={8} height={14} fill={GOLD} />
        </g>
      ))}
      <rect x={-26} y={-20} width={52} height={40} fill="#0a0a0a" />
      <circle cx={40} cy={-22} r={6} fill={RED} opacity={g} />
    </g>
  );
};

export const LaserDot: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const frame = useCurrentFrame();
  const jx = rand(Math.floor(frame / 2)) * 4;
  const jy = rand(Math.floor(frame / 2) + 3) * 4;
  return (
    <g>
      <circle cx={x + jx} cy={y + jy} r={60} fill={RED} opacity={0.25} />
      <circle cx={x + jx} cy={y + jy} r={30} fill={RED} opacity={0.5} />
      <circle cx={x + jx} cy={y + jy} r={14} fill="#ffd0d5" />
    </g>
  );
};

export const Bomb: React.FC<{
  x: number;
  y: number;
  s?: number;
  time: string;
  cut?: { red?: boolean; blue?: boolean; yellow?: boolean };
  xray?: boolean;
}> = ({ x, y, s = 1, time, cut = {}, xray = false }) => {
  const frame = useCurrentFrame();
  const blink = Math.floor(frame / 10) % 2 === 0;
  const wire = (color: string, i: number, isCut?: boolean) => {
    const yy = 60 + i * 70;
    return isCut ? (
      <g key={color}>
        <path d={`M-230 ${yy} Q-140 ${yy + 40} -40 ${yy + 10}`} stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d={`M40 ${yy + 30} Q140 ${yy + 40} 230 ${yy}`} stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <path key={color} d={`M-230 ${yy} Q0 ${yy + 60} 230 ${yy}`} stroke={color} strokeWidth={18} fill="none" strokeLinecap="round" />
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-300} y={-220} width={600} height={500} rx={30} fill={xray ? "#06243a" : "#2a2d33"} stroke={xray ? NEON : "#111"} strokeWidth={8} />
      {/* dynamite sticks */}
      {[-200, -100, 0, 100, 200].map((dx) => (
        <rect key={dx} x={dx - 42} y={-200} width={84} height={190} rx={20} fill={xray ? "none" : "#b3261e"} stroke={xray ? NEON : "#6b120d"} strokeWidth={6} />
      ))}
      {/* timer */}
      <rect x={-200} y={-150} width={400} height={130} rx={12} fill="#050505" stroke="#444" strokeWidth={6} />
      <text
        x={0}
        y={-55}
        textAnchor="middle"
        fontFamily="Share Tech Mono"
        fontSize={110}
        fill={RED}
        opacity={blink ? 1 : 0.75}
        style={{ filter: `drop-shadow(0 0 14px ${RED})` }}
      >
        {time}
      </text>
      {wire("#ff3b3b", 0, cut.red)}
      {wire("#3b8bff", 1, cut.blue)}
      {wire("#ffd43b", 2, cut.yellow)}
    </g>
  );
};

export const Pliers: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number }> = ({
  x,
  y,
  s = 1,
  open = 0.4,
  rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <g transform={`rotate(${-open * 18})`}>
      <path d="M0 0 L-20 -160 L10 -160 L18 0 Z" fill="#9aa3b2" />
      <rect x={-30} y={0} width={34} height={220} rx={16} fill={RED} transform="rotate(-6)" />
    </g>
    <g transform={`rotate(${open * 18})`}>
      <path d="M0 0 L20 -160 L-10 -160 L-18 0 Z" fill="#c4ccd8" />
      <rect x={-4} y={0} width={34} height={220} rx={16} fill={RED} transform="rotate(6)" />
    </g>
    <circle cx={0} cy={0} r={14} fill="#333" />
  </g>
);

export const Pen: React.FC<{ x: number; y: number; s?: number; rot?: number; press?: number; glow?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  press = 0,
  glow,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow && <ellipse cx={0} cy={0} rx={420} ry={90} fill={glow} opacity={0.25} />}
    <rect x={-360 + press * 18} y={-18} width={60} height={36} rx={12} fill="#c9ccd4" />
    <rect x={-310} y={-34} width={560} height={68} rx={30} fill="#0d0f14" stroke="#333a48" strokeWidth={4} />
    <rect x={-300} y={-26} width={540} height={12} rx={6} fill="#ffffff" opacity={0.12} />
    <rect x={-240} y={-50} width={200} height={20} rx={8} fill={GOLD} />
    <rect x={120} y={-34} width={20} height={68} fill={GOLD} />
    <path d="M250 -30 L340 0 L250 30 Z" fill="#c9ccd4" />
    <circle cx={340} cy={0} r={5} fill="#0d0f14" />
  </g>
);

export const Smoke: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g opacity={Math.max(0, 1 - t * 0.35)}>
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r = 40 + t * 380 * (0.6 + 0.4 * ((rand(i) + 1) / 2));
      return (
        <circle
          key={i}
          cx={x + Math.cos(a) * r}
          cy={y + Math.sin(a) * r * 0.6 - t * 60}
          r={110 + t * 160}
          fill={i % 2 ? "#7c8494" : "#99a1b0"}
          opacity={0.75}
        />
      );
    })}
  </g>
);

export const LaserGrid: React.FC<{ cut?: number }> = ({ cut = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => {
        const y = 600 + i * 130 + Math.sin(frame / 10 + i) * 20;
        const broken = i < cut * 7;
        return broken ? null : (
          <g key={i}>
            <line x1={0} y1={y} x2={1080} y2={y - 120 + i * 30} stroke={RED} strokeWidth={14} opacity={0.25} />
            <line x1={0} y1={y} x2={1080} y2={y - 120 + i * 30} stroke="#ff9aa4" strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

export const Notebook: React.FC<{ x: number; y: number; s?: number; ink?: number }> = ({ x, y, s = 1, ink = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-180} width={520} height={360} rx={14} fill="#f1ead8" stroke="#000" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-230} y1={-120 + i * 52} x2={230} y2={-120 + i * 52} stroke="#9bb4d8" strokeWidth={3} />
    ))}
    <path
      d="M-200 40 C-170 -40 -140 80 -110 0 S-60 -40 -40 30 S10 60 40 -10 S100 -50 120 40 S180 20 210 -20"
      fill="none"
      stroke="#14213d"
      strokeWidth={10}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - ink}
    />
  </g>
);

/* ---------------------------------------------------- season-1 additions */
export const Opera: React.FC<{ spot?: number }> = ({ spot = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect width="1080" height="1920" fill="#0b0508" />
      {/* balcony lights */}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={60 + i * 120} cy={260} r={10} fill="#ffcf8a" opacity={0.5 + 0.3 * Math.sin(frame / 9 + i)} />
      ))}
      {/* curtains */}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(1080 0) scale(-1 1)" : undefined}>
          <path d="M0 300 L300 300 Q260 900 330 1460 L0 1460 Z" fill="#6b0f1e" />
          {Array.from({ length: 5 }, (_, k) => (
            <path key={k} d={`M${40 + k * 55} 300 Q${20 + k * 55} 900 ${60 + k * 60} 1460`} stroke="#4a0914" strokeWidth={14} fill="none" />
          ))}
        </g>
      ))}
      <path d="M0 300 L1080 300 L1080 420 Q540 470 0 420 Z" fill="#7d1325" />
      <rect x={0} y={300} width={1080} height={16} fill={GOLD} opacity={0.6} />
      {/* spotlight */}
      <path d="M540 300 L340 1460 L740 1460 Z" fill="#fff4d6" opacity={0.07 * spot} />
      <ellipse cx={540} cy={1460} rx={240} ry={40} fill="#fff4d6" opacity={0.15 * spot} />
      {/* stage boards */}
      <rect x={0} y={1460} width={1080} height={460} fill="#2a1a10" />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={0} y1={1490 + i * 55} x2={1080} y2={1490 + i * 55} stroke="#1a0f08" strokeWidth={5} />
      ))}
    </g>
  );
};

export const Earpiece: React.FC<{ x: number; y: number; color?: string; label: string; level?: number }> = ({
  x,
  y,
  color = NEON,
  label,
  level = 1,
}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-380} y={-130} width={760} height={260} rx={24} fill="rgba(2,10,20,0.85)" stroke={color} strokeWidth={4} />
      {Array.from({ length: 28 }, (_, i) => {
        const h = (20 + Math.abs(Math.sin(frame / 3 + i * 0.7) * 70 + rand(i + frame) * 15)) * level;
        return <rect key={i} x={-340 + i * 24.5} y={-20 - h / 2} width={14} height={h} rx={6} fill={color} opacity={0.85} />;
      })}
      <text x={0} y={100} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill={color} letterSpacing={3}>
        {label}
      </text>
    </g>
  );
};

export const Tower: React.FC<{ litTop?: boolean }> = ({ litTop = true }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <rect x={380} y={360} width={320} height={1600} fill="#0c1428" stroke={NEON} strokeOpacity={0.35} strokeWidth={4} />
      <path d="M380 360 L540 200 L700 360 Z" fill="#0c1428" stroke={NEON} strokeOpacity={0.35} strokeWidth={4} />
      <line x1={540} y1={200} x2={540} y2={80} stroke="#0c1428" strokeWidth={10} />
      <circle cx={540} cy={78} r={10} fill={RED} opacity={Math.floor(frame / 15) % 2 ? 1 : 0.3} />
      {Array.from({ length: 26 }, (_, r) =>
        Array.from({ length: 4 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={405 + c * 72}
            y={400 + r * 58}
            width={48}
            height={30}
            fill={litTop && r === 1 && c === 2 ? GOLD : rand(r * 9 + c) > 0.55 ? "#5fb8ff" : "#16213d"}
            opacity={0.7}
          />
        )),
      )}
    </g>
  );
};

export const Folder: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-110 -80 L-40 -80 L-25 -100 L110 -100 L110 80 L-110 80 Z" fill="#c9a26b" stroke="#000" strokeWidth={5} />
    <rect x={-80} y={-30} width={160} height={50} fill="none" stroke={RED} strokeWidth={6} transform="rotate(-8)" />
    <text x={0} y={5} textAnchor="middle" fontFamily="Bebas Neue" fontSize={40} fill={RED} transform="rotate(-8)">
      TOP SECRET
    </text>
  </g>
);
