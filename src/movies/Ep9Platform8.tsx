/* Agent Vega Files — Episode 9: "Platform 8".
 * Retention rules: four laser dots + red exits + 0:30 clock in frame 1, a new
 * visual beat every 2-3 s, twist ("the alarm was a signal") at ~0:18, payoff
 * (B was K's recruit; the ledger) by ~0:39, cliffhanger (VEGA — SOLD) + follow card.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, shake, tween } from "../lib/engine";
import { Folder, GOLD, LaserDot, NEON, Person, RED, Rain } from "../spy/art";

const BARISTA = { hat: "none" as const, hair: "bun" as const, coat: "#2f6b4f", apron: false, shades: false };
const VEGA = { hat: "fedora" as const, hair: "bob" as const };

const Clock: React.FC<{ from: number; at?: number; y?: number; color?: string }> = ({ from, at = 0, y = 360, color = RED }) => {
  const f = useCurrentFrame();
  const left = Math.max(0, from - Math.max(0, f / FPS - at));
  const m = Math.floor(left / 60);
  const s = Math.floor(left % 60);
  return (
    <g transform={`translate(540 ${y})`}>
      <rect x={-200} y={-76} width={400} height={112} rx={16} fill="rgba(5,6,12,0.85)" stroke={color} strokeWidth={5} />
      <text x={0} y={16} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={86} fill={color}>
        {`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`}
      </text>
    </g>
  );
};

/** Station hall: arched roof, exit signs (red or green), floor */
const Hall: React.FC<{ red?: number; dim?: number }> = ({ red = 1, dim = 0 }) => (
  <g>
    <rect width="1080" height="1920" fill="#0e1018" />
    <path d="M60 1500 L60 700 Q540 360 1020 700 L1020 1500 Z" fill="#161a24" stroke="#2a3040" strokeWidth={10} />
    {[0, 1, 2, 3, 4].map((k) => (
      <line key={k} x1={180 + k * 180} y1={560} x2={180 + k * 180} y2={1500} stroke="#202533" strokeWidth={8} />
    ))}
    {[200, 540, 880].map((x) => (
      <g key={x}>
        <rect x={x - 100} y={960} width={200} height={100} fill={red > 0.5 ? RED : "#2b9a5a"} opacity={0.9} />
        <text x={x} y={1030} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#fff">
          EXIT
        </text>
      </g>
    ))}
    <rect x={0} y={1500} width={1080} height={420} fill="#12151d" />
    <rect width="1080" height="1920" fill="#000" opacity={dim} />
  </g>
);

/** Fire alarm box with a pull handle (pull 0..1) */
const AlarmBox: React.FC<{ x: number; y: number; s?: number; pull?: number }> = ({ x, y, s = 1, pull = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-170} width={240} height={340} rx={18} fill={RED} stroke="#000" strokeWidth={8} />
    <text x={0} y={-100} textAnchor="middle" fontFamily="Bebas Neue" fontSize={58} fill="#fff">
      FIRE
    </text>
    <rect x={-70} y={-50} width={140} height={60} rx={10} fill="#fff" stroke="#000" strokeWidth={5} transform={`translate(0 ${pull * 80})`} />
    <text x={0} y={-8 + pull * 80} textAnchor="middle" fontFamily="Bebas Neue" fontSize={40} fill={RED}>
      PULL
    </text>
  </g>
);

/** Falling sprinkler water */
const Sprinkler: React.FC<{ on: number }> = ({ on }) => {
  const f = useCurrentFrame();
  if (on <= 0) return null;
  return (
    <g opacity={on}>
      {Array.from({ length: 60 }, (_, i) => {
        const x = (i * 97) % 1080;
        const y = ((f * 26 + i * 131) % 1500) + 400;
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 46} stroke="#9fd8ff" strokeWidth={4} opacity={0.6} />;
      })}
    </g>
  );
};

