import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  FPS,
  Hud,
  Movie,
  SceneDef,
  SceneProps,
  Sfx,
  Stage,
  Stamp,
  easeOut,
  sceneLength,
  shake,
  tween,
} from "../lib/engine";
import { Bomb, Bunker, NEON, Person, Pliers, RED } from "../spy/art";

/* --------------------------------------------------------------------------
 * The bomb clock is tied to the video's own timeline: 30s at the start,
 * double speed after the yellow wire (S3), frozen at 00:01 on the final snip,
 * then reset to 00:30 in the loop scene.
 * ------------------------------------------------------------------------ */
const CUT_AT = 1.0; // seconds into S3 when yellow is cut
let timeline: { cut: number; snip: number; reset: number } = { cut: 0, snip: 0, reset: 0 };

const clockAt = (globalFrame: number) => {
  const t = globalFrame / FPS;
  const { cut, snip, reset } = timeline;
  if (t >= reset) return 30; // rewound: back to 00:30 so the loop restarts cleanly
  if (t >= snip) return 1;
  if (t < cut) return 30 - t;
  const atCut = 30 - cut;
  const rate = (atCut - 1) / (snip - cut);
  return atCut - (t - cut) * rate;
};

const fmt = (sec: number) => `00:${String(Math.max(0, Math.ceil(sec))).padStart(2, "0")}`;

/** Bomb that reads the shared clock (needs the scene's global start frame) */
const LiveBomb: React.FC<{ start: number } & Omit<React.ComponentProps<typeof Bomb>, "time">> = ({
  start,
  ...rest
}) => {
  const f = useCurrentFrame();
  return <Bomb {...rest} time={fmt(clockAt(start + f))} />;
};

/** Small always-on timer in the corner: the video *is* the countdown */
const CornerClock: React.FC = () => {
  const f = useCurrentFrame();
  const sec = clockAt(f);
  const urgent = sec < 10;
  return (
    <div
      style={{
        position: "absolute",
        top: 110,
        right: 80,
        fontFamily: "Share Tech Mono",
        fontSize: 64,
        color: urgent ? RED : "#ffffff",
        background: "rgba(0,0,0,0.65)",
        border: `3px solid ${urgent ? RED : "#ffffff55"}`,
        padding: "6px 22px",
        borderRadius: 10,
        boxShadow: urgent ? `0 0 26px ${RED}` : "none",
      }}
    >
      {fmt(sec)}
    </div>
  );
};

let starts: Record<string, number> = {};

/* S1 — hook */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 3.6], [1.15, 1.35]);
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <LiveBomb start={starts.s1} x={540} y={980} s={z} />
      </Stage>
      <Hud text="DEVICE ARMED" at={0.2} y={300} color={RED} />
      <Sfx name="alarm" at={0} volume={0.5} />
      <Sfx name="bass-hit" at={0.15} />
    </AbsoluteFill>
  );
};

/* S2 — three wires */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const vx = tween(f, [0, 1.2], [-300, 170], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <LiveBomb start={starts.s2} x={640} y={1080} s={0.95} />
        <Person x={vx} y={2050} s={1.6} armF={-70} shades />
        {["?", "?", "?"].map((q, i) => (
          <text
            key={i}
            x={900}
            y={1170 + i * 66}
            fontFamily="Bebas Neue"
            fontSize={70}
            fill="#fff"
            opacity={tween(f, [1.6 + i * 0.4, 1.8 + i * 0.4], [0, 1])}
          >
            {q}
          </text>
        ))}
      </Stage>
      <Hud text="3 WIRES // 1 SAFE" at={1.4} y={300} />
      <Sfx name="tick" at={1.6} />
      <Sfx name="tick" at={2.0} />
      <Sfx name="tick" at={2.4} />
    </AbsoluteFill>
  );
};

