/* Agent Vega Files — Episode 5: "Check Your Coffee" (the handler reveal).
 * Built to the retention rules: danger in frame 1, a new visual beat every
 * 2-3 s, second hook at ~0:17, payoff (the reveal) before 0:40.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import { Cafe, Chip, Cup, Earpiece, LaserDot, NEON, NightSky, Person, RED, Skyline } from "../spy/art";

const CafeCounter: React.FC = () => (
  <>
    <rect width="1080" height="1920" fill="#120a10" />
    <ellipse cx={540} cy={1180} rx={520} ry={500} fill="#ffb37a" opacity={0.08} />
    <rect x={0} y={1180} width={1080} height={740} fill="#2b1a12" />
    <rect x={0} y={1160} width={1080} height={30} fill="#5a3b26" />
  </>
);

const Waves: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = RED }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((k) => {
        const r = ((f * 4 + k * 60) % 240) + 40;
        return <circle key={k} cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={6} opacity={1 - r / 280} />;
      })}
    </g>
  );
};

/** The handler: a red-lit silhouette with glowing eyes */
const Handler: React.FC<{ x: number; y: number; s: number; eyes?: number; children?: React.ReactNode }> = ({ x, y, s, eyes = 1, children }) => (
  <g>
    <ellipse cx={x} cy={y - 420 * s} rx={420 * s} ry={560 * s} fill={RED} opacity={0.18} />
    <Person x={x} y={y} s={s} hat="fedora" hair="short" mono="#14060a" armF={children ? -95 : 0} bulk={1.2}>
      {children}
    </Person>
    <g opacity={eyes}>
      <rect x={x + 6 * s} y={y - 662 * s} width={22 * s} height={8 * s} rx={4 * s} fill={RED} />
      <rect x={x + 36 * s} y={y - 662 * s} width={22 * s} height={8 * s} rx={4 * s} fill={RED} />
    </g>
  </g>
);

