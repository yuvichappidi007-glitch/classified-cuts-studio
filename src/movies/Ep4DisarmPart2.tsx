/* Agent Vega Files — Episode 4: "60 Seconds to Disarm — Part 2" (the answer).
 * Red stops the timer but not the radio trigger; blue kills the radio but not
 * the clock. Vega cuts both. Ends on a callback to Episode 1 (the coffee).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, shake, tween } from "../lib/engine";
import { Bomb, Bunker, Cup, Earpiece, LaserDot, NEON, Opera, Pliers, RED } from "../spy/art";

const XrayGrid: React.FC = () => (
  <>
    <rect width="1080" height="1920" fill="#020a12" />
    {Array.from({ length: 30 }, (_, i) => (
      <line key={i} x1={i * 40} y1={0} x2={i * 40} y2={1920} stroke={NEON} opacity={0.06} />
    ))}
  </>
);

/** Tiny radio receiver with a blinking light and signal arcs */
const Receiver: React.FC<{ x: number; y: number; s?: number; on?: boolean }> = ({ x, y, s = 1, on = true }) => {
  const f = useCurrentFrame();
  const blink = on && Math.floor(f / 8) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-70} y={-50} width={140} height={100} rx={12} fill="#06243a" stroke={NEON} strokeWidth={5} />
      <line x1={40} y1={-50} x2={60} y2={-150} stroke={NEON} strokeWidth={6} />
      <circle cx={-30} cy={0} r={14} fill={blink ? RED : "#3a0a10"} />
      {on &&
        [1, 2, 3].map((k) => (
          <path
            key={k}
            d={`M${60 - k * 22} ${-150 - k * 18} Q60 ${-170 - k * 30} ${60 + k * 22} ${-150 - k * 18}`}
            fill="none"
            stroke={NEON}
            strokeWidth={4}
            opacity={((f / 10 + k) % 3) / 3}
          />
        ))}
      <text x={0} y={90} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill={NEON}>
        RECEIVER
      </text>
    </g>
  );
};

/* S1 — hook: both answers lose */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x1 = tween(f, [2.0, 2.4], [0, 1], easeOut);
  const x2 = tween(f, [4.4, 4.8], [0, 1], easeOut);
  const cross = (cx: number, p: number) => (
    <g opacity={p} transform={`translate(${cx} 1000) scale(${0.6 + 0.4 * p})`}>
      <line x1={-170} y1={-170} x2={170} y2={170} stroke="#fff" strokeWidth={34} strokeLinecap="round" />
      <line x1={170} y1={-170} x2={-170} y2={170} stroke="#fff" strokeWidth={34} strokeLinecap="round" />
    </g>
  );
  return (
    <AbsoluteFill>
      <Stage>
        <rect x={0} y={0} width={540} height={1920} fill="#5c0d14" />
        <rect x={540} y={0} width={540} height={1920} fill="#0d2a5c" />
        <text x={270} y={720} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#ff6b6b">RED</text>
        <text x={810} y={720} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#6bb0ff">BLUE</text>
        {cross(270, x1)}
        {cross(810, x2)}
      </Stage>
      <Stamp look="spy" text="PART 2" at={0.2} y={260} color="#f5c451" />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="record-scratch" at={2.0} volume={0.6} />
      <Sfx name="record-scratch" at={4.4} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S2 — rewind to 00:01 */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const glitch = f < 0.8 * FPS && f % 4 < 2;
  return (
    <AbsoluteFill style={{ translate: glitch ? "16px 0px" : "0px 0px" }}>
      <Stage>
        <XrayGrid />
        <Bomb x={540} y={780} s={tween(f, [0, 4], [1.2, 1.45])} time="00:01" xray cut={{ yellow: true }} />
      </Stage>
      <Hud text="◀◀ REWIND" at={0.1} y={300} color="#ffffff" />
      <Sfx name="glitch" at={0} />
      <Sfx name="heartbeat" at={1.2} />
    </AbsoluteFill>
  );
};

/* S3 — red goes to the timer, blue goes to a receiver */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const red = tween(f, [0.6, 1.6], [0, 1]);
  const blue = tween(f, [2.6, 3.8], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <XrayGrid />
        <Bomb x={430} y={700} s={1.05} time="00:01" xray cut={{ yellow: true }} />
        {/* red trace up to the timer */}
        <path d="M200 800 L120 800 L120 450 L300 450" fill="none" stroke="#ff6b6b" strokeWidth={14} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - red} />
        <text x={120} y={420} fontFamily="Share Tech Mono" fontSize={44} fill="#ff6b6b" opacity={red}>RED → TIMER</text>
        {/* blue trace out to the receiver */}
        <path d="M720 880 L860 880 L860 1180" fill="none" stroke="#6bb0ff" strokeWidth={14} strokeLinecap="round"
          pathLength={1} strokeDasharray={1} strokeDashoffset={1 - blue} />
        <g opacity={tween(f, [3.6, 3.9], [0, 1])}>
          <Receiver x={860} y={1530} s={1.1} />
        </g>
        <text x={590} y={1060} fontFamily="Share Tech Mono" fontSize={40} fill="#6bb0ff" opacity={blue}>BLUE → ?</text>
      </Stage>
      <Sfx name="scan" at={0.6} volume={0.5} />
      <Sfx name="beep" at={3.8} />
    </AbsoluteFill>
  );
};