/** Commuter silhouettes rushing across */
const Crowd: React.FC<{ t: number; n?: number }> = ({ t, n = 12 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const dir = i % 2 ? 1 : -1;
      const base = (i * 173) % 1300;
      const x = ((base + dir * t * (420 + (i % 4) * 90)) % 1500 + 1500) % 1500 - 200;
      return <Person key={i} x={x} y={1700 + (i % 3) * 70} s={0.75 + (i % 3) * 0.1} mono="#1b2030" hat="none" hair="short" shades={false} flip={dir < 0} walk={t * 9 + i} />;
    })}
  </g>
);

/** Train car side view; door opens (0..1) */
const Train: React.FC<{ x: number; door?: number; lights?: boolean }> = ({ x, door = 0, lights = true }) => (
  <g transform={`translate(${x} 270)`}>
    <rect x={-40} y={1080} width={1200} height={480} rx={40} fill="#2b3240" stroke="#000" strokeWidth={8} />
    <rect x={-40} y={1460} width={1200} height={40} fill={GOLD} opacity={0.8} />
    {[60, 300, 780, 1000].map((wx) => (
      <rect key={wx} x={wx} y={1150} width={160} height={140} rx={14} fill={lights ? "#f2e6b8" : "#1a1e28"} stroke="#000" strokeWidth={6} />
    ))}
    <rect x={460} y={1130} width={260} height={400} fill="#151820" stroke="#000" strokeWidth={6} />
    <rect x={460 - door * 120} y={1130} width={130} height={400} fill="#3a4252" stroke="#000" strokeWidth={6} />
    <rect x={590 + door * 120} y={1130} width={130} height={400} fill="#3a4252" stroke="#000" strokeWidth={6} />
    <text x={590} y={1110} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill={NEON}>
      PLATFORM 8
    </text>
  </g>
);

/** Badge, front or back (flip 0..1 shows the back past 0.5) */
const Badge: React.FC<{ x: number; y: number; s?: number; flip?: number }> = ({ x, y, s = 1, flip = 0 }) => {
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const back = flip > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * Math.max(0.04, sx)} ${s})`}>
      <path d="M0 -150 L130 -75 L130 75 L0 150 L-130 75 L-130 -75 Z" fill={back ? "#d9c58f" : GOLD} stroke="#000" strokeWidth={6} />
      {!back ? (
        <text x={0} y={26} textAnchor="middle" fontFamily="Bebas Neue" fontSize={92} fill="#3b2a08">
          I.A.
        </text>
      ) : (
        <g>
          <text x={0} y={-24} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#3b2a08">
            RECRUITED BY
          </text>
          <text x={0} y={60} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill={RED}>
            K
          </text>
        </g>
      )}
    </g>
  );
};

/** Open ledger with names; `sold` = how many get stamped; `last` shows VEGA */
const Ledger: React.FC<{ sold: number; last?: number; names?: string[] }> = ({ sold, last = 0, names = ["AGENT ORCHID", "AGENT KESTREL", "AGENT MOTH", "AGENT LARK", "AGENT FLINT"] }) => (
  <g>
    <rect x={120} y={380} width={840} height={1080} rx={16} fill="#efe6cf" stroke="#000" strokeWidth={8} />
    <line x1={540} y1={380} x2={540} y2={1460} stroke="#b9ac8c" strokeWidth={6} />
    {last <= 0 &&
      names.map((n, i) => (
        <g key={n}>
          <text x={170} y={520 + i * 135} fontFamily="Share Tech Mono" fontSize={40} fill="#2a2418">
            {n}
          </text>
          {i < sold && (
            <g transform={`translate(780 ${505 + i * 135}) rotate(-10)`}>
              <rect x={-120} y={-42} width={240} height={70} fill="none" stroke={RED} strokeWidth={6} />
              <text x={0} y={12} textAnchor="middle" fontFamily="Bebas Neue" fontSize={56} fill={RED}>
                SOLD
              </text>
            </g>
          )}
        </g>
      ))}
    {last > 0 && (
      <g opacity={last}>
        <text x={540} y={560} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={48} fill="#2a2418">
          LAST ENTRY
        </text>
        <text x={540} y={760} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#1a1612">
          VEGA
        </text>
        <g transform="translate(540 940) rotate(-8)">
          <rect x={-220} y={-70} width={440} height={120} fill="none" stroke={RED} strokeWidth={10} />
          <text x={0} y={30} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill={RED}>
            SOLD
          </text>
        </g>
      </g>
    )}
  </g>
);

/* S1 — hook: four dots, red exits, 0:30 clock */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.0, 1.12]);
  const dots = [
    [500, 1440],
    [585, 1390],
    [540, 1560],
    [470, 1520],
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1200) scale(${z}) translate(-540 -1200)`}>
          <Hall red={1} />
          <Person x={540} y={1780} s={1.2} {...VEGA} />
          <g transform="translate(660 1560)">
            <Folder x={0} y={0} s={0.55} rot={-8} />
          </g>
          {dots.map(([x, y], i) => f > i * 0.35 * FPS && <LaserDot key={i} x={x} y={y} />)}
        </g>
        <Clock from={30} at={0} y={460} />
      </Stage>
      <Stamp look="spy" text="30 SECONDS" at={0.2} y={230} size={150} />
      <Hud text="EPISODE 9" at={3.0} y={640} />
      <Hud text="4 SNIPERS" at={5.0} y={640} color={RED} />
      <Sfx name="alarm" at={0} volume={0.35} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="beep" at={3.0} volume={0.5} />
      <Sfx name="heartbeat" at={4.4} />
      <Sfx name="tick" at={6.0} />
      <Sfx name="tick" at={7.0} />
    </AbsoluteFill>
  );
};

