/* Agent Vega Files — Episode 3: "The Gadget Nobody Suspected" (60+ s cut).
 * Reuses the gadget scenes from the first cut and adds the mission setup,
 * the vault, the stand-off and the vanish.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, tween } from "../lib/engine";
import { Bunker, Folder, GOLD, Moon, NEON, NightSky, Notebook, Pen, Person, RED, Skyline, Tower } from "../spy/art";
import { Guard, PenCloseUp, PenS2, PenS3, PenS4, PenS5 } from "./SpyPen";

/* S1 — hook */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <PenCloseUp clicks={[0.3, 2.4, 4.6]} spin={tween(f, [0, d / FPS], [0, 8])} />
      </Stage>
      <Stamp look="spy" text="$2 PEN. 9 GUARDS." at={0.5} y={300} size={130} color="#ffffff" />
      <Sfx name="click" at={0.3} />
      <Sfx name="click" at={2.4} />
      <Sfx name="click" at={4.6} />
      <Sfx name="bass-hit" at={0.5} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S2 — the mission: one file, tallest tower */
const S2: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const zoom = tween(f, [0, d / FPS], [1, 1.15]);
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 600) scale(${zoom}) translate(-540 -600)`}>
          <NightSky />
          <Moon x={850} y={300} />
          <Skyline y={1500} seed={13} />
          <Tower />
        </g>
        <Person x={220} y={1880} s={0.75} armF={-60}>
          <g transform="rotate(60)">
            <Pen x={40} y={0} s={0.22} />
          </g>
        </Person>
      </Stage>
      <Hud text="MISSION: TOWER FILE" at={0.3} y={1020} />
      <Hud text="GEAR: 1 PEN" at={3.6} y={1120} color="#f5c451" />
      <Sfx name="whoosh" at={0} volume={0.4} />
      <Sfx name="beep" at={3.6} />
    </AbsoluteFill>
  );
};

/* S7 — the vault: file in hand, exit blocked */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const lift = tween(f, [0.2, 0.8], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        {/* open safe */}
        <rect x={80} y={900} width={300} height={360} rx={16} fill="#2d3340" stroke="#000" strokeWidth={8} />
        <rect x={110} y={930} width={240} height={300} fill="#0b0d12" />
        <circle cx={330} cy={1080} r={30} fill="#9aa3b2" stroke="#000" strokeWidth={5} />
        <Person x={360} y={1780} s={1.05} armF={-95 + lift * -20}>
          <g transform="rotate(100)">
            <Folder x={0} y={-30} s={0.6} />
          </g>
        </Person>
        {/* the last guard at the door */}
        <rect x={760} y={980} width={260} height={540} fill="#0b0d12" stroke={RED} strokeWidth={6} />
        <text x={890} y={960} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill={RED}>EXIT</text>
        <Guard x={890} y={1780} s={1.05} flip />
      </Stage>
      <Hud text="EXIT BLOCKED" at={1.8} y={300} color={RED} />
      <Sfx name="alarm" at={1.8} volume={0.35} />
    </AbsoluteFill>
  );
};

/* S8 — the stand-off: click five */
const S8: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const push = tween(f, [0, end], [1, 1.35]);
  const press = f > (end - 0.6) * FPS && f < (end - 0.45) * FPS ? 1 : 0;
  return (
    <AbsoluteFill>
      <Stage>
        <g transform={`translate(540 960) scale(${push}) translate(-540 -960)`}>
          <rect width="1080" height="1920" fill="#06070b" />
          <ellipse cx={540} cy={960} rx={560} ry={300} fill={RED} opacity={0.08} />
          <Pen x={540} y={960} s={1.3} rot={-20} press={press} glow={press ? GOLD : undefined} />
        </g>
      </Stage>
      <Stamp look="spy" text="CLICK 5" at={end - 0.6} y={300} size={200} color="#f5c451" />
      <Sfx name="heartbeat" at={0} />
      <Sfx name="heartbeat" at={0.9} />
      <Sfx name="click" at={end - 0.6} />
    </AbsoluteFill>
  );
};

/* S9 — it writes */
const S9: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const ink = tween(f, [0.6, 2.4], [0, 1]);
  const tipX = 200 + ink * 697;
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
        <text x={540} y={1110} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#14213d" opacity={tween(f, [2.4, 2.7], [0, 1])}>
          BETTER LUCK NEXT TIME — V
        </text>
      </Stage>
      <Stamp look="spy" text="IT WRITES." at={0.3} y={260} size={150} color="#f5c451" />
      <Sfx name="record-scratch" at={0.2} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S10 — he looks up: gone */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const vanish = tween(f, [0.3, 0.5], [1, 0]);
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <rect x={760} y={980} width={260} height={540} fill="#0b0d12" stroke={NEON} strokeWidth={6} />
        <Guard x={620} y={1780} s={1.1} />
        <g opacity={vanish}>
          <Person x={300} y={1780} s={1.05} />
        </g>
      </Stage>
      <Stamp look="spy" text="GONE." at={0.6} y={300} size={220} />
      <Sfx name="whoosh" at={0.3} />
      <Sfx name="sting" at={0.6} volume={0.7} />
    </AbsoluteFill>
  );
};

/* S11 — loop: click six? */
const S11: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <PenCloseUp clicks={[end - 0.15]} spin={tween(f, [0, end], [8, 0])} />
      </Stage>
      <Stamp look="spy" text="CLICK 6 = ???" at={0.3} y={300} size={150} color="#38f2ff" />
      <Hud text="COMMENT YOUR GUESS ↓" at={1.2} y={480} color="#f5c451" />
      <Sfx name="click" at={end - 0.15} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.4, voAt: 0.4, C: S1 },
  { id: "s2", min: 7.4, voAt: 0.4, C: S2 },
  { id: "s3", min: 5.0, voAt: 0.6, C: PenS2 },
  { id: "s4", min: 4.4, voAt: 0.3, C: PenS3 },
  { id: "s5", min: 6.2, voAt: 0.4, C: PenS4 },
  { id: "s6", min: 6.4, voAt: 0.4, C: PenS5 },
  { id: "s7", min: 4.8, voAt: 0.4, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.4, C: S8 },
  { id: "s9", min: 5.6, voAt: 0.4, C: S9 },
  { id: "s10", min: 4.2, voAt: 0.6, C: S10 },
  { id: "s11", min: 5.8, voAt: 0.5, C: S11 },
];

export const ep3Scenes = scenes;
export const Ep3Pen60: React.FC<{ lang?: string }> = ({ lang }) => <Movie movie="ep3-pen60" lang={lang} look="spy" scenes={scenes} />;
