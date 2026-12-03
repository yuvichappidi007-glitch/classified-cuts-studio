/* Agent Vega Files — Episode 10: "The White Cup".
 * Retention rules: laser dot + midnight clock + white cup in frame 1, a new visual
 * beat every 2-3 s, twist ("left for B") at ~0:18, payoff (buyer = W, who trained B and K)
 * by ~0:36, cliffhanger (the conductor's W punch at midnight) + follow card.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, shake, tween } from "../lib/engine";
import { GOLD, LaserDot, NEON, Person, RED } from "../spy/art";

const BARISTA = { hat: "none" as const, hair: "bun" as const, coat: "#2f6b4f", apron: false, shades: false };
const VEGA = { hat: "fedora" as const, hair: "bob" as const };
const CONDUCTOR = { hat: "cap" as const, hair: "short" as const, coat: "#1f2a44", shades: false };

/** Countdown to midnight: shows 23:59:SS, then 00:00:00 */
const MidnightClock: React.FC<{ from: number; at?: number; y?: number }> = ({ from, at = 0, y = 440 }) => {
  const f = useCurrentFrame();
  const left = Math.max(0, Math.ceil(from - Math.max(0, f / FPS - at)));
  const txt = left <= 0 ? "00:00:00" : `23:59:${String(60 - left).padStart(2, "0")}`;
  const col = left <= 0 ? RED : GOLD;
  return (
    <g transform={`translate(540 ${y})`}>
      <rect x={-230} y={-70} width={460} height={104} rx={16} fill="rgba(5,6,12,0.85)" stroke={col} strokeWidth={5} />
      <text x={0} y={14} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={72} fill={col}>
        {txt}
      </text>
    </g>
  );
};

/** Train carriage interior: windows with streaking lights, seats, floor */
const Carriage: React.FC<{ flicker?: number; door?: number }> = ({ flicker = 0, door = 0 }) => {
  const f = useCurrentFrame();
  const off = flicker > 0 && Math.floor(f / 3) % 3 === 0;
  return (
    <g>
      <rect width="1080" height="1920" fill="#141822" />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={80 + k * 320} y={760} width={280} height={300} rx={20} fill="#05070c" stroke="#2b3243" strokeWidth={8} />
          {[0, 1, 2].map((j) => {
            const lx = ((f * 38 + j * 210 + k * 90) % 520) - 120;
            return <line key={j} x1={80 + k * 320 + lx} y1={820 + j * 80} x2={80 + k * 320 + lx + 90} y2={820 + j * 80} stroke={j === 1 ? GOLD : NEON} strokeWidth={4} opacity={0.5} />;
          })}
        </g>
      ))}
      <rect x={0} y={1080} width={1080} height={40} fill="#232937" />
      {/* door at the far right */}
      <rect x={930} y={640} width={140} height={1000} fill="#0b0d14" stroke="#2b3243" strokeWidth={6} />
      <rect x={930 + door * 120} y={640} width={140} height={1000} fill="#2b3243" stroke="#000" strokeWidth={6} />
      {/* seats */}
      {[140, 520].map((x) => (
        <g key={x}>
          <rect x={x} y={1380} width={320} height={60} rx={14} fill="#5a2230" stroke="#000" strokeWidth={6} />
          <rect x={x} y={1440} width={320} height={160} rx={10} fill="#3d1720" stroke="#000" strokeWidth={6} />
        </g>
      ))}
      <rect x={0} y={1600} width={1080} height={320} fill="#0f1219" />
      <rect width="1080" height="1920" fill="#000" opacity={off ? 0.7 : 0} />
    </g>
  );
};

/** White café cup with optional sleeve message (ink 0..1 reveals it) */
const WhiteCup: React.FC<{ x: number; y: number; s?: number; sleeve?: number; glow?: boolean }> = ({ x, y, s = 1, sleeve = 0, glow = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow && <ellipse cx={0} cy={-120} rx={170} ry={190} fill="#ffffff" opacity={0.12} />}
    <path d="M-90 -230 L90 -230 L70 0 L-70 0 Z" fill="#fbfbf7" stroke="#000" strokeWidth={4} />
    {sleeve <= 0 ? (
      <g>
        <path d="M-84 -160 L84 -160 L78 -80 L-78 -80 Z" fill="#e6e6e0" />
        <text x={0} y={-108} textAnchor="middle" fontFamily="Bebas Neue" fontSize={44} fill="#1b1b1f">
          BLANC
        </text>
      </g>
    ) : (
      <g>
        <path d="M-88 -170 L88 -170 L78 -60 L-78 -60 Z" fill="#c9a26b" stroke="#000" strokeWidth={4} />
        <clipPath id="ep10ink">
          <rect x={-90} y={-170} width={180 * sleeve} height={110} />
        </clipPath>
        <g clipPath="url(#ep10ink)">
          <text x={0} y={-128} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={18} fill="#1b1b1f">
            B — BRING HER
          </text>
          <text x={0} y={-80} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={28} fill={RED}>
            MIDNIGHT
          </text>
        </g>
      </g>
    )}
    <rect x={-100} y={-262} width={200} height={34} rx={10} fill="#d9d9d4" stroke="#000" strokeWidth={4} />
    <rect x={-70} y={-282} width={140} height={24} rx={8} fill="#d9d9d4" stroke="#000" strokeWidth={4} />
  </g>
);

