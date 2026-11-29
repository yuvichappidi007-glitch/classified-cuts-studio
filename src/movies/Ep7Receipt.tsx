/* Agent Vega Files — Episode 7: "The Receipt" (who ordered first).
 * Retention rules: two laser dots in frame 1, a new visual beat every 2-3 s,
 * second hook ("he never drank his coffee") at ~0:18, payoff (K = the handler)
 * at ~0:31, cliffhanger (B is gone) + follow card at the end.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import { Cafe, Chip, Cup, GOLD, LaserDot, NEON, NightSky, Person, RED, Rain, Skyline } from "../spy/art";

const BARISTA = { hat: "none" as const, hair: "bun" as const, coat: "#2f6b4f", apron: true, shades: false };
const VEGA = { hat: "fedora" as const, hair: "bob" as const };
const K = { hat: "fedora" as const, hair: "short" as const, coat: "#7b818c", shades: true };

const Steam: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const p = ((f / FPS) * 0.7 + k / 3) % 1;
        return (
          <path
            key={k}
            d={`M${x + (k - 1) * 40 * s} ${y - p * 220 * s} q ${20 * s} ${-30 * s} 0 ${-60 * s} q ${-20 * s} ${-30 * s} 0 ${-60 * s}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={8 * s}
            strokeLinecap="round"
            opacity={(1 - p) * 0.6}
          />
        );
      })}
    </g>
  );
};

/** Paper till receipt. `lines` reveal one by one with `reveal` 0..1 */
const Receipt: React.FC<{ x: number; y: number; s: number; reveal: number; mark?: number }> = ({ x, y, s, reveal, mark = 0 }) => {
  const rows: [string, string][] = [
    ["CAFÉ NOIR", ""],
    ["3 DAYS AGO  08:14", ""],
    ["2 x NOIR", "€7.00"],
    ["NAME:", "K."],
    ["PAID CASH", ""],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-150 -230 L150 -230 L150 210 l-25 18 l-25 -18 l-25 18 l-25 -18 l-25 18 l-25 -18 l-25 18 l-25 -18 l-25 18 l-25 -18 l-25 18 l-25 -18 Z" fill="#f4efe4" stroke="#000" strokeWidth={4} />
      {rows.map(([a, b], i) =>
        reveal * rows.length > i ? (
          <g key={i}>
            <text x={-125} y={-170 + i * 78} fontFamily="Share Tech Mono" fontSize={i === 0 ? 40 : 30} fill="#1b1b1f">
              {a}
            </text>
            <text x={125} y={-170 + i * 78} textAnchor="end" fontFamily="Share Tech Mono" fontSize={i === 3 ? 44 : 30} fill={i === 3 ? RED : "#1b1b1f"}>
              {b}
            </text>
          </g>
        ) : null,
      )}
      {mark > 0 && <ellipse cx={95} cy={64} rx={70 * mark} ry={42 * mark} fill="none" stroke={RED} strokeWidth={6} />}
    </g>
  );
};

/** Window across the street with a figure inside */
const FarWindow: React.FC<{ x: number; y: number; lit: number; children?: React.ReactNode }> = ({ x, y, lit, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-190} y={-280} width={380} height={420} fill={`rgba(255,200,120,${0.12 + 0.5 * lit})`} stroke="#1e2433" strokeWidth={14} />
    <line x1={0} y1={-280} x2={0} y2={140} stroke="#1e2433" strokeWidth={10} />
    {children}
  </g>
);

/* S1 — hook: two red dots on Vega and B inside the closed café */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.0, 1.2]);
  const a = tween(f, [0, 1.4], [120, 360], easeOut);
  const b = tween(f, [0.3, 1.7], [980, 740], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <rect width="1080" height="1920" fill="#06070c" />
          <ellipse cx={540} cy={1250} rx={560} ry={520} fill={RED} opacity={0.06} />
          <Person x={360} y={1750} s={1.1} {...VEGA} />
          <Person x={740} y={1750} s={1.1} {...BARISTA} flip />
          <LaserDot x={a} y={1150} />
          <LaserDot x={b} y={1150} />
        </g>
      </Stage>
      <Stamp look="spy" text="3 SECONDS" at={0.2} y={240} size={170} />
      <Hud text="EPISODE 7" at={2.6} y={430} />
      <Hud text="CLUE: 1 RECEIPT" at={4.4} y={520} color={GOLD} />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="beep" at={2.6} volume={0.5} />
      <Sfx name="tick" at={4.4} />
      <Sfx name="tick" at={5.4} />
    </AbsoluteFill>
  );
};

