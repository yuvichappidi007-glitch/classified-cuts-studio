/* Agent Vega Files — Episode 6: "Trust Me, B" (the barista's side).
 * Retention rules: danger in frame 1 (laser dot on Vega), a new visual beat
 * every 2-3 s, second hook ("B is the barista") at ~0:17, payoff (the badge)
 * at ~0:35, cliffhanger + follow card at the end.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import { Cafe, Chip, Cup, GOLD, LaserDot, Moon, NEON, NightSky, Person, RED, Rain, Rooftop, Skyline } from "../spy/art";

const BARISTA = { hat: "none" as const, hair: "bun" as const, coat: "#2f6b4f", apron: true, shades: false };

/** Cup sleeve with handwriting */
const Sleeve: React.FC<{ x: number; y: number; s: number; ink: number }> = ({ x, y, s, ink }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-92 -190 L92 -190 L80 -60 L-80 -60 Z" fill="#c9a26b" stroke="#000" strokeWidth={4} />
    <clipPath id="ink">
      <rect x={-90} y={-190} width={180 * ink} height={130} />
    </clipPath>
    <g clipPath="url(#ink)">
      <text x={0} y={-132} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={34} fill="#1b1b1f">
        TRUST ME
      </text>
      <text x={0} y={-82} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={40} fill={RED}>
        — B
      </text>
    </g>
  </g>
);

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

const Badge: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -120 L100 -70 L90 60 L0 120 L-90 60 L-100 -70 Z" fill={GOLD} stroke="#000" strokeWidth={6} />
    <circle cx={0} cy={0} r={52} fill="#b8892e" stroke="#000" strokeWidth={4} />
    <text x={0} y={14} textAnchor="middle" fontFamily="Bebas Neue" fontSize={46} fill="#1b1b1f">
      I.A.
    </text>
  </g>
);