/* S2 — she pulls the fire alarm */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const pull = tween(f, [1.8, 2.3], [0, 1], easeOut);
  const z = tween(f, [0, 1.0], [1.0, 1.25], easeOut);
  const sh = shake(f, 2.3, 14, 0.4);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f16" />
        <g transform={`translate(540 1000) scale(${z}) translate(-540 -1000)`}>
          <AlarmBox x={540} y={1000} s={1.5} pull={pull} />
        </g>
      </Stage>
      <Hud text="NOT A DOOR" at={0.2} y={330} color={GOLD} />
      <Stamp look="spy" text="PULL" at={2.3} y={1560} size={160} color="#ffffff" rotate={5} />
      <Sfx name="whoosh" at={0.2} volume={0.5} />
      <Sfx name="click" at={2.0} />
      <Sfx name="alarm" at={2.3} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S3 — sprinklers + crowd, dots lose her */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const water = tween(f, [0.1, 0.8], [0, 1]);
  const dotX = 540 + Math.sin(t * 3) * 260;
  return (
    <AbsoluteFill>
      <Stage>
        <Hall red={1} dim={0.15} />
        <Crowd t={t} n={14} />
        <Sprinkler on={water} />
        <LaserDot x={dotX} y={1640 + Math.cos(t * 4) * 60} />
        <LaserDot x={1080 - dotX} y={1600 + Math.sin(t * 5) * 70} />
      </Stage>
      <Hud text="SPRINKLERS: ON" at={0.2} y={330} color={NEON} />
      <Stamp look="spy" text="LOST HER" at={2.8} y={520} size={130} color="#ffffff" />
      <Sfx name="rain" at={0} volume={0.6} />
      <Sfx name="whoosh" at={1.2} volume={0.4} />
      <Sfx name="sting" at={2.8} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S4 — twist: it was a signal */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const pulse = 0.5 + Math.sin(f * 0.6) * 0.5;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#08090f" />
        {[0, 1, 2].map((k) => {
          const p = ((f / FPS) * 1.2 + k / 3) % 1;
          return <circle key={k} cx={540} cy={1050} r={120 + p * 420} fill="none" stroke={RED} strokeWidth={8} opacity={1 - p} />;
        })}
        <AlarmBox x={540} y={1050} s={0.9 + pulse * 0.05} pull={1} />
      </Stage>
      <Stamp look="spy" text="BUT THAT'S NOT THE ESCAPE" at={0.05} y={300} size={84} color="#ffffff" />
      <Stamp look="spy" text="IT'S A SIGNAL" at={1.2} y={1560} size={130} />
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="bass-hit" at={1.2} />
    </AbsoluteFill>
  );
};