/** Ledger page with VEGA — SOLD and a buyer letter fading in */
const LedgerPage: React.FC<{ w: number }> = ({ w }) => (
  <g>
    <rect x={120} y={420} width={840} height={1000} rx={16} fill="#efe6cf" stroke="#000" strokeWidth={8} />
    <text x={540} y={590} textAnchor="middle" fontFamily="Bebas Neue" fontSize={170} fill="#1a1612">
      VEGA
    </text>
    <g transform="translate(400 760) rotate(-8)">
      <rect x={-160} y={-60} width={320} height={100} fill="none" stroke={RED} strokeWidth={8} />
      <text x={0} y={22} textAnchor="middle" fontFamily="Bebas Neue" fontSize={90} fill={RED}>
        SOLD
      </text>
    </g>
    <text x={720} y={790} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#2a2418">
      BUYER:
    </text>
    <g opacity={w} transform={`translate(720 1010) scale(${0.6 + w * 0.4})`}>
      <circle cx={0} cy={-60} r={130} fill="none" stroke={RED} strokeWidth={8} />
      <text x={0} y={0} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#1a1612">
        W
      </text>
    </g>
  </g>
);

/** Three linked portraits: W -> B and W -> K */
const lin = (v: number, a: number, b: number) => Math.max(0, Math.min(1, (v - a) / (b - a)));
const Tree: React.FC<{ p: number }> = ({ p }) => {
  const node = (x: number, y: number, label: string, col: string, o: number) => (
    <g opacity={o} transform={`translate(${x} ${y})`}>
      <circle r={120} fill="#141822" stroke={col} strokeWidth={8} />
      <text y={36} textAnchor="middle" fontFamily="Bebas Neue" fontSize={120} fill={col}>
        {label}
      </text>
    </g>
  );
  const b = lin(p, 0.3, 0.5);
  const k = lin(p, 0.65, 0.85);
  return (
    <g>
      <line x1={540} y1={720} x2={300} y2={960} stroke="#ffffff" strokeWidth={6} opacity={b} />
      <line x1={540} y1={720} x2={780} y2={960} stroke="#ffffff" strokeWidth={6} opacity={k} />
      {node(540, 620, "W", "#ffffff", lin(p, 0, 0.15))}
      {node(300, 1060, "B", GOLD, b)}
      {node(780, 1060, "K", RED, k)}
    </g>
  );
};

/** Ticket with a punched W */
const Ticket: React.FC<{ punch: number }> = ({ punch }) => (
  <g transform="translate(540 1000) rotate(-6)">
    <rect x={-330} y={-170} width={660} height={340} rx={20} fill="#f1e8b8" stroke="#000" strokeWidth={8} />
    <text x={-280} y={-90} fontFamily="Share Tech Mono" fontSize={40} fill="#2a2418">
      NIGHT TRAIN · 23:59
    </text>
    <text x={-280} y={-30} fontFamily="Share Tech Mono" fontSize={40} fill="#2a2418">
      PASSENGER: VEGA
    </text>
    {punch > 0 && (
      <g opacity={punch} transform={`translate(170 70) scale(${0.6 + punch * 0.4})`}>
        <circle r={78} fill="#141822" />
        <text y={34} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#f1e8b8">
          W
        </text>
      </g>
    )}
  </g>
);

/* S1 — hook: dot on Vega, midnight clock, white cup on the seat */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.0, 1.12]);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <Carriage />
          <Person x={300} y={1640} s={1.05} {...VEGA} />
          <WhiteCup x={800} y={1380} s={0.75} glow />
          <LaserDot x={300} y={1300} />
        </g>
        <MidnightClock from={60} at={0} y={440} />
      </Stage>
      <Stamp look="spy" text="60 SECONDS" at={0.2} y={230} size={150} />
      <Hud text="BUYER: COLLECTING" at={3.0} y={600} color={RED} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="heartbeat" at={1.4} />
      <Sfx name="beep" at={3.0} volume={0.5} />
      <Sfx name="tick" at={5.0} />
      <Sfx name="tick" at={6.0} />
    </AbsoluteFill>
  );
};