/* S1 — hook: the cup, the laser dot */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const z = tween(f, [0, d / FPS], [1.05, 1.3]);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1100) scale(${z}) translate(-540 -1100)`}>
          <CafeCounter />
          <Cup x={540} y={1190} s={2.6} />
          <LaserDot x={560} y={850} />
        </g>
      </Stage>
      <Stamp look="spy" text="CHECK YOUR COFFEE" at={0.2} y={260} size={120} color="#f5c451" />
      <Hud text="EPISODE 5" at={2.6} y={430} />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="bass-hit" at={0.2} />
      <Sfx name="beep" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S2 — lid off, the chip rises */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const lid = tween(f, [0.2, 0.6], [0, 1], easeOut);
  const rise = tween(f, [0.8, 1.6], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <CafeCounter />
        <Cup x={540} y={1190} s={2.6} lid={lid} />
        <g opacity={rise}>
          <Chip x={540} y={600 - rise * 120} s={2.6} />
        </g>
      </Stage>
      <Hud text="CHIP #001 // RECOVERED" at={1.8} y={170} />
      <Sfx name="pop" at={0.2} />
      <Sfx name="whoosh" at={0.8} volume={0.6} />
      <Sfx name="beep" at={1.8} />
    </AbsoluteFill>
  );
};

/* S3 — still transmitting */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 2.4, 16, 0.5);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#05070d" />
        <Waves x={540} y={760} />
        <Chip x={540} y={760} s={3.2} />
      </Stage>
      <Hud text="TRANSMITTING…" at={0.3} y={1050} color={RED} />
      <Stamp look="spy" text="LIVE" at={2.4} y={260} size={180} />
      <Sfx name="beep" at={0.3} />
      <Sfx name="beep" at={0.9} />
      <Sfx name="beep" at={1.5} />
      <Sfx name="alarm" at={2.4} volume={0.35} />
    </AbsoluteFill>
  );
};

/* S4 — second hook: the signal leads to Café Noir */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const lines = tween(f, [0.6, 2.0], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Skyline y={1500} seed={21} />
        {[
          [80, 300],
          [1000, 420],
          [200, 1700],
        ].map(([sx, sy], i) => (
          <line key={i} x1={sx} y1={sy} x2={sx + (560 - sx) * lines} y2={sy + (1180 - sy) * lines} stroke={NEON} strokeWidth={5} strokeDasharray="18 12" />
        ))}
        <g opacity={tween(f, [1.9, 2.2], [0, 1])}>
          <circle cx={560} cy={1180} r={90} fill="none" stroke={RED} strokeWidth={8} />
          <text x={560} y={1060} textAnchor="middle" fontFamily="Bebas Neue" fontSize={70} fill="#ff4fa3" style={{ filter: "drop-shadow(0 0 12px #ff4fa3)" }}>
            CAFÉ NOIR
          </text>
        </g>
      </Stage>
      <Stamp look="spy" text="BUT THAT'S NOT THE PROBLEM" at={0.1} y={250} size={96} color="#ffffff" />
      <Sfx name="scan" at={0.6} volume={0.6} />
      <Sfx name="bass-hit" at={2.0} />
    </AbsoluteFill>
  );
};

/* S5 — three suspects */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const who = [
    { x: 230, at: 0.4, el: <Person x={0} y={0} s={0.8} hat="none" hair="short" coat="#2a2f3d" bulk={1.15} /> },
    { x: 540, at: 1.0, el: <Person x={0} y={0} s={0.8} hat="none" hair="bun" coat="#1c2333" shades={false} /> },
    {
      x: 850,
      at: 1.6,
      el: (
        <g>
          <ellipse cx={0} cy={-300} rx={220} ry={360} fill={RED} opacity={0.3} />
          <Person x={0} y={0} s={0.8} mono="#14060a" hat="fedora" bulk={1.2} />
        </g>
      ),
    },
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        {who.map((w, i) => (
          <g key={i} transform={`translate(${w.x} 1500) scale(${pop(f, w.at, 0.35)})`}>
            {w.el}
            <text x={0} y={-640} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#f5c451">?</text>
          </g>
        ))}
      </Stage>
      <Hud text="3 SUSPECTS // 1 VOICE" at={2.2} y={330} color={RED} />
      <Sfx name="tick" at={0.4} />
      <Sfx name="tick" at={1.0} />
      <Sfx name="tick" at={1.6} />
    </AbsoluteFill>
  );
};

/* S6 — the courier: asleep */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        <Person x={540} y={1600} s={1.2} hat="none" hair="short" coat="#2a2f3d" bulk={1.15} />
        {[0, 1, 2].map((k) => (
          <text key={k} x={640 + k * 50} y={760 - ((f / FPS * 60 + k * 50) % 150)} fontFamily="Bebas Neue" fontSize={70 + k * 15} fill="#ffffff" opacity={0.8}>
            Z
          </text>
        ))}
      </Stage>
      <Stamp look="spy" text="CLEARED" at={0.6} y={300} color="#7CFFB2" />
      <Sfx name="pop" at={0.6} />
    </AbsoluteFill>
  );
};

/* S7 — the barista: gone */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const swing = Math.sin(f / 5) * 14 * tween(f, [0, 3.5], [1, 0.3]);
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        <line x1={540} y1={880} x2={540} y2={920} stroke="#000" strokeWidth={8} />
        <g transform={`rotate(${swing} 540 920)`}>
          <path d="M470 920 L610 920 L640 1240 L440 1240 Z" fill="#2f6b4f" stroke="#1d4634" strokeWidth={8} />
        </g>
      </Stage>
      <Stamp look="spy" text="GONE" at={0.5} y={300} size={200} />
      <Sfx name="whoosh" at={0.3} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S8 — push into the dark back room */
const S8: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const z = tween(f, [0, end], [1, 1.5]);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
          <rect width="1080" height="1920" fill="#07040a" />
          <rect x={340} y={560} width={400} height={900} fill="#0f0609" stroke={RED} strokeWidth={6} opacity={0.8} />
          <ellipse cx={540} cy={1010} rx={300} ry={420} fill={RED} opacity={tween(f, [0.5, end], [0.05, 0.25])} />
          <g opacity={tween(f, [end - 1.2, end - 0.8], [0, 1])}>
            <rect x={496} y={860} width={34} height={12} rx={6} fill={RED} />
            <rect x={552} y={860} width={34} height={12} rx={6} fill={RED} />
          </g>
        </g>
      </Stage>
      <Sfx name="heartbeat" at={0.2} />
      <Sfx name="heartbeat" at={1.2} />
      <Sfx name="sting" at={end - 1.0} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S9 — the reveal: her own handler */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sh = shake(f, 0.3, 24, 0.6);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#07040a" />
        <Handler x={540} y={2050} s={2.0} />
      </Stage>
      <Stamp look="spy" text="THE HANDLER" at={0.3} y={240} size={170} />
      <Sfx name="bass-hit" at={0.3} />
      <Sfx name="sting" at={0.35} volume={0.8} />
    </AbsoluteFill>
  );
};

/* S10 — "Good morning, Agent Vega. Enjoy the coffee?" */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const second = f > 2.0 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#07040a" />
        <Handler x={540} y={2100} s={1.6}>
          <g transform="rotate(95)">
            <Cup x={0} y={40} s={0.55} />
          </g>
        </Handler>
        <Earpiece x={540} y={420} color={RED} label={second ? "ENJOY THE COFFEE?" : "GOOD MORNING, AGENT VEGA."} />
      </Stage>
      <Sfx name="glitch" at={0.1} volume={0.5} />
      <Sfx name="glitch" at={2.0} volume={0.4} />
    </AbsoluteFill>
  );
};

/* S11 — she crushes the chip: signal lost both ways */
const S11: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const crush = tween(f, [0.6, 1.0], [1, 0.25], easeOut);
  const flash = tween(f, [0.95, 1.05, 1.4], [0, 0.9, 0]);
  const lost = f > 2.4 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#05070d" />
        <g transform={`translate(540 880) scale(${crush} ${crush * 0.6})`}>
          <Chip x={0} y={0} s={3} />
        </g>
        {f > 1.0 * FPS &&
          [0, 1, 2, 3, 4, 5].map((k) => (
            <line key={k} x1={540} y1={880} x2={540 + Math.cos(k) * 320} y2={880 + Math.sin(k * 1.7) * 260} stroke="#9aa3b2" strokeWidth={6} opacity={0.6} />
          ))}
        <Earpiece x={540} y={1550} color={lost ? "#7a7f8a" : RED} label={lost ? "SIGNAL LOST — BOTH WAYS" : "LISTENING…"} level={lost ? 0.05 : 1} />
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Stage>
      <Sfx name="snip" at={0.9} />
      <Sfx name="bass-hit" at={1.0} />
      <Sfx name="glitch" at={2.4} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S12 — loop: back to the cup */
const S12: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <CafeCounter />
        <Cup x={540} y={tween(f, [0, end], [1400, 1190], easeOut)} s={tween(f, [0, end], [1.2, 2.6], easeOut)} />
        {f > 1.0 * FPS && <LaserDot x={560} y={850} />}
      </Stage>
      <Hud text="WHO'S NEXT? ↓" at={0.8} y={300} color="#f5c451" />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={end - 0.8} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.2, voAt: 0.15, C: S1 },
  { id: "s2", min: 4.6, voAt: 0.15, C: S2 },
  { id: "s3", min: 4.8, voAt: 0.15, C: S3 },
  { id: "s4", min: 5.0, voAt: 0.15, C: S4 },
  { id: "s5", min: 4.6, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.6, voAt: 0.15, C: S6 },
  { id: "s7", min: 4.2, voAt: 0.15, C: S7 },
  { id: "s8", min: 4.4, voAt: 0.15, C: S8 },
  { id: "s9", min: 5.0, voAt: 0.15, C: S9 },
  { id: "s10", min: 5.2, voAt: 0.15, C: S10 },
  { id: "s11", min: 6.4, voAt: 0.15, C: S11 },
  { id: "s12", min: 7.0, voAt: 0.15, C: S12 },
];

export const ep5Scenes = scenes;
export const Ep5Handler: React.FC = () => <Movie movie="ep5-handler" look="spy" scenes={scenes} />;