/* S2 — they dive, the cups explode */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 0.6, 22, 0.6);
  const burst = tween(f, [0.6, 1.6], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Cafe />
        {[260, 440, 620, 800].map((cx, i) =>
          burst < 0.05 ? (
            <Cup key={cx} x={cx} y={1180} s={0.8} />
          ) : (
            Array.from({ length: 5 }, (_, k) => (
              <path
                key={`${i}-${k}`}
                d="M0 0 l30 -14 l-8 40 Z"
                fill="#efe8dc"
                transform={`translate(${cx + Math.cos(k * 1.3 + i) * 220 * burst} ${1100 + Math.sin(k * 0.9 + i) * 200 * burst - 160 * burst}) rotate(${k * 50 + burst * 300})`}
                opacity={1 - burst * 0.5}
              />
            ))
          ),
        )}
      </Stage>
      <Stamp look="spy" text="GET DOWN!" at={0.1} y={300} size={150} color="#ffffff" />
      <Sfx name="whoosh" at={0.1} volume={0.6} />
      <Sfx name="crash" at={0.6} />
      <Sfx name="explosion" at={0.7} volume={0.4} />
    </AbsoluteFill>
  );
};

/* S3 — B rips the receipt out of the till */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const up = tween(f, [0.3, 1.2], [500, 0], easeOut);
  const reveal = tween(f, [1.4, 4.2], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <ellipse cx={540} cy={960} rx={520} ry={620} fill="#ffb37a" opacity={0.08} />
        <rect x={240} y={1340} width={600} height={220} rx={20} fill="#2a2e38" stroke="#000" strokeWidth={6} />
        <rect x={340} y={1330} width={400} height={24} fill="#000" />
        <g transform={`translate(0 ${up})`}>
          <Receipt x={540} y={960} s={1.6} reveal={reveal} />
        </g>
      </Stage>
      <Hud text="LAST ORDER BEFORE VEGA" at={1.4} y={170} color={GOLD} />
      <Sfx name="slide-up" at={0.3} volume={0.6} />
      <Sfx name="tick" at={1.4} />
      <Sfx name="tick" at={2.4} />
      <Sfx name="tick" at={3.4} />
    </AbsoluteFill>
  );
};

/* S4 — second hook: he never drank it */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 0.6], [1.6, 2.6], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0a0b12" />
        <Cup x={540} y={1250} s={z} lid={0} label="NOIR" />
        <g opacity={tween(f, [1.4, 1.8], [0, 1])}>
          <text x={540} y={1450} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={46} fill={NEON}>
            FULL. COLD. UNTOUCHED.
          </text>
        </g>
      </Stage>
      <Stamp look="spy" text="BUT HERE'S THE PROBLEM" at={0.1} y={280} size={96} color="#ffffff" />
      <Sfx name="record-scratch" at={0.1} volume={0.5} />
      <Sfx name="scan" at={1.4} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S5 — flashback: grey coat at the window seat, watching the swap */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const swap = tween(f, [1.4, 2.4], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{ filter: "sepia(0.7) contrast(1.1)" }}>
      <Stage>
        <Cafe />
        <Cup x={430 + swap * 220} y={1180} s={0.9} />
        <Cup x={650 - swap * 220} y={1180 - Math.sin(swap * Math.PI) * 100} s={0.9} label="NOIR" />
        <g transform={`translate(0 0) scale(1)`}>
          <ellipse cx={170} cy={1560} rx={190} ry={380} fill={RED} opacity={0.18 * pop(f, 0.4, 0.4)} />
          <Person x={170} y={1920} s={0.8} {...K} />
          <Cup x={250} y={1680} s={0.5} />
        </g>
      </Stage>
      <Hud text="3 DAYS AGO" at={0.1} y={330} color={GOLD} />
      <Hud text="WINDOW SEAT // WATCHING" at={1.4} y={420} color={RED} />
      <Sfx name="whoosh" at={1.4} volume={0.5} />
      <Sfx name="beep" at={1.4} />
    </AbsoluteFill>
  );
};

