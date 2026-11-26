import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, shake, tween } from "../lib/engine";
import {
  Bunker,
  GOLD,
  LaserGrid,
  Moon,
  NEON,
  NightSky,
  Notebook,
  Pen,
  Person,
  RED,
  Rooftop,
  Skyline,
  Smoke,
} from "../spy/art";

export const PenCloseUp: React.FC<{ clicks: number[]; spin?: number }> = ({ clicks, spin = 0 }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const press = clicks.some((c) => t >= c && t < c + 0.12) ? 1 : 0;
  return (
    <>
      <rect width="1080" height="1920" fill="#06070b" />
      <ellipse cx={540} cy={960} rx={600} ry={260} fill={NEON} opacity={0.06} />
      <Pen x={540} y={960} s={1.45} rot={-12 + spin} press={press} glow={press ? NEON : undefined} />
    </>
  );
};

export const Guard: React.FC<{ x: number; y: number; s?: number; run?: number; flip?: boolean; opacity?: number }> = ({
  x,
  y,
  s = 1,
  run = 0,
  flip = false,
  opacity = 1,
}) => (
  <Person
    x={x}
    y={y}
    s={s}
    flip={flip}
    walk={run}
    armF={Math.sin(run) * 35}
    armB={-Math.sin(run) * 35}
    hat="cap"
    hair="short"
    coat="#2b3140"
    bulk={1.2}
    shades={false}
    rim={RED}
    opacity={opacity}
  />
);

/* S1 — hook */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <PenCloseUp clicks={[0.3, 0.9, 1.5]} spin={tween(f, [0, 3.8], [0, 6])} />
      </Stage>
      <Stamp look="spy" text="5 GADGETS. 1 PEN." at={0.5} y={300} size={130} color="#ffffff" />
      <Sfx name="click" at={0.3} />
      <Sfx name="click" at={0.9} />
      <Sfx name="click" at={1.5} />
      <Sfx name="bass-hit" at={1.5} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S2 — click 1: grappling hook off the roof */
export const PenS2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const fire = 0.9;
  const scroll = f * 22;
  const rope = tween(f, [fire, fire + 0.3], [0, 1]);
  const lift = tween(f, [fire + 0.4, fire + 1.6], [0, 1], easeOut);
  const vx = 380 + lift * 260;
  const vy = 1520 - lift * 720;
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Moon />
        <Skyline y={1350} parallax={scroll * 0.3} seed={2} />
        <Rooftop scroll={scroll} />
        <Guard x={tween(f, [0, 3], [-80, 140])} y={1520} s={0.85} run={f / 2.4} />
        <line x1={vx + 70} y1={vy - 530} x2={vx + 70 + (1000 - vx) * rope} y2={vy - 530 - (vy - 530 - 120) * rope} stroke="#cfd6e4" strokeWidth={5} opacity={rope > 0 ? 1 : 0} />
        <Person x={vx} y={vy} s={0.95} walk={lift > 0 ? 0 : f / 2.4} armF={rope > 0 ? -150 : Math.sin(f / 2.4) * 35} armB={-Math.sin(f / 2.4) * 35} />
      </Stage>
      <Hud text="CLICK 1 // GRAPPLE" at={fire} y={300} />
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="click" at={fire - 0.1} />
      <Sfx name="grapple" at={fire} />
    </AbsoluteFill>
  );
};

/* S3 — click 2: smoke screen */
export const PenS3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const puff = 0.8;
  const st = Math.max(0, f / FPS - puff);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Skyline y={1350} seed={5} />
        <Rooftop />
        <Guard x={tween(f, [0, 1.2], [1250, 900])} y={1520} s={0.9} flip run={f < 1.2 * FPS ? f / 2.4 : 0} />
        <Guard x={tween(f, [0, 1.4], [1350, 1010])} y={1520} s={0.9} flip run={f < 1.4 * FPS ? f / 2.4 : 0} />
        <Person x={380} y={1520} s={1} armF={-80} opacity={st > 0.6 ? 0 : 1} />
        {f / FPS >= puff && <Smoke x={420} y={1200} t={st} />}
      </Stage>
      <Hud text="CLICK 2 // SMOKE" at={puff} y={300} />
      <Sfx name="click" at={puff - 0.1} />
      <Sfx name="smoke" at={puff} />
    </AbsoluteFill>
  );
};

