/* Agent Vega Files — Episode 8: "Locker 8".
 * Retention rules: laser dot on the cup + 10:00 clock in frame 1, a new visual
 * beat every 2-3 s, twist ("K didn't write that. B did.") at ~0:18, payoff
 * (B ran; K wants the ledger) at ~0:37, cliffhanger (K's call, red exits) + follow card.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import { Cafe, Cup, Folder, GOLD, LaserDot, NEON, NightSky, Person, RED, Rain, Skyline } from "../spy/art";

const BARISTA = { hat: "none" as const, hair: "bun" as const, coat: "#2f6b4f", apron: true, shades: false };
const VEGA = { hat: "fedora" as const, hair: "bob" as const };

/** Big countdown clock, counting down from `from` seconds starting at `at` */
const Clock: React.FC<{ from: number; at?: number; y?: number; color?: string }> = ({ from, at = 0, y = 360, color = RED }) => {
  const f = useCurrentFrame();
  const left = Math.max(0, from - Math.max(0, f / FPS - at));
  const m = Math.floor(left / 60);
  const s = Math.floor(left % 60);
  return (
    <g transform={`translate(540 ${y})`}>
      <rect x={-210} y={-80} width={420} height={120} rx={16} fill="rgba(5,6,12,0.85)" stroke={color} strokeWidth={5} />
      <text x={0} y={18} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={92} fill={color}>
        {`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`}
      </text>
    </g>
  );
};

/** Coffee sleeve band that peels away (peel 0..1) to reveal coffee writing */
const SleeveCup: React.FC<{ x: number; y: number; s: number; peel: number; write: number }> = ({ x, y, s, peel, write }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* cup body */}
    <path d="M-120 -260 L120 -260 L95 120 L-95 120 Z" fill="#f2ede4" stroke="#000" strokeWidth={6} />
    <rect x={-135} y={-300} width={270} height={46} rx={10} fill="#262a33" stroke="#000" strokeWidth={6} />
    {/* coffee handwriting under the sleeve */}
    <g opacity={write}>
      <text x={0} y={-110} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={56} fill="#6b4422">
        LOCKER 8
      </text>
      <text x={0} y={-40} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={30} fill="#6b4422">
        CENTRAL STN
      </text>
      <text x={60} y={30} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={44} fill="#6b4422">
        — B
      </text>
    </g>
    {/* sleeve */}
    <g transform={`translate(${peel * 260} ${-peel * 200}) rotate(${peel * 40})`} opacity={1 - peel * 0.6}>
      <path d="M-114 -180 L114 -180 L104 -10 L-104 -10 Z" fill="#8a5a32" stroke="#000" strokeWidth={5} />
      <text x={0} y={-112} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={30} fill="#f4efe4">
        SEE YOU SOON
      </text>
      <text x={0} y={-58} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={40} fill={RED}>
        — K
      </text>
    </g>
  </g>
);