/* S6 — receipt close-up: K. and two coffees */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 1.0], [1.6, 2.4], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <Receipt x={540 - (z - 1.6) * 120} y={780 - (z - 1.6) * 120} s={z} reveal={1} mark={tween(f, [1.3, 1.8], [0, 1], easeOut)} />
      </Stage>
      <Stamp look="spy" text="K." at={1.4} y={1430} size={220} />
      <Sfx name="scan" at={0.1} volume={0.5} />
      <Sfx name="bass-hit" at={1.4} />
    </AbsoluteFill>
  );
};

/* S7 — payoff: across the street, K raises a cup */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const lit = tween(f, [0.5, 1.0], [0, 1]);
  const raise = tween(f, [1.6, 2.4], [0, -120], easeOut);
  const z = tween(f, [2.6, 4.2], [1, 1.35], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 860) scale(${z}) translate(-540 -860)`}>
          <NightSky hue="#070b18" />
          <Skyline y={1500} seed={21} />
          <rect x={200} y={500} width={680} height={1000} fill="#0d1119" stroke="#1e2433" strokeWidth={8} />
          <FarWindow x={540} y={900} lit={lit}>
            <Person x={0} y={140} s={0.75} {...K} armF={-120 + raise / 2} mono={lit < 0.5 ? "#000" : undefined} />
            <g transform={`translate(70 ${-70 + raise})`} opacity={lit}>
              <Cup x={0} y={0} s={0.45} label="K" />
            </g>
          </FarWindow>
        </g>
        <Rain opacity={0.25} />
      </Stage>
      <Stamp look="spy" text="THE HANDLER" at={2.8} y={220} size={150} />
      <Sfx name="click" at={0.5} />
      <Sfx name="sting" at={2.8} volume={0.7} />
      <Sfx name="bass-hit" at={2.8} />
    </AbsoluteFill>
  );
};

/* S8 — the chip is still transmitting to him */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const trace = tween(f, [0.8, 2.4], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#05070d" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={i * 100} y1={300} x2={i * 100} y2={1250} stroke={NEON} strokeOpacity={0.12} strokeWidth={2} />
        ))}
        <Chip x={260} y={1100} s={1.5} />
        {[0, 1, 2].map((k) => {
          const p = ((f / FPS) * 0.8 + k / 3) % 1;
          return <circle key={k} cx={260} cy={1100} r={60 + p * 200} fill="none" stroke={NEON} strokeWidth={5} opacity={1 - p} />;
        })}
        <path d={`M260 1100 Q 560 ${1100 - 560 * trace} ${260 + 560 * trace} ${1100 - 520 * trace}`} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="20 14" />
        <g opacity={tween(f, [2.3, 2.6], [0, 1])}>
          <circle cx={820} cy={580} r={70} fill="none" stroke={RED} strokeWidth={8} />
          <text x={820} y={480} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={48} fill={RED}>
            K
          </text>
        </g>
      </Stage>
      <Hud text="CHIP: STILL TRANSMITTING" at={0.3} y={170} color={RED} />
      <Sfx name="glitch" at={0.3} volume={0.4} />
      <Sfx name="beep" at={2.4} />
    </AbsoluteFill>
  );
};

/* S9 — she drowns the chip in coffee */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const drop = tween(f, [1.6, 2.4], [-200, 300], (t) => t * t);
  const splash = tween(f, [2.4, 3.2], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0a0b12" />
        <ellipse cx={540} cy={1000} rx={480} ry={560} fill={GOLD} opacity={0.06} />
        {splash < 0.05 && <Chip x={540} y={700 + drop} s={0.8} />}
        <Cup x={540} y={1450} s={2.4} lid={0} label="NOIR" />
        {splash > 0 &&
          Array.from({ length: 8 }, (_, k) => (
            <circle
              key={k}
              cx={540 + Math.cos(k * 0.8 - 2.4) * 260 * splash}
              cy={1000 - Math.sin(k * 0.4 + 0.3) * 260 * splash + 300 * splash * splash}
              r={18 * (1 - splash * 0.5)}
              fill="#5a3a22"
            />
          ))}
      </Stage>
      <Stamp look="spy" text="UNEXPECTED" at={0.2} y={260} size={130} color="#ffffff" />
      <Sfx name="whoosh" at={1.6} volume={0.5} />
      <Sfx name="splat" at={2.4} />
      <Sfx name="fizz" at={2.6} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S10 — signal lost, the dots vanish, K's window goes dark */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const gone = f > 1.2 * FPS;
  const lit = tween(f, [1.8, 2.4], [1, 0]);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky hue="#070b18" />
        <rect x={200} y={500} width={680} height={1000} fill="#0d1119" stroke="#1e2433" strokeWidth={8} />
        <FarWindow x={540} y={900} lit={lit}>
          {lit > 0.4 && <Person x={0} y={140} s={0.75} {...K} />}
        </FarWindow>
        {!gone && (
          <>
            <LaserDot x={420} y={1380} />
            <LaserDot x={660} y={1380} />
          </>
        )}
      </Stage>
      <Stamp look="spy" text="SIGNAL LOST" at={0.1} y={240} size={140} color={NEON} />
      <Sfx name="glitch" at={0.1} volume={0.5} />
      <Sfx name="click" at={1.8} />
    </AbsoluteFill>
  );
};

/* S11 — cliffhanger: B is gone, a fresh cup from K */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const turn = f > 1.4 * FPS;
  const z = tween(f, [2.4, 4.2], [1.4, 2.4], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        {!turn && <Person x={540} y={1700} s={1.2} {...VEGA} flip />}
        {turn && (
          <g>
            <Cup x={540} y={1200 + (z - 1.4) * 40} s={z} glow label="" />
            <Steam x={540} y={1200 - z * 230} s={z * 0.7} />
            <g opacity={tween(f, [3.0, 3.4], [0, 1])}>
              <text x={540} y={1200 - z * 95} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={22 * z} fill="#1b1b1f">
                SEE YOU SOON
              </text>
              <text x={540} y={1200 - z * 60} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={26 * z} fill={RED}>
                — K
              </text>
            </g>
          </g>
        )}
      </Stage>
      <Stamp look="spy" text="B IS GONE" at={1.4} y={470} size={130} />
      <Sfx name="whoosh" at={1.4} volume={0.5} />
      <Sfx name="sting" at={1.5} volume={0.6} />
      <Sfx name="heartbeat" at={3.0} />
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
        <Person x={380} y={1800} s={1.2} {...VEGA} />
        <Cup x={800} y={1720} s={tween(f, [0, end], [0.9, 1.2], easeOut)} glow />
        <Steam x={800} y={1720 - tween(f, [0, end], [0.9, 1.2], easeOut) * 240} s={0.9} />
        {f > 2.2 * FPS && <LaserDot x={400} y={1150} />}
      </Stage>
      <Hud text="RAN OR TAKEN? ↓" at={0.5} y={200} color={GOLD} />
      <Stamp look="spy" text="FOLLOW FOR PART 8" at={end - 2.8} y={400} size={110} color="#ffffff" rotate={-3} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={2.2} />
      <Sfx name="ding" at={end - 2.8} volume={0.5} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.8, voAt: 0.15, C: S1 },
  { id: "s2", min: 4.0, voAt: 0.15, C: S2 },
  { id: "s3", min: 5.8, voAt: 0.15, C: S3 },
  { id: "s4", min: 4.2, voAt: 0.15, C: S4 },
  { id: "s5", min: 4.8, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.2, voAt: 0.15, C: S6 },
  { id: "s7", min: 5.2, voAt: 0.15, C: S7 },
  { id: "s8", min: 4.4, voAt: 0.15, C: S8 },
  { id: "s9", min: 4.8, voAt: 0.15, C: S9 },
  { id: "s10", min: 4.2, voAt: 0.15, C: S10 },
  { id: "s11", min: 5.8, voAt: 0.15, C: S11 },
  { id: "s12", min: 8.0, voAt: 0.15, C: S12 },
];

export const ep7Scenes = scenes;
export const Ep7Receipt: React.FC = () => <Movie movie="ep7-receipt" look="spy" scenes={scenes} />;
