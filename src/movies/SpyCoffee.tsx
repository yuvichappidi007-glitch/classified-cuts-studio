import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, shake, tween, easeOut } from "../lib/engine";
import { Cafe, Chip, Cup, LaserDot, NEON, Person, Rain, NightSky, Skyline } from "../spy/art";

/* S1 — hook: the $40M coffee */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const zoom = tween(f, [0, 3.5], [1, 1.18]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <ellipse cx={540} cy={1180} rx={520} ry={500} fill="#ffb37a" opacity={0.08} />
        <g transform={`translate(540 1100) scale(${zoom}) translate(-540 -1100)`}>
          <rect x={0} y={1180} width={1080} height={740} fill="#2b1a12" />
          <rect x={0} y={1160} width={1080} height={30} fill="#5a3b26" />
          <Cup x={540} y={1190} s={2.6} />
          <LaserDot x={560} y={850} />
        </g>
      </Stage>
      <Stamp look="spy" text="$40,000,000" at={0.3} y={240} color="#f5c451" />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="bass-hit" at={0.25} volume={0.9} />
    </AbsoluteFill>
  );
};

/* S2 — Agent Vega enters the café */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x = tween(f, [0, 2.6], [-250, 330], easeOut);
  const walking = f < 2.6 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <Cafe />
        <Person x={830} y={1420} s={1.1} flip hat="none" hair="short" coat="#2a2f3d" bulk={1.15} shades />
        <Cup x={690} y={1372} s={0.5} />
        <Person x={x} y={1560} s={1.25} walk={walking ? f / 3.2 : 0} armF={walking ? Math.sin(f / 3.2) * 18 : 0} armB={walking ? -Math.sin(f / 3.2) * 18 : 0} />
      </Stage>
      <Hud text="AGENT VEGA // ACTIVE" at={0.2} y={330} />
      <Hud text="TARGET: COURIER" at={2.8} y={440} color="#ff3b4e" />
      <Sfx name="door-bell" at={0.1} volume={0.5} />
      <Sfx name="rain" at={0} volume={0.35} />
    </AbsoluteFill>
  );
};

/* S3 — the chip is in the lid (x-ray scan) */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const scanY = tween(f, [0.3, 1.8], [500, 1250]);
  const xray = tween(f, [1.2, 1.6], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <rect x={0} y={1250} width={1080} height={670} fill="#2b1a12" />
        <rect x={0} y={1230} width={1080} height={30} fill="#5a3b26" />
        <Cup x={300} y={1260} s={1.7} />
        <Cup x={780} y={1260} s={1.7} glow={xray > 0.5} />
        <g opacity={xray}>
          <rect x={590} y={760} width={380} height={170} fill="#021a2a" opacity={0.85} stroke={NEON} strokeWidth={4} />
          <Chip x={780} y={845} s={1.3} />
        </g>
        <rect x={0} y={scanY} width={1080} height={8} fill={NEON} opacity={f < 1.9 * FPS ? 0.9 : 0} />
        <rect x={0} y={scanY - 120} width={1080} height={120} fill={NEON} opacity={f < 1.9 * FPS ? 0.12 : 0} />
        <text x={300} y={1520} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill="#8892a6">DECOY</text>
        <text x={780} y={1520} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill={NEON}>COURIER</text>
      </Stage>
      <Hud text="MICROCHIP DETECTED" at={1.6} y={300} color="#ff3b4e" />
      <Sfx name="scan" at={0.3} volume={0.6} />
      <Sfx name="beep" at={1.6} />
    </AbsoluteFill>
  );
};