/** A wall of station lockers; `hi` index glows */
const Lockers: React.FC<{ hi?: number; open?: number; glow?: number }> = ({ hi = 7, open = 0, glow = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill="#10131b" />
    {Array.from({ length: 9 }, (_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 150 + col * 270;
      const y = 330 + row * 280;
      const isHi = i === hi;
      return (
        <g key={i}>
          <rect x={x} y={y} width={240} height={250} fill={isHi ? "#3a3f4c" : "#2a2e38"} stroke={isHi ? GOLD : "#000"} strokeWidth={isHi ? 8 * (0.5 + glow / 2) : 5} />
          <text x={x + 120} y={y + 60} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill={isHi ? GOLD : "#8a92a6"}>
            {i + 1}
          </text>
          <rect x={x + 180} y={y + 120} width={24} height={40} rx={4} fill="#151821" />
          {isHi && open > 0 && (
            <rect x={x} y={y} width={240 * (1 - open * 0.85)} height={250} fill="#4a505f" stroke={GOLD} strokeWidth={5} />
          )}
        </g>
      );
    })}
  </g>
);

const Phone: React.FC<{ x: number; y: number; s?: number; ring?: boolean }> = ({ x, y, s = 1, ring }) => {
  const f = useCurrentFrame();
  const wob = ring ? Math.sin(f * 1.6) * 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`}>
      <rect x={-70} y={-130} width={140} height={260} rx={22} fill="#15171d" stroke="#000" strokeWidth={6} />
      <rect x={-56} y={-104} width={112} height={190} rx={8} fill={ring ? "#173a4a" : "#0b0d12"} />
      {ring && (
        <text x={0} y={0} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={46} fill={NEON}>
          K
        </text>
      )}
      {ring &&
        [0, 1, 2].map((k) => {
          const p = ((f / FPS) * 1.4 + k / 3) % 1;
          return <circle key={k} cx={0} cy={0} r={150 + p * 160} fill="none" stroke={NEON} strokeWidth={5} opacity={1 - p} />;
        })}
    </g>
  );
};

/* S1 — hook: red dot on the cup, 10:00 clock */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.0, 1.15]);
  const dx = tween(f, [0, 1.2], [900, 560], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 900) scale(${z}) translate(-540 -900)`}>
          <rect width="1080" height="1920" fill="#07080e" />
          <ellipse cx={540} cy={900} rx={520} ry={600} fill={RED} opacity={0.06} />
          <SleeveCup x={540} y={1000} s={1.4} peel={0} write={0} />
          <LaserDot x={dx} y={860} />
        </g>
        <Clock from={600} at={0} y={1600} />
      </Stage>
      <Stamp look="spy" text="10 MINUTES" at={0.2} y={230} size={160} />
      <Hud text="EPISODE 8" at={2.8} y={1760} />
      <Hud text="B: MISSING" at={4.6} y={400} color={GOLD} />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="beep" at={2.8} volume={0.5} />
      <Sfx name="tick" at={4.6} />
      <Sfx name="tick" at={5.6} />
    </AbsoluteFill>
  );
};

/* S2 — she tears the sleeve off */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const peel = tween(f, [2.6, 3.6], [0, 1], easeOut);
  const z = tween(f, [0, 1.0], [1.1, 1.4], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        <rect width="1080" height="1920" fill="#000" opacity={0.45} />
        <SleeveCup x={540} y={1000} s={z} peel={peel} write={0} />
      </Stage>
      <Hud text="STILL WARM" at={0.3} y={300} color={GOLD} />
      <Stamp look="spy" text="RIIIP" at={2.6} y={420} size={140} color="#ffffff" rotate={-6} />
      <Sfx name="slide-up" at={0.3} volume={0.5} />
      <Sfx name="snip" at={2.6} />
      <Sfx name="whoosh" at={2.7} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S3 — the coffee writing */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const write = tween(f, [0.4, 2.4], [0, 1]);
  const z = tween(f, [0, 1.2], [1.6, 1.9], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0a0a" />
        <ellipse cx={540} cy={1000} rx={520} ry={560} fill={GOLD} opacity={0.07} />
        <SleeveCup x={540} y={920} s={z} peel={1} write={write} />
      </Stage>
      <Hud text="WRITTEN IN COFFEE" at={0.4} y={260} color={GOLD} />
      <Sfx name="scan" at={0.4} volume={0.5} />
      <Sfx name="tick" at={1.4} />
      <Sfx name="tick" at={2.4} />
    </AbsoluteFill>
  );
};

/* S4 — twist: B wrote it */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 0.6], [1.4, 1.6], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0a0b12" />
        <SleeveCup x={540} y={1100} s={z} peel={1} write={1} />
        <circle cx={540 + 60 * z} cy={1100 + 18 * z} r={90 * pop(f, 1.2, 0.4)} fill="none" stroke={RED} strokeWidth={10} />
      </Stage>
      <Stamp look="spy" text="BUT HERE'S THE PROBLEM" at={0.1} y={260} size={92} color="#ffffff" />
      <Stamp look="spy" text="B WROTE IT" at={1.2} y={460} size={140} />
      <Sfx name="record-scratch" at={0.1} volume={0.5} />
      <Sfx name="bass-hit" at={1.2} />
    </AbsoluteFill>
  );
};