/* S2 — empty carriage, then the cup appears */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const cup = tween(f, [2.6, 3.1], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Carriage />
        <Person x={250} y={1640} s={1.0} {...VEGA} />
        <Person x={470} y={1640} s={1.0} {...BARISTA} flip />
        <g opacity={cup} transform={`translate(0 ${(1 - cup) * -80})`}>
          <WhiteCup x={760} y={1380} s={0.75} />
        </g>
      </Stage>
      <Hud text="NIGHT TRAIN · CAR 3" at={0.2} y={330} color={NEON} />
      <Stamp look="spy" text="EMPTY CARRIAGE?" at={1.2} y={520} size={100} color="#ffffff" />
      <Sfx name="whoosh" at={0.2} volume={0.4} />
      <Sfx name="pop" at={2.7} />
      <Sfx name="sting" at={2.9} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S3 — close-up: it's not Noir, it's Blanc */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.2], [1.6, 2.0], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f15" />
        <ellipse cx={540} cy={1000} rx={460} ry={500} fill="#ffffff" opacity={0.05} />
        <WhiteCup x={540} y={1180} s={z} />
      </Stage>
      <Stamp look="spy" text="NOT NOIR" at={0.6} y={330} size={130} />
      <Stamp look="spy" text="CAFÉ BLANC" at={2.6} y={1640} size={120} color="#ffffff" rotate={-3} />
      <Sfx name="scan" at={0.3} volume={0.5} />
      <Sfx name="bass-hit" at={0.6} />
      <Sfx name="ding" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S4 — twist: the cup was left for B */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.0], [1.0, 1.3], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120c0e" />
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <Person x={540} y={1700} s={1.3} {...BARISTA} />
        </g>
        <ellipse cx={540} cy={1100} rx={420} ry={520} fill={RED} opacity={0.07} />
      </Stage>
      <Stamp look="spy" text="BUT THAT'S NOT FOR VEGA" at={0.05} y={300} size={84} color="#ffffff" />
      <Stamp look="spy" text="IT'S FOR B" at={1.6} y={560} size={140} />
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="bass-hit" at={1.6} />
    </AbsoluteFill>
  );
};

/* S5 — the sleeve: B — BRING HER. MIDNIGHT */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const ink = tween(f, [0.4, 2.0], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f15" />
        <WhiteCup x={540} y={1180} s={2.6} sleeve={Math.max(0.01, ink)} />
      </Stage>
      <Hud text="UNDER THE SLEEVE" at={0.1} y={300} color={GOLD} />
      <Sfx name="slide-up" at={0.3} volume={0.5} />
      <Sfx name="heartbeat" at={2.0} />
    </AbsoluteFill>
  );
};

/* S6 — Vega steps back; B shakes her head */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const back = tween(f, [0.2, 1.2], [420, 220], easeOut);
  const shakeHead = Math.sin(f * 0.6) * 6 * (f > 1.4 * FPS ? 1 : 0);
  return (
    <AbsoluteFill>
      <Stage>
        <Carriage />
        <Person x={back} y={1640} s={1.0} {...VEGA} walk={f * 0.3} />
        <g transform={`rotate(${shakeHead} 640 1300)`}>
          <Person x={640} y={1640} s={1.0} {...BARISTA} flip armF={0.4} />
        </g>
      </Stage>
      <Stamp look="spy" text="TRUST HER?" at={0.3} y={300} size={130} color="#ffffff" />
      <Hud text="B: “I NEVER ANSWERED THEM”" at={1.6} y={560} color={GOLD} />
      <Sfx name="whoosh" at={0.2} volume={0.4} />
      <Sfx name="tick" at={1.6} />
    </AbsoluteFill>
  );
};

/* S7 — ledger: next to SOLD, one letter: W */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const w = tween(f, [2.0, 2.8], [0, 1], easeOut);
  const sh = shake(f, 2.8, 14, 0.4);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f15" />
        <g transform="translate(540 420) scale(0.74) translate(-540 -420)">
          <LedgerPage w={w} />
        </g>
      </Stage>
      <Hud text="K'S LEDGER · LAST PAGE" at={0.1} y={300} color={GOLD} />
      <Sfx name="slide-up" at={0.2} volume={0.5} />
      <Sfx name="bass-hit" at={2.8} />
    </AbsoluteFill>
  );
};