/* S3 — yellow was a trap */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const cut = f >= CUT_AT * FPS;
  const px = tween(f, [0, CUT_AT], [1300, 560], easeOut);
  const sh = shake(f, CUT_AT, 26, 0.7);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Bunker />
        <LiveBomb start={starts.s3} x={540} y={900} s={1.5} cut={{ yellow: cut }} />
        <Pliers x={px} y={1400} s={1.6} rot={-30} open={cut ? 0 : 0.6} />
      </Stage>
      <Stamp look="spy" text="TRAP! ×2 SPEED" at={CUT_AT + 0.15} y={260} size={140} />
      <Sfx name="snip" at={CUT_AT} />
      <Sfx name="glitch" at={CUT_AT + 0.05} />
      <Sfx name="alarm" at={CUT_AT + 0.2} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S4 — x-ray: red and blue both live, manual torn */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const scanX = tween(f, [0.2, 1.6], [-100, 1180]);
  const paper = tween(f, [2.6, 3.2], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#020a12" />
        {Array.from({ length: 30 }, (_, i) => (
          <line key={i} x1={i * 40} y1={0} x2={i * 40} y2={1920} stroke={NEON} opacity={0.06} />
        ))}
        <LiveBomb start={starts.s4} x={540} y={760} s={1.4} xray cut={{ yellow: true }} />
        <rect x={scanX} y={300} width={10} height={1000} fill={NEON} opacity={f < 1.7 * FPS ? 0.9 : 0} />
        <text x={150} y={1240} fontFamily="Share Tech Mono" fontSize={52} fill="#ff6b6b" opacity={tween(f, [1.0, 1.2], [0, 1])}>RED: LIVE</text>
        <text x={620} y={1240} fontFamily="Share Tech Mono" fontSize={52} fill="#6bb0ff" opacity={tween(f, [1.3, 1.5], [0, 1])}>BLUE: LIVE</text>
        {/* torn manual page */}
        <g transform={`translate(540 ${1950 - paper * 230}) rotate(${-6 + paper * 4})`} opacity={paper}>
          <path d="M-300 -200 L300 -200 L300 40 L240 70 L170 30 L100 80 L30 30 L-40 75 L-110 25 L-180 70 L-240 30 L-300 60 Z" fill="#efe6cf" stroke="#000" strokeWidth={5} />
          <text x={0} y={-120} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill="#222">DISARM MANUAL</text>
          <text x={0} y={-40} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill="#222">ALWAYS CUT THE ...</text>
        </g>
      </Stage>
      <Sfx name="scan" at={0.2} volume={0.6} />
      <Sfx name="beep" at={1.0} />
      <Sfx name="beep" at={1.3} />
      <Sfx name="whoosh" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S5 — red vs blue, pliers hover... snip */
const S5: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const px = 540 + Math.sin(f / 7) * 260 * tween(f, [0, end - 0.4], [1, 0.2]);
  const flash = tween(f, [end - 0.25, end - 0.05], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect x={0} y={0} width={540} height={1920} fill="#5c0d14" />
        <rect x={540} y={0} width={540} height={1920} fill="#0d2a5c" />
        <path d="M-50 1000 Q270 1080 540 1000" stroke="#ff3b3b" strokeWidth={60} fill="none" strokeLinecap="round" />
        <path d="M540 1000 Q810 1080 1130 1000" stroke="#3b8bff" strokeWidth={60} fill="none" strokeLinecap="round" />
        <text x={270} y={700} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#ff6b6b">RED</text>
        <text x={810} y={700} textAnchor="middle" fontFamily="Bebas Neue" fontSize={200} fill="#6bb0ff">BLUE</text>
        <Pliers x={px} y={1330} s={2} open={0.7} />
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Stage>
      <Sfx name="heartbeat" at={0} />
      <Sfx name="heartbeat" at={0.8} />
      <Sfx name="heartbeat" at={1.6} />
      <Sfx name="snip" at={end - 0.25} />
    </AbsoluteFill>
  );
};

/* S6 — frozen at 00:01, the poll */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const flash = tween(f, [0, 0.5], [1, 0]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#07080c" />
        <text x={540} y={760} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={260} fill={RED} style={{ filter: `drop-shadow(0 0 30px ${RED})` }}>
          00:01
        </text>
        {[
          { x: 290, c: "#ff3b3b", t: "RED" },
          { x: 790, c: "#3b8bff", t: "BLUE" },
        ].map((b, i) => (
          <g key={b.t} transform={`translate(${b.x} 1000) scale(${tween(f, [0.6 + i * 0.25, 1.0 + i * 0.25], [0, 1], easeOut)})`}>
            <circle r={170} fill={b.c} stroke="#fff" strokeWidth={10} />
            <text y={30} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#fff">{b.t}</text>
          </g>
        ))}
        <rect width="1080" height="1920" fill="#fff" opacity={flash} />
      </Stage>
      <Hud text="WHICH WIRE WOULD YOU CUT?" at={0.4} y={300} color="#f5c451" />
      <Sfx name="sting" at={0.05} volume={0.8} />
    </AbsoluteFill>
  );
};

/* S7 — rewind: the clock resets to 00:30 (loops to the hook) */
const S7: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const glitch = f % 6 < 2 && f < 0.6 * FPS;
  return (
    <AbsoluteFill style={{ translate: glitch ? "14px 0px" : "0px 0px" }}>
      <Stage>
        <Bunker />
        <LiveBomb start={starts.s7} x={540} y={980} s={tween(f, [0, end], [1.0, 1.15])} />
      </Stage>
      <Stamp look="spy" text="COMMENT NOW" at={0.5} y={250} color="#f5c451" />
      <Hud text="WRONG ANSWER = RESTART" at={1.4} y={430} color={RED} />
      <Sfx name="glitch" at={0} />
      <Sfx name="alarm" at={end - 0.9} volume={0.4} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.6, voAt: 0.4, C: S1 },
  { id: "s2", min: 5.4, voAt: 0.4, C: S2 },
  { id: "s3", min: 5.0, voAt: 1.4, C: S3 },
  { id: "s4", min: 6.0, voAt: 0.3, C: S4 },
  { id: "s5", min: 3.4, voAt: 0.3, C: S5 },
  { id: "s6", min: 4.6, voAt: 0.8, C: S6 },
  { id: "s7", min: 4.6, voAt: 0.6, C: S7 },
];

// compute global start frames + clock key moments once
{
  let acc = 0;
  for (const s of scenes) {
    starts[s.id] = acc;
    acc += sceneLength("spy-disarm", s);
  }
  timeline = {
    cut: starts.s3 / FPS + CUT_AT,
    snip: (starts.s6 - 0.25 * FPS) / FPS,
    reset: starts.s7 / FPS,
  };
}

export const spyDisarmScenes = scenes;
export const SpyDisarm: React.FC = () => (
  <Movie movie="spy-disarm" look="spy" scenes={scenes} overlay={<CornerClock />} />
);