/* S4 — click 3: laser cutter through the laser grid */
export const PenS4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const on = 0.8;
  const cut = tween(f, [on + 0.2, on + 1.8], [0, 1]);
  const beamY = 600 + cut * 900;
  const sh = shake(f, on, 10, 1.6);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Bunker />
        <LaserGrid cut={cut} />
        <Person x={250} y={1820} s={1.1} armF={-80}>
          <g transform="rotate(80)">
            <Pen x={70} y={0} s={0.3} rot={0} />
          </g>
        </Person>
        {f / FPS >= on && f / FPS < on + 2 && (
          <>
            <line x1={430} y1={1300} x2={1080} y2={beamY} stroke={GOLD} strokeWidth={24} opacity={0.35} />
            <line x1={430} y1={1300} x2={1080} y2={beamY} stroke="#fff6c4" strokeWidth={7} />
          </>
        )}
      </Stage>
      <Hud text="CLICK 3 // LASER" at={on} y={300} />
      <Sfx name="click" at={on - 0.1} />
      <Sfx name="zap" at={on} />
      <Sfx name="zap" at={on + 0.5} />
      <Sfx name="zap" at={on + 1.0} />
      <Sfx name="zap" at={on + 1.5} />
    </AbsoluteFill>
  );
};

/* S5 — click 4: hologram decoy */
export const PenS5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const on = 0.8;
  const holo = tween(f, [on, on + 0.4], [0, 1]);
  const flicker = holo * (0.55 + 0.25 * Math.sin(f * 1.7));
  const gx = tween(f, [on + 0.6, on + 2.6], [-150, 900], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky hue="#10203f" />
        <Skyline y={1350} seed={11} />
        <Rooftop />
        {/* real Vega slips away */}
        <Person x={tween(f, [on, on + 1.2], [700, 1250])} y={1520} s={0.95} walk={f / 2.6} />
        {/* hologram stays put */}
        <g opacity={flicker}>
          <Person x={420} y={1520} s={0.95} mono={NEON} hat="fedora" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={300} y={820 + i * 60 + ((f * 6) % 60)} width={240} height={4} fill={NEON} opacity={0.5} />
          ))}
        </g>
        <Guard x={gx} y={1540} s={0.95} run={f / 2.4} />
        <Guard x={gx - 180} y={1540} s={0.95} run={f / 2.4 + 1} />
      </Stage>
      <Hud text="CLICK 4 // DECOY" at={on} y={300} />
      <Sfx name="click" at={on - 0.1} />
      <Sfx name="whoosh" at={on} />
      <Sfx name="glitch" at={on + 1.6} />
    </AbsoluteFill>
  );
};

/* S6 — click 5: it just writes */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const ink = tween(f, [1.4, 3.2], [0, 1]);
  const tipX = 200 + ink * 697; // follows the signature stroke
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0e16" />
        <ellipse cx={540} cy={880} rx={600} ry={500} fill="#ffcf8a" opacity={0.06} />
        <Notebook x={540} y={880} s={1.7} ink={ink} />
        <text x={540} y={660} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill="#333">GUARD LOG — NIGHT SHIFT</text>
        <g opacity={ink > 0 && ink < 1 ? 1 : 0}>
          <Pen x={tipX + 136} y={880 - 195} s={0.7} rot={125} />
        </g>
        <text x={540} y={1110} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#14213d" opacity={tween(f, [3.2, 3.5], [0, 1])}>
          BETTER LUCK NEXT TIME — V
        </text>
      </Stage>
      <Stamp look="spy" text="CLICK 5: IT WRITES" at={0.4} y={260} size={120} color="#f5c451" />
      <Sfx name="click" at={0.3} />
      <Sfx name="record-scratch" at={0.5} volume={0.5} />
      <Sfx name="sting" at={3.3} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S7 — loop: click six? */
const S7: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <PenCloseUp clicks={[end - 0.15]} spin={tween(f, [0, end], [6, 0])} />
      </Stage>
      <Stamp look="spy" text="CLICK 6 = ???" at={0.3} y={300} size={150} color="#38f2ff" />
      <Hud text="COMMENT YOUR GUESS ↓" at={1.2} y={480} color="#f5c451" />
      <Sfx name="click" at={end - 0.15} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.9, voAt: 0.4, C: S1 },
  { id: "s2", min: 4.4, voAt: 0.6, C: PenS2 },
  { id: "s3", min: 4.2, voAt: 0.5, C: PenS3 },
  { id: "s4", min: 4.2, voAt: 0.5, C: PenS4 },
  { id: "s5", min: 4.6, voAt: 0.5, C: PenS5 },
  { id: "s6", min: 5.6, voAt: 0.3, C: S6 },
  { id: "s7", min: 4.4, voAt: 0.4, C: S7 },
];

export const spyPenScenes = scenes;
export const SpyPen: React.FC = () => <Movie movie="spy-pen" look="spy" scenes={scenes} />;