/* S8 — payoff: W trained B, and W trained K */
const S8: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const p = lin(f, 0, d - 10);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0c12" />
        <Tree p={p} />
      </Stage>
      <Stamp look="spy" text="CAFÉ BLANC" at={0.2} y={300} size={90} color="#ffffff" />
      <Stamp look="spy" text="W TRAINED THEM BOTH" at={3.2} y={1640} size={92} />
      <Sfx name="pop" at={1.4} />
      <Sfx name="pop" at={2.9} />
      <Sfx name="sting" at={3.2} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S9 — lights flicker, door slides open */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const door = tween(f, [1.2, 2.2], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Carriage flicker={1} door={door} />
        <Person x={250} y={1640} s={1.0} {...VEGA} />
        <Person x={470} y={1640} s={1.0} {...BARISTA} />
      </Stage>
      <Stamp look="spy" text="LIGHTS OUT" at={0.2} y={300} size={130} color="#ffffff" />
      <Sfx name="glitch" at={0.1} volume={0.5} />
      <Sfx name="slide-up" at={1.2} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S10 — the conductor; his punch leaves a W */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const walk = tween(f, [0, 1.4], [1000, 760], easeOut);
  const showTicket = f > 1.6 * FPS;
  const punch = tween(f, [2.2, 2.7], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        {!showTicket ? (
          <g>
            <Carriage door={1} />
            <Person x={walk} y={1640} s={1.1} {...CONDUCTOR} flip walk={f * 0.4} />
          </g>
        ) : (
          <g>
            <rect width="1080" height="1920" fill="#0d0f15" />
            <Ticket punch={punch} />
          </g>
        )}
      </Stage>
      <Hud text="THE CONDUCTOR" at={0.2} y={300} color={NEON} />
      {showTicket && <Stamp look="spy" text="W" at={2.7} y={560} size={180} />}
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="click" at={2.3} />
      <Sfx name="bass-hit" at={2.7} />
    </AbsoluteFill>
  );
};

/* S11 — midnight: "Tickets, please, Agent Vega." */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.4], [1.0, 1.25], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <Carriage door={1} />
          <Person x={330} y={1640} s={1.0} {...VEGA} />
          <Person x={680} y={1640} s={1.1} {...CONDUCTOR} flip armF={0.8} />
          {f > 1.2 * FPS && <LaserDot x={330} y={1300} />}
        </g>
        <MidnightClock from={0.1} at={0} y={440} />
      </Stage>
      <Stamp look="spy" text="MIDNIGHT" at={0.1} y={230} size={140} />
      <Hud text="“TICKETS, PLEASE, AGENT VEGA”" at={1.4} y={620} color={GOLD} />
      <Sfx name="alarm" at={0.1} volume={0.4} />
      <Sfx name="heartbeat" at={1.4} />
    </AbsoluteFill>
  );
};

/* S12 — loop + follow card */
const S12: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const z = tween(f, [0, end], [1.0, 1.12], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#06070c" />
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <WhiteCup x={540} y={1150} s={1.4} glow />
        </g>
        <LaserDot x={540} y={900} />
      </Stage>
      <Hud text="WHO IS W? ↓" at={0.4} y={260} color={GOLD} />
      <Stamp look="spy" text="FOLLOW FOR PART 11" at={Math.max(0.6, end - 3.0)} y={620} size={104} color="#ffffff" rotate={-3} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={1.6} />
      <Sfx name="ding" at={Math.max(0.6, end - 3.0)} volume={0.5} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.6, voAt: 0.15, C: S1 },
  { id: "s2", min: 5.4, voAt: 0.15, C: S2 },
  { id: "s3", min: 5.0, voAt: 0.15, C: S3 },
  { id: "s4", min: 4.4, voAt: 0.15, C: S4 },
  { id: "s5", min: 4.0, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.2, voAt: 0.15, C: S6 },
  { id: "s7", min: 5.2, voAt: 0.15, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.15, C: S8 },
  { id: "s9", min: 3.6, voAt: 0.15, C: S9 },
  { id: "s10", min: 4.4, voAt: 0.15, C: S10 },
  { id: "s11", min: 4.6, voAt: 0.15, C: S11 },
  { id: "s12", min: 8.4, voAt: 0.15, C: S12 },
];

export const ep10Scenes = scenes;
export const Ep10WhiteCup: React.FC = () => <Movie movie="ep10-whitecup" look="spy" scenes={scenes} />;