/* S5 — platform 8: a train door opens early */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const tx = tween(f, [0, 1.6], [1100, -60], easeOut);
  const door = tween(f, [2.2, 2.9], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0d14" />
        <rect x={0} y={1830} width={1080} height={90} fill="#151821" />
        <line x1={0} y1={1840} x2={1080} y2={1840} stroke={GOLD} strokeWidth={10} strokeDasharray="40 30" />
        <Train x={tx} door={door} />
        {door > 0.6 && <Person x={tx + 590} y={1790} s={0.95} {...BARISTA} mono="#05060a" />}
      </Stage>
      <Hud text="DOORS OPEN EARLY" at={2.2} y={330} color={NEON} />
      <Sfx name="whoosh" at={0} />
      <Sfx name="slide-up" at={2.2} volume={0.6} />
      <Sfx name="ding" at={2.3} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S6 — it's B; she pulls Vega in, doors slam */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const run = tween(f, [0.2, 1.6], [-100, 470], easeOut);
  const door = tween(f, [2.0, 2.4], [1, 0]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0d14" />
        <rect x={0} y={1830} width={1080} height={90} fill="#151821" />
        <Train x={-60} door={door} />
        <Person x={530} y={1790} s={0.95} {...BARISTA} armF={0.9} />
        {door > 0.3 && <Person x={run} y={1830} s={1.0} {...VEGA} walk={f * 0.55} />}
      </Stage>
      <Stamp look="spy" text="IT'S B" at={0.3} y={300} size={160} color={GOLD} />
      <Stamp look="spy" text="SLAM" at={2.4} y={560} size={130} color="#ffffff" rotate={6} />
      <Sfx name="sting" at={0.3} volume={0.6} />
      <Sfx name="crash" at={2.4} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S7 — snipers on the platform, too late */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const tx = tween(f, [0, 2.4], [-60, -1500], (t) => t * t);
  const dots = [
    [300, 1500],
    [760, 1540],
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0d14" />
        <rect x={0} y={1830} width={1080} height={90} fill="#151821" />
        <Train x={tx} lights />
        {f > 0.8 * FPS && (
          <g>
            <Person x={220} y={1880} s={0.8} mono="#05060a" hat="none" hair="short" shades />
            <Person x={860} y={1880} s={0.8} mono="#05060a" hat="none" hair="short" shades flip />
          </g>
        )}
        {f > 1.0 * FPS && dots.map(([x, y], i) => <LaserDot key={i} x={x} y={y} />)}
      </Stage>
      <Stamp look="spy" text="TOO LATE" at={1.0} y={340} size={150} />
      <Sfx name="whoosh" at={0} />
      <Sfx name="bass-hit" at={1.0} />
    </AbsoluteFill>
  );
};

/* S8 — Vega turns the badge over */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const flip = tween(f, [1.4, 2.2], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#14161e" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={((k * 300 - f * 20) % 1400) - 200} y={420} width={220} height={160} rx={14} fill="#0b0d12" opacity={0.6} />
        ))}
        <ellipse cx={540} cy={1060} rx={460} ry={480} fill={GOLD} opacity={0.08} />
        <Badge x={540} y={1060} s={1.9} flip={flip} />
      </Stage>
      <Hud text="B'S BADGE" at={0.2} y={330} color={GOLD} />
      <Sfx name="scan" at={0.2} volume={0.5} />
      <Sfx name="whoosh" at={1.4} volume={0.5} />
      <Sfx name="tick" at={2.2} />
    </AbsoluteFill>
  );
};