/* S5 — flashback: B slips out the back and writes under his message */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const walk = tween(f, [0.3, 2.6], [560, 940]);
  const write = tween(f, [2.8, 4.6], [0, 1]);
  return (
    <AbsoluteFill style={{ filter: "sepia(0.7) contrast(1.1)" }}>
      <Stage>
        <Cafe />
        {write < 0.05 ? (
          <Person x={walk} y={1760} s={1.0} {...BARISTA} walk={f * 0.45} />
        ) : (
          <g>
            <rect width="1080" height="1920" fill="#000" opacity={0.35} />
            <SleeveCup x={540} y={1000} s={1.4} peel={0.45} write={write} />
          </g>
        )}
        {write < 0.05 && <rect x={900} y={1180} width={150} height={580} fill="#0b0d12" stroke="#000" strokeWidth={6} />}
      </Stage>
      <Hud text="BEFORE THE SNIPERS" at={0.1} y={300} color={GOLD} />
      <Hud text="UNDER HIS MESSAGE" at={2.8} y={390} color={RED} />
      <Sfx name="whoosh" at={0.3} volume={0.5} />
      <Sfx name="click" at={2.6} />
      <Sfx name="tick" at={3.4} />
    </AbsoluteFill>
  );
};

/* S6 — B ran */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const run = tween(f, [0.2, 3.6], [-120, 1200]);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky hue="#080c1a" />
        <Skyline y={1500} seed={8} />
        <rect x={0} y={1500} width={1080} height={420} fill="#11141c" />
        <Person x={run} y={1800} s={0.9} {...BARISTA} walk={f * 0.45} />
        {[0, 1, 2, 3, 4].map((k) => (
          <circle key={k} cx={run - 180 - k * 140} cy={1800} r={10} fill={GOLD} opacity={tween(f, [0.4 + k * 0.4, 0.6 + k * 0.4], [0, 0.8])} />
        ))}
        <Rain opacity={0.3} />
      </Stage>
      <Stamp look="spy" text="SHE RAN" at={0.9} y={300} size={160} color="#ffffff" />
      <Sfx name="rain" at={0} volume={0.3} />
      <Sfx name="sting" at={0.9} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S7 — Central Station, 6 minutes left */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 0.2, 10, 0.4);
  const run = tween(f, [0, 3.0], [-120, 760]);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#0e1018" />
        <path d="M80 1500 L80 700 Q540 380 1000 700 L1000 1500 Z" fill="#161a24" stroke="#2a3040" strokeWidth={10} />
        <text x={540} y={760} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill={GOLD}>
          CENTRAL STATION
        </text>
        <rect x={0} y={1500} width={1080} height={420} fill="#12151d" />
        <Person x={run} y={1780} s={1.0} {...VEGA} walk={f * 0.5} />
        <Clock from={360} at={0} y={430} />
      </Stage>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="tick" at={1.0} />
      <Sfx name="tick" at={2.0} />
    </AbsoluteFill>
  );
};

/* S8 — locker 8, code from the receipt */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const digits = "0814";
  const typed = Math.floor(tween(f, [1.4, 3.2], [0, 4]));
  const open = tween(f, [3.4, 4.2], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Lockers hi={7} glow={pop(f, 0.2, 0.5)} open={open} />
        <g transform="translate(540 1720)">
          <rect x={-260} y={-70} width={520} height={130} rx={14} fill="rgba(5,6,12,0.9)" stroke={GOLD} strokeWidth={5} />
          <text x={0} y={30} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={84} fill={GOLD}>
            {digits.slice(0, typed).padEnd(4, "_").split("").join(" ")}
          </text>
        </g>
      </Stage>
      <Hud text="CODE: RECEIPT 08:14" at={1.2} y={1500} color={GOLD} />
      {[1.6, 2.1, 2.6, 3.1].map((a) => (
        <Sfx key={a} name="beep" at={a} volume={0.5} />
      ))}
      <Sfx name="click" at={3.4} />
    </AbsoluteFill>
  );
};

/* S9 — payoff: badge + the ledger */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.0], [1.4, 1.8], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#14161e" />
        <ellipse cx={540} cy={1100} rx={500} ry={540} fill={GOLD} opacity={0.08} />
        <g transform={`translate(540 860) scale(${z}) translate(-540 -860)`}>
          {/* I.A. badge */}
          <g transform="translate(380 860)" opacity={pop(f, 0.6, 0.4)}>
            <path d="M0 -90 L78 -45 L78 45 L0 90 L-78 45 L-78 -45 Z" fill={GOLD} stroke="#000" strokeWidth={5} />
            <text x={0} y={16} textAnchor="middle" fontFamily="Bebas Neue" fontSize={52} fill="#3b2a08">
              I.A.
            </text>
          </g>
          <g opacity={pop(f, 1.6, 0.4)}>
            <Folder x={690} y={880} s={1.2} rot={6} />
          </g>
        </g>
      </Stage>
      <Hud text="B'S BADGE" at={0.6} y={250} color={GOLD} />
      <Stamp look="spy" text="K WANTS THE LEDGER" at={2.6} y={1520} size={104} />
      <Hud text="EVERY AGENT K SOLD" at={3.4} y={1720} color={RED} />
      <Sfx name="pop" at={0.6} />
      <Sfx name="slide-up" at={1.6} volume={0.5} />
      <Sfx name="sting" at={2.6} volume={0.7} />
    </AbsoluteFill>
  );
};