/* S4 — 3, 2, SWAP */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const swap = tween(f, [1.15, 1.6], [0, 1]);
  const sh = shake(f, 1.6, 22, 0.4);
  const count = f < 0.6 * FPS ? "3" : f < 1.15 * FPS ? "2" : "SWAP";
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <rect x={0} y={1250} width={1080} height={670} fill="#2b1a12" />
        <rect x={0} y={1230} width={1080} height={30} fill="#5a3b26" />
        <g transform={`translate(${480 * swap} ${-Math.sin(swap * Math.PI) * 120})`}>
          <Cup x={300} y={1260} s={1.7} />
        </g>
        <g transform={`translate(${-480 * swap} ${Math.sin(swap * Math.PI) * 60})`}>
          <Cup x={780} y={1260} s={1.7} glow />
        </g>
        {/* motion streaks */}
        <g opacity={swap > 0.05 && swap < 0.95 ? 0.6 : 0}>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={200} y1={900 + i * 60} x2={880} y2={900 + i * 60} stroke="#fff" strokeWidth={4} opacity={0.4} />
          ))}
        </g>
      </Stage>
      <Stamp look="spy" text={count} at={count === "3" ? 0.05 : count === "2" ? 0.6 : 1.15} y={300} size={count === "SWAP" ? 230 : 300} color={count === "SWAP" ? "#38f2ff" : "#ffffff"} />
      <Sfx name="tick" at={0.1} />
      <Sfx name="tick" at={0.6} />
      <Sfx name="whoosh" at={1.1} />
      <Sfx name="bass-hit" at={1.6} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S5 — clean escape... chip missing */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const walking = f < 1.8 * FPS;
  const x = tween(f, [0, 1.8], [200, 470], easeOut);
  const lid = tween(f, [2.0, 2.4], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <NightSky />
        <Skyline y={1350} seed={9} />
        <rect x={0} y={1500} width={1080} height={420} fill="#0a0f1a" />
        <rect x={0} y={1500} width={1080} height={6} fill="#ff4fa3" opacity={0.4} />
        <Rain />
        <Person x={x} y={1640} s={1.1} walk={walking ? f / 3.2 : 0} armF={walking ? -60 : -95}>
          <g transform="rotate(95)">
            <Cup x={0} y={60} s={0.55} lid={lid} />
          </g>
        </Person>
      </Stage>
      <Stamp look="spy" text="CHIP: MISSING" at={2.5} y={300} />
      <Sfx name="rain" at={0} volume={0.4} />
      <Sfx name="record-scratch" at={2.4} />
    </AbsoluteFill>
  );
};

/* S6 — twist: the barista is the double agent */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const raise = tween(f, [0.3, 0.9], [0, -150], easeOut);
  const push = tween(f, [0, 4], [1, 1.12]);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 1100) scale(${push}) translate(-540 -1100)`}>
          <Cafe />
          <Person x={540} y={1700} s={1.35} hat="none" hair="bun" coat="#1c2333" shades={false} smile badge armF={raise}>
            <g transform="rotate(150)">
              <Chip x={0} y={-60} s={1} />
            </g>
          </Person>
        </g>
      </Stage>
      <Stamp look="spy" text="DOUBLE AGENT" at={0.9} y={260} />
      <Sfx name="sting" at={0.2} volume={0.9} />
    </AbsoluteFill>
  );
};

/* S7 — loop: "your coffee is ready, agent" */
const S7: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const s = tween(f, [0, end], [0.8, 2.6], easeOut);
  const y = tween(f, [0, end], [1400, 1190], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#120a10" />
        <ellipse cx={540} cy={1180} rx={520} ry={500} fill="#ffb37a" opacity={0.08} />
        <rect x={0} y={1180} width={1080} height={740} fill="#2b1a12" />
        <rect x={0} y={1160} width={1080} height={30} fill="#5a3b26" />
        <Cup x={540} y={y} s={s} />
        {f > 1.2 * FPS && <LaserDot x={560} y={y - 340 * (s / 2.6)} />}
      </Stage>
      <Hud text="WHO'S THE REAL SPY? ↓" at={1.8} y={260} color="#f5c451" />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="heartbeat" at={end - 0.8} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.4, voAt: 0.4, C: S1 },
  { id: "s2", min: 6.2, voAt: 0.6, C: S2 },
  { id: "s3", min: 5.2, voAt: 0.4, C: S3 },
  { id: "s4", min: 3.6, voAt: 0.05, C: S4 },
  { id: "s5", min: 5.2, voAt: 0.3, C: S5 },
  { id: "s6", min: 4.6, voAt: 1.0, C: S6 },
  { id: "s7", min: 5.6, voAt: 0.4, C: S7 },
];

export const spyCoffeeScenes = scenes;
export const SpyCoffee: React.FC = () => <Movie movie="spy-coffee" look="spy" scenes={scenes} />;