/* S9 — payoff: recruited by K; she turned */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.0], [1.9, 2.2], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120c0e" />
        <ellipse cx={540} cy={1000} rx={500} ry={520} fill={RED} opacity={0.08} />
        <Badge x={540} y={980} s={z} flip={1} />
      </Stage>
      <Stamp look="spy" text="K'S AGENT" at={0.4} y={300} size={150} />
      <Stamp look="spy" text="SHE TURNED" at={2.6} y={1640} size={120} color="#ffffff" rotate={3} />
      <Sfx name="bass-hit" at={0.4} />
      <Sfx name="sting" at={2.6} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S10 — the ledger: names stamped SOLD */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sold = Math.floor(tween(f, [0.6, 3.0], [0, 5.99]));
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f15" />
        <Ledger sold={sold} />
      </Stage>
      <Hud text="K'S LEDGER" at={0.1} y={260} color={GOLD} />
      {[0.6, 1.1, 1.6, 2.1, 2.6].map((a) => (
        <Sfx key={a} name="pop" at={a} volume={0.6} />
      ))}
    </AbsoluteFill>
  );
};

/* S11 — last page: VEGA — SOLD */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const last = tween(f, [0.6, 1.2], [0, 1]);
  const sh = shake(f, 1.6, 16, 0.5);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#0d0f15" />
        <Ledger sold={5} last={last} />
      </Stage>
      <Hud text="PAYMENT DUE: TONIGHT" at={2.0} y={1580} color={RED} />
      <Sfx name="slide-up" at={0.3} volume={0.5} />
      <Sfx name="bass-hit" at={1.6} />
      <Sfx name="heartbeat" at={2.2} />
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
        <g transform={`translate(540 1500) scale(${z}) translate(-540 -1500)`}>
          <rect x={60} y={1080} width={960} height={520} rx={30} fill="#1d222d" stroke="#000" strokeWidth={8} />
          <rect x={140} y={1160} width={340} height={260} rx={16} fill="#0b0e16" />
          <rect x={600} y={1160} width={340} height={260} rx={16} fill="#0b0e16" />
          <Person x={310} y={1560} s={0.7} {...VEGA} />
          <Person x={770} y={1560} s={0.7} {...BARISTA} flip />
          <Rain opacity={0.25} />
        </g>
        <LaserDot x={310} y={1350} />
      </Stage>
      <Hud text="WHO BOUGHT VEGA? ↓" at={0.4} y={260} color={GOLD} />
      <Stamp look="spy" text="FOLLOW FOR PART 10" at={Math.max(0.6, end - 3.0)} y={620} size={104} color="#ffffff" rotate={-3} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={1.6} />
      <Sfx name="ding" at={Math.max(0.6, end - 3.0)} volume={0.5} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 8.2, voAt: 0.15, C: S1 },
  { id: "s2", min: 4.6, voAt: 0.15, C: S2 },
  { id: "s3", min: 5.4, voAt: 0.15, C: S3 },
  { id: "s4", min: 3.6, voAt: 0.15, C: S4 },
  { id: "s5", min: 4.8, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.4, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.6, voAt: 0.15, C: S7 },
  { id: "s8", min: 4.2, voAt: 0.15, C: S8 },
  { id: "s9", min: 5.4, voAt: 0.15, C: S9 },
  { id: "s10", min: 4.4, voAt: 0.15, C: S10 },
  { id: "s11", min: 5.0, voAt: 0.15, C: S11 },
  { id: "s12", min: 8.4, voAt: 0.15, C: S12 },
];

export const ep9Scenes = scenes;
export const Ep9Platform8: React.FC = () => <Movie movie="ep9-platform8" look="spy" scenes={scenes} />;