/* S10 — a phone rings inside the locker */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const ring = f > 0.6 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0c12" />
        <rect x={240} y={700} width={600} height={800} fill="#22262f" stroke="#000" strokeWidth={8} />
        <Phone x={540} y={1100} s={1.6} ring={ring} />
      </Stage>
      <Stamp look="spy" text="RING" at={0.6} y={380} size={150} color={NEON} rotate={4} />
      <Sfx name="alarm" at={0.6} volume={0.4} />
      <Sfx name="alarm" at={1.8} volume={0.4} />
    </AbsoluteFill>
  );
};

/* S11 — K's voice; every exit turns red */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const red = tween(f, [2.6, 3.4], [0, 1]);
  const dots = [
    [360, 1200],
    [560, 1100],
    [470, 1350],
    [620, 1300],
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0e1018" />
        {[180, 540, 900].map((x) => (
          <g key={x}>
            <rect x={x - 110} y={560} width={220} height={120} fill={red > 0.5 ? RED : "#2b9a5a"} opacity={0.85} />
            <text x={x} y={640} textAnchor="middle" fontFamily="Bebas Neue" fontSize={70} fill="#fff">
              EXIT
            </text>
          </g>
        ))}
        <Person x={540} y={1780} s={1.15} {...VEGA} />
        {dots.map(([x, y], i) => f > (2.8 + i * 0.25) * FPS && <LaserDot key={i} x={x} y={y} />)}
        <g opacity={tween(f, [0.2, 0.6], [0, 1]) * (1 - red * 0.6)}>
          <text x={540} y={900} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={46} fill={NEON}>
            "THANK YOU, VEGA."
          </text>
        </g>
      </Stage>
      <Hud text="CALLER: K" at={0.2} y={300} color={NEON} />
      <Stamp look="spy" text="TRAPPED" at={2.8} y={440} size={140} />
      <Sfx name="glitch" at={0.2} volume={0.4} />
      <Sfx name="alarm" at={2.6} volume={0.5} />
      <Sfx name="bass-hit" at={2.8} />
    </AbsoluteFill>
  );
};

/* S12 — loop + follow card */
const S12: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#06070c" />
        <Cup x={540} y={1780} s={tween(f, [0, end], [0.9, 1.1], easeOut)} glow label="K" />
        <LaserDot x={540} y={1600} />
      </Stage>
      <Hud text="WHO TOLD K? ↓" at={0.5} y={200} color={GOLD} />
      <Stamp look="spy" text="FOLLOW FOR PART 9" at={end - 2.8} y={430} size={110} color="#ffffff" rotate={-3} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={1.6} />
      <Sfx name="ding" at={end - 2.8} volume={0.5} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.6, voAt: 0.15, C: S1 },
  { id: "s2", min: 5.6, voAt: 0.15, C: S2 },
  { id: "s3", min: 4.8, voAt: 0.15, C: S3 },
  { id: "s4", min: 3.6, voAt: 0.15, C: S4 },
  { id: "s5", min: 6.3, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.2, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.6, voAt: 0.15, C: S7 },
  { id: "s8", min: 4.6, voAt: 0.15, C: S8 },
  { id: "s9", min: 6.2, voAt: 0.15, C: S9 },
  { id: "s10", min: 3.4, voAt: 0.15, C: S10 },
  { id: "s11", min: 5.6, voAt: 0.15, C: S11 },
  { id: "s12", min: 7.4, voAt: 0.15, C: S12 },
];

export const ep8Scenes = scenes;
export const Ep8Locker: React.FC = () => <Movie movie="ep8-locker" look="spy" scenes={scenes} />;