/* S1 — hook: Vega on the roof, a laser dot on her, a warm cup by her boot */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.0, 1.25]);
  const dotX = tween(f, [0, 2.0], [700, 440], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1300) scale(${z}) translate(-540 -1300)`}>
          <NightSky />
          <Moon />
          <Skyline y={1350} seed={6} />
          <Rooftop y={1500} />
          <Person x={420} y={1500} s={1.15} hat="fedora" hair="bob" />
          <LaserDot x={dotX} y={990} />
          <Cup x={900} y={1500} s={0.8} />
          <Steam x={900} y={1300} s={0.8} />
        </g>
        <Rain />
      </Stage>
      <Stamp look="spy" text="BURNED" at={0.2} y={240} size={170} />
      <Hud text="EPISODE 6" at={3.0} y={440} />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="rain" at={0} volume={0.25} />
      <Sfx name="beep" at={3.0} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S2 — the cup is still warm */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 0.5], [1.4, 2.4], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Rooftop y={1500} />
        <Cup x={540} y={1500 - (z - 1.4) * 40} s={z} glow />
        <Steam x={540} y={1500 - z * 240} s={z * 0.8} />
      </Stage>
      <Hud text="TEMP: 71°C // STILL WARM" at={1.4} y={170} color={GOLD} />
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="beep" at={1.4} />
    </AbsoluteFill>
  );
};

/* S3 — the sleeve: TRUST ME — B */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const ink = tween(f, [1.6, 3.4], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <ellipse cx={540} cy={900} rx={520} ry={600} fill="#ffb37a" opacity={0.08} />
        <g transform="translate(0 260)">
          <Cup x={540} y={1000} s={3.2} label="" />
          <Sleeve x={540} y={1000} s={3.2} ink={ink} />
        </g>
      </Stage>
      <Hud text="HANDLER: OFFLINE" at={0.2} y={170} color={RED} />
      <Sfx name="glitch" at={0.2} volume={0.4} />
      <Sfx name="scan" at={1.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S4 — second hook: B is the barista */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 1.6, 18, 0.5);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Cafe />
        <g transform={`translate(540 1560) scale(${pop(f, 0.6, 0.4)})`}>
          <ellipse cx={0} cy={-380} rx={330} ry={480} fill={RED} opacity={0.2} />
          <Person x={0} y={0} s={1.1} {...BARISTA} />
        </g>
      </Stage>
      <Stamp look="spy" text="BUT HERE'S THE TWIST" at={0.1} y={330} size={100} color="#ffffff" />
      <Stamp look="spy" text="B = THE THIEF?" at={1.6} y={470} size={140} />
      <Sfx name="record-scratch" at={0.1} volume={0.5} />
      <Sfx name="bass-hit" at={1.6} />
    </AbsoluteFill>
  );
};

/* S5 — flashback: the cup swap (Ep1 callback) */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const swap = tween(f, [0.8, 1.8], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{ filter: "sepia(0.7) contrast(1.1)" }}>
      <Stage>
        <Cafe />
        <Cup x={380 + swap * 320} y={1180} s={1.1} />
        <Cup x={700 - swap * 320} y={1180 - Math.sin(swap * Math.PI) * 120} s={1.1} label="NOIR" />
        <Person x={850} y={1700} s={0.9} {...BARISTA} armF={-70 + swap * 30} smile />
      </Stage>
      <Hud text="3 DAYS AGO" at={0.1} y={330} color={GOLD} />
      <Sfx name="whoosh" at={0.8} volume={0.6} />
      <Sfx name="pop" at={1.8} />
    </AbsoluteFill>
  );
};

/* S6 — midnight, Café Noir, chairs up */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const flick = Math.floor(f / 4) % 7 === 0 ? 0.3 : 1;
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky hue="#070b18" />
        <Skyline y={1300} seed={13} />
        <rect x={180} y={820} width={720} height={720} fill="#0b0d14" stroke="#1e2433" strokeWidth={8} />
        <rect x={240} y={1000} width={600} height={360} fill="#141826" />
        {[300, 480, 660].map((cx) => (
          <path key={cx} d={`M${cx} 1340 l40 -90 l40 90 M${cx + 10} 1250 h60`} stroke="#3a4152" strokeWidth={8} fill="none" />
        ))}
        <text x={540} y={930} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#ff4fa3" opacity={flick} style={{ filter: "drop-shadow(0 0 16px #ff4fa3)" }}>
          CAFÉ NOIR
        </text>
      </Stage>
      <Hud text="00:00" at={0.2} y={200} color={GOLD} />
      <Stamp look="spy" text="CLOSED" at={1.8} y={360} size={120} color="#9aa3b2" />
      <Sfx name="tick" at={0.2} />
      <Sfx name="tick" at={1.2} />
      <Sfx name="sting" at={1.8} volume={0.4} />
    </AbsoluteFill>
  );
};

/* S7 — the barista steps out, hands up */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x = tween(f, [0.2, 1.6], [1180, 640], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#06070c" />
        <ellipse cx={x} cy={1100} rx={360} ry={620} fill={NEON} opacity={0.07} />
        <Person x={x} y={1700} s={1.3} {...BARISTA} armF={-170} armB={-170} walk={f < 1.6 * FPS ? f / 3 : 0} flip />
        <Person x={170} y={1800} s={1.0} hat="fedora" hair="bob" opacity={0.85} />
      </Stage>
      <Hud text="NO WEAPON" at={2.0} y={200} color="#7CFFB2" />
      <Sfx name="whoosh" at={0.2} volume={0.5} />
      <Sfx name="beep" at={2.0} />
    </AbsoluteFill>
  );
};

/* S8 — payoff: the apron flips, a badge */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const flip = tween(f, [0.5, 0.9], [0, 1], easeOut);
  const flash = tween(f, [0.85, 0.95, 1.3], [0, 0.85, 0]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#06070c" />
        <ellipse cx={540} cy={800} rx={480} ry={480} fill={GOLD} opacity={0.12 * flip} />
        <g transform={`translate(540 820) scale(${Math.max(0.05, Math.abs(1 - 2 * flip))} 1)`}>
          {flip < 0.5 ? (
            <path d="M-170 -260 L170 -260 L210 300 L-210 300 Z" fill="#2f6b4f" stroke="#1d4634" strokeWidth={10} />
          ) : (
            <Badge x={0} y={0} s={2.6} />
          )}
        </g>
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Stage>
      <Stamp look="spy" text="INTERNAL AFFAIRS" at={1.2} y={200} size={130} color={GOLD} />
      <Sfx name="whoosh" at={0.5} volume={0.6} />
      <Sfx name="bass-hit" at={0.9} />
      <Sfx name="sting" at={1.2} volume={0.7} />
    </AbsoluteFill>
  );
};

/* S9 — the chip was a trap for the handler */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const trace = tween(f, [0.8, 2.4], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#05070d" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={i * 100} y1={300} x2={i * 100} y2={1150} stroke={NEON} strokeOpacity={0.12} strokeWidth={2} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={300 + i * 106} x2={1080} y2={300 + i * 106} stroke={NEON} strokeOpacity={0.12} strokeWidth={2} />
        ))}
        <Chip x={220} y={980} s={1.4} />
        <path
          d={`M220 980 Q 520 ${980 - 500 * trace} ${220 + 620 * trace} ${980 - 480 * trace}`}
          fill="none"
          stroke={NEON}
          strokeWidth={6}
          strokeDasharray="20 14"
        />
        <g opacity={tween(f, [2.3, 2.6], [0, 1])}>
          <circle cx={840} cy={500} r={70} fill="none" stroke={RED} strokeWidth={8} />
          <circle cx={840} cy={500} r={18} fill={RED} />
          <text x={840} y={400} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill={RED}>
            HANDLER
          </text>
        </g>
      </Stage>
      <Stamp look="spy" text="A TRAP FOR HIM" at={2.5} y={180} size={130} />
      <Sfx name="scan" at={0.8} volume={0.5} />
      <Sfx name="beep" at={2.5} />
    </AbsoluteFill>
  );
};

/* S10 — two red dots slide across the window */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const a = tween(f, [0.2, 1.4], [-100, 360], easeOut);
  const b = tween(f, [0.5, 1.7], [1180, 760], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#06070c" />
        <Person x={360} y={1750} s={1.1} hat="fedora" hair="bob" />
        <Person x={760} y={1750} s={1.1} {...BARISTA} flip />
        <LaserDot x={a} y={1150} />
        <LaserDot x={b} y={1150} />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={0} y1={400 + k * 8} x2={1080} y2={400 + k * 8} stroke={RED} strokeOpacity={0.15} />
        ))}
      </Stage>
      <Stamp look="spy" text="FOUND" at={1.6} y={240} size={190} />
      <Sfx name="heartbeat" at={0.1} />
      <Sfx name="alarm" at={1.6} volume={0.3} />
    </AbsoluteFill>
  );
};

/* S11 — "Run." Lights out, the cup shatters */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const out = f > 1.9 * FPS;
  const shards = tween(f, [2.0, 2.8], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill={out ? "#000" : "#06070c"} />
        {!out && <Person x={540} y={1650} s={1.5} {...BARISTA} />}
        {out &&
          Array.from({ length: 9 }, (_, k) => (
            <path
              key={k}
              d="M0 0 l40 -20 l-10 50 Z"
              fill="#efe8dc"
              transform={`translate(${540 + Math.cos(k * 0.7) * 420 * shards} ${900 + Math.sin(k * 1.3) * 340 * shards}) rotate(${k * 40 + shards * 200})`}
              opacity={1 - shards * 0.6}
            />
          ))}
      </Stage>
      <Stamp look="spy" text="RUN." at={1.0} y={300} size={260} color="#ffffff" />
      <Sfx name="glitch" at={1.0} volume={0.5} />
      <Sfx name="snip" at={1.9} />
      <Sfx name="bass-hit" at={2.0} />
    </AbsoluteFill>
  );
};

/* S12 — loop back to the rooftop cup + follow card */
const S12: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Moon x={860} y={680} />
        <Rooftop y={1500} />
        <Cup x={540} y={1500} s={tween(f, [0, end], [0.9, 1.6], easeOut)} glow />
        <Steam x={540} y={1500 - tween(f, [0, end], [0.9, 1.6], easeOut) * 240} s={1.2} />
        {f > 2.0 * FPS && <LaserDot x={560} y={1150} />}
      </Stage>
      <Hud text="BARISTA OR HANDLER? ↓" at={0.6} y={200} color={GOLD} />
      <Stamp look="spy" text="FOLLOW FOR PART 7" at={end - 2.6} y={380} size={110} color="#ffffff" rotate={-3} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={2.0} />
      <Sfx name="ding" at={end - 2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.8, voAt: 0.15, C: S1 },
  { id: "s2", min: 4.4, voAt: 0.15, C: S2 },
  { id: "s3", min: 5.2, voAt: 0.15, C: S3 },
  { id: "s4", min: 5.0, voAt: 0.15, C: S4 },
  { id: "s5", min: 4.4, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.0, voAt: 0.15, C: S6 },
  { id: "s7", min: 4.2, voAt: 0.15, C: S7 },
  { id: "s8", min: 4.6, voAt: 0.15, C: S8 },
  { id: "s9", min: 4.6, voAt: 0.15, C: S9 },
  { id: "s10", min: 3.8, voAt: 0.15, C: S10 },
  { id: "s11", min: 4.6, voAt: 0.15, C: S11 },
  { id: "s12", min: 9.0, voAt: 0.15, C: S12 },
];

export const ep6Scenes = scenes;
export const Ep6Barista: React.FC = () => <Movie movie="ep6-barista" look="spy" scenes={scenes} />;