/* S4 — the receiver listens to the fake voice */
const S4: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <Earpiece x={540} y={520} color={RED} label="SAME FREQUENCY" />
        <Receiver x={540} y={1560} s={1.6} />
        <line x1={540} y1={680} x2={540} y2={1250} stroke={RED} strokeWidth={5} strokeDasharray="20 18" />
      </Stage>
      <Sfx name="glitch" at={0.3} volume={0.4} />
      <Sfx name="sting" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S5 — the dilemma, side by side */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const col = (x: number, color: string, title: string, good: string, bad: string, at: number) => (
    <g opacity={tween(f, [at, at + 0.3], [0, 1])}>
      <rect x={x - 230} y={420} width={460} height={760} rx={24} fill="rgba(5,7,13,0.85)" stroke={color} strokeWidth={6} />
      <text x={x} y={540} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill={color}>{title}</text>
      <text x={x} y={700} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={38} fill="#7CFFB2">✓ {good}</text>
      <text x={x} y={820} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={38} fill="#ff6b6b">✗ {bad}</text>
      <text x={x} y={1060} textAnchor="middle" fontFamily="Bebas Neue" fontSize={96} fill="#ff6b6b" opacity={tween(f, [at + 1.4, at + 1.7], [0, 1])}>
        LOSE
      </text>
    </g>
  );
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#07080c" />
        {col(285, "#ff6b6b", "CUT RED", "TIMER STOPS", "RADIO LIVE", 0.3)}
        {col(795, "#6bb0ff", "CUT BLUE", "RADIO DEAD", "CLOCK RUNS", 3.6)}
      </Stage>
      <Sfx name="beep" at={0.3} />
      <Sfx name="alarm" at={1.8} volume={0.3} />
      <Sfx name="beep" at={3.6} />
      <Sfx name="alarm" at={5.1} volume={0.3} />
    </AbsoluteFill>
  );
};

/* S6 — she cuts both: blue, then red */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t1 = 1.4;
  const t2 = 3.8;
  const cutBlue = f >= t1 * FPS;
  const cutRed = f >= t2 * FPS;
  const px = f < t1 * FPS ? tween(f, [0, t1], [1300, 640], easeOut) : tween(f, [t1 + 0.4, t2], [640, 420], easeOut);
  const py = f < t1 * FPS ? 1420 : tween(f, [t1 + 0.4, t2], [1420, 1350]);
  const sh = shake(f, t2, 30, 0.7);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Bunker />
        <Bomb x={540} y={880} s={1.5} time={cutRed ? "00:00" : "00:01"} cut={{ yellow: true, blue: cutBlue, red: cutRed }} />
        <Pliers x={px} y={py} s={1.6} rot={-30} open={(cutBlue && f < (t1 + 0.3) * FPS) || cutRed ? 0 : 0.6} />
      </Stage>
      <Hud text="BLUE: RADIO CUT" at={t1 + 0.1} y={300} color="#6bb0ff" />
      <Hud text="RED: TIMER CUT — 00:00" at={t2 + 0.1} y={410} color="#7CFFB2" />
      <Sfx name="snip" at={t1} />
      <Sfx name="heartbeat" at={t1 + 0.6} />
      <Sfx name="snip" at={t2} />
      <Sfx name="bass-hit" at={t2 + 0.05} />
    </AbsoluteFill>
  );
};

/* S7 — curtain rises, nobody knew */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const rise = tween(f, [0.3, 2.4], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Opera spot={1 + rise} />
        {/* front curtain rising */}
        <rect x={0} y={300 - rise * 1300} width={1080} height={1160} fill="#6b0f1e" />
        {Array.from({ length: 10 }, (_, k) => (
          <line key={k} x1={k * 110 + 50} y1={300 - rise * 1300} x2={k * 110 + 50} y2={1460 - rise * 1300} stroke="#4a0914" strokeWidth={14} />
        ))}
      </Stage>
      <Sfx name="twinkle" at={0.4} />
      <Sfx name="ding" at={2.4} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S8 — "Now check your coffee" */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const second = f > 3.2 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <Earpiece x={540} y={540} color={RED} label={second ? "NOW CHECK YOUR COFFEE." : "NICE WORK, AGENT VEGA."} />
        <g opacity={tween(f, [3.6, 4.2], [0, 1])}>
          <Cup x={540} y={1700} s={1.6} />
          <LaserDot x={560} y={1460} />
        </g>
      </Stage>
      <Sfx name="glitch" at={0.5} />
      <Sfx name="sting" at={3.4} volume={0.8} />
    </AbsoluteFill>
  );
};

/* S9 — who is the voice? */
const S9: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <ellipse cx={540} cy={1180} rx={520} ry={500} fill="#ffb37a" opacity={0.08} />
        <rect x={0} y={1180} width={1080} height={740} fill="#2b1a12" />
        <rect x={0} y={1160} width={1080} height={30} fill="#5a3b26" />
        <Cup x={540} y={1190} s={tween(f, [0, end], [2.2, 2.6])} />
        <LaserDot x={560} y={850} />
      </Stage>
      <Hud text="WHO IS THE VOICE? ↓" at={0.6} y={300} color="#f5c451" />
      <Sfx name="heartbeat" at={end - 1.0} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.8, voAt: 0.3, C: S1 },
  { id: "s2", min: 5.6, voAt: 0.6, C: S2 },
  { id: "s3", min: 7.0, voAt: 0.4, C: S3 },
  { id: "s4", min: 6.6, voAt: 0.4, C: S4 },
  { id: "s5", min: 8.4, voAt: 0.3, C: S5 },
  { id: "s6", min: 7.2, voAt: 0.3, C: S6 },
  { id: "s7", min: 5.6, voAt: 0.8, C: S7 },
  { id: "s8", min: 7.4, voAt: 0.4, C: S8 },
  { id: "s9", min: 6.4, voAt: 0.5, C: S9 },
];

export const ep4Scenes = scenes;
export const Ep4DisarmPart2: React.FC = () => <Movie movie="ep4-disarm-p2" look="spy" scenes={scenes} />;
