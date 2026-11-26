/* Agent Vega Files — Episode 2: "60 Seconds to Disarm" (60+ s cut).
 * The bomb clock IS the video: it starts at 01:00, doubles speed after the
 * yellow-wire trap, freezes at 00:01 on the final snip and rewinds for the loop.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Hud, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, sceneLength, shake, tween } from "../lib/engine";
import { Bomb, Bunker, Earpiece, NEON, Opera, Person, Pliers, RED } from "../spy/art";

const MOVIE = "ep2-disarm60";
const START = 60;
const CUT_AT = 1.3; // seconds into S5 when yellow is cut

const starts: Record<string, number> = {};
let clock = { cut: 0, snip: 0, reset: 0 };

const clockAt = (gf: number) => {
  const t = gf / FPS;
  if (t >= clock.reset) return START;
  if (t >= clock.snip) return 1;
  if (t < clock.cut) return START - t;
  const atCut = START - clock.cut;
  return atCut - (t - clock.cut) * ((atCut - 1) / (clock.snip - clock.cut));
};
const fmt = (sec: number) => {
  const s = Math.max(0, Math.ceil(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

const LiveBomb: React.FC<{ id: string } & Omit<React.ComponentProps<typeof Bomb>, "time">> = ({ id, ...rest }) => {
  const f = useCurrentFrame();
  return <Bomb {...rest} time={fmt(clockAt(starts[id] + f))} />;
};

const CornerClock: React.FC = () => {
  const f = useCurrentFrame();
  const sec = clockAt(f);
  const urgent = sec < 15;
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

/* S1 — hook */
const S1: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <LiveBomb id="s1" x={540} y={960} s={tween(f, [0, d / FPS], [1.2, 1.4])} />
      </Stage>
      <Stamp look="spy" text="RED OR BLUE?" at={0.4} y={300} />
      <Sfx name="alarm" at={0} volume={0.45} />
      <Sfx name="bass-hit" at={0.15} />
    </AbsoluteFill>
  );
};

/* S2 — the opera, curtain in one minute */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const walk = f < 2.2 * FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <Opera />
        <Person x={tween(f, [0, 2.2], [-200, 420], easeOut)} y={1700} s={1.05} walk={walk ? f / 3.2 : 0} armF={walk ? 0 : -40} />
        <g opacity={tween(f, [2.6, 3.0], [0, 1])}>
          <LiveBomb id="s2" x={760} y={1660} s={0.38} />
        </g>
      </Stage>
      <Hud text="CITY OPERA // UNDER STAGE" at={0.3} y={470} />
      <Hud text="CURTAIN IN 01:00" at={2.4} y={580} color={RED} />
      <Sfx name="door-bell" at={0} volume={0.3} />
      <Sfx name="beep" at={2.6} />
    </AbsoluteFill>
  );
};

/* S3 — three wires */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const labels = [
    { t: "RED", c: "#ff6b6b", at: 1.0 },
    { t: "BLUE", c: "#6bb0ff", at: 1.6 },
    { t: "YELLOW", c: "#ffd43b", at: 2.2 },
  ];
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <LiveBomb id="s3" x={540} y={820} s={1.45} />
        {labels.map((l, i) => (
          <text key={l.t} x={540} y={1600 + i * 72} textAnchor="middle" fontFamily="Bebas Neue" fontSize={76} fill={l.c} opacity={tween(f, [l.at, l.at + 0.2], [0, 1])}>
            {l.t}
          </text>
        ))}
      </Stage>
      {labels.map((l) => (
        <Sfx key={l.t} name="tick" at={l.at} />
      ))}
    </AbsoluteFill>
  );
};

/* S4 — the voice in the earpiece */
const S4: React.FC<SceneProps> = () => {
  return (
    <AbsoluteFill>
      <Stage>
        <Bunker />
        <Person x={420} y={2650} s={2.6} armF={-150} shades />
        <Earpiece x={540} y={560} label="TECH: CUT YELLOW. NOW." />
      </Stage>
      <Sfx name="glitch" at={0.2} volume={0.4} />
    </AbsoluteFill>
  );
};

/* S5 — yellow was a trap */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const cut = f >= CUT_AT * FPS;
  const sh = shake(f, CUT_AT, 26, 0.7);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Bunker />
        <LiveBomb id="s5" x={540} y={900} s={1.5} cut={{ yellow: cut }} />
        <Pliers x={tween(f, [0, CUT_AT], [1300, 560], easeOut)} y={1400} s={1.6} rot={-30} open={cut ? 0 : 0.6} />
      </Stage>
      <Stamp look="spy" text="TRAP! ×2 SPEED" at={CUT_AT + 0.15} y={260} size={140} />
      <Sfx name="snip" at={CUT_AT} />
      <Sfx name="glitch" at={CUT_AT + 0.05} />
      <Sfx name="alarm" at={CUT_AT + 0.2} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S6 — signal spoofed: someone wanted her to fail */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const jitter = f % 5 < 2 ? 10 : 0;
  return (
    <AbsoluteFill style={{ translate: `${jitter}px 0px` }}>
      <Stage>
        <Bunker />
        <Person x={420} y={2650} s={2.6} armF={-150} shades={false} />
        <Earpiece x={540} y={560} color={RED} label="SOURCE: UNKNOWN" level={tween(f, [0, 2], [1, 0.3])} />
      </Stage>
      <Stamp look="spy" text="SIGNAL SPOOFED" at={1.2} y={250} size={130} />
      <Sfx name="glitch" at={0} />
      <Sfx name="sting" at={1.2} volume={0.7} />
    </AbsoluteFill>
  );
};

/* S7 — x-ray: both live */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const scanX = tween(f, [0.2, 1.6], [-100, 1180]);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#020a12" />
        {Array.from({ length: 30 }, (_, i) => (
          <line key={i} x1={i * 40} y1={0} x2={i * 40} y2={1920} stroke={NEON} opacity={0.06} />
        ))}
        <LiveBomb id="s7" x={540} y={760} s={1.4} xray cut={{ yellow: true }} />
        <rect x={scanX} y={300} width={10} height={1000} fill={NEON} opacity={f < 1.7 * FPS ? 0.9 : 0} />
        <text x={150} y={1240} fontFamily="Share Tech Mono" fontSize={52} fill="#ff6b6b" opacity={tween(f, [1.3, 1.5], [0, 1])}>RED: LIVE</text>
        <text x={620} y={1240} fontFamily="Share Tech Mono" fontSize={52} fill="#6bb0ff" opacity={tween(f, [2.0, 2.2], [0, 1])}>BLUE: LIVE</text>
      </Stage>
      <Sfx name="scan" at={0.2} volume={0.6} />
      <Sfx name="beep" at={1.3} />
      <Sfx name="beep" at={2.0} />
    </AbsoluteFill>
  );
};

/* S8 — the torn manual */
const S8: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const p = tween(f, [0.1, 0.7], [0, 1], easeOut);
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#0b0d12" />
        <g transform={`translate(540 ${1100 - p * 200}) rotate(${-8 + p * 5}) scale(1.6)`} opacity={p}>
          <path d="M-300 -260 L300 -260 L300 40 L240 70 L170 30 L100 80 L30 30 L-40 75 L-110 25 L-180 70 L-240 30 L-300 60 Z" fill="#efe6cf" stroke="#000" strokeWidth={5} />
          <text x={0} y={-170} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#222">DISARM MANUAL — p.7</text>
          <text x={0} y={-80} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={52} fill="#000">ALWAYS CUT THE ...</text>
        </g>
      </Stage>
      <Sfx name="whoosh" at={0.1} volume={0.5} />
      <Sfx name="record-scratch" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S9 — red vs blue, pliers hover... snip */
const S9: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const px = 540 + Math.sin(f / 7) * 260 * tween(f, [0, end - 0.4], [1, 0.2]);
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
        <rect width="1080" height="1920" fill="#fff" opacity={tween(f, [end - 0.25, end - 0.05], [0, 1])} />
      </Stage>
      <Sfx name="heartbeat" at={0} />
      <Sfx name="heartbeat" at={0.8} />
      <Sfx name="heartbeat" at={1.6} />
      <Sfx name="snip" at={end - 0.25} />
    </AbsoluteFill>
  );
};

/* S10 — frozen at 00:01: the poll */
const S10: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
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
          <g key={b.t} transform={`translate(${b.x} 1000) scale(${tween(f, [0.5 + i * 0.25, 0.9 + i * 0.25], [0, 1], easeOut)})`}>
            <circle r={170} fill={b.c} stroke="#fff" strokeWidth={10} />
            <text y={30} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#fff">{b.t}</text>
          </g>
        ))}
        <rect width="1080" height="1920" fill="#fff" opacity={tween(f, [0, 0.5], [1, 0])} />
      </Stage>
      <Hud text="WHICH WIRE WOULD YOU CUT?" at={0.4} y={300} color="#f5c451" />
      <Sfx name="sting" at={0.05} volume={0.8} />
    </AbsoluteFill>
  );
};

/* S11 — rewind to 01:00 (loops into the hook) */
const S11: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const glitch = f % 6 < 2 && f < 0.6 * FPS;
  return (
    <AbsoluteFill style={{ translate: glitch ? "14px 0px" : "0px 0px" }}>
      <Stage>
        <Bunker />
        <LiveBomb id="s11" x={540} y={960} s={tween(f, [0, end], [1.0, 1.2])} />
      </Stage>
      <Stamp look="spy" text="COMMENT NOW" at={0.5} y={250} color="#f5c451" />
      <Hud text="PART 2: WHO WAS RIGHT" at={1.4} y={430} color={RED} />
      <Sfx name="glitch" at={0} />
      <Sfx name="alarm" at={end - 0.9} volume={0.4} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.6, voAt: 0.4, C: S1 },
  { id: "s2", min: 6.0, voAt: 0.5, C: S2 },
  { id: "s3", min: 6.4, voAt: 0.4, C: S3 },
  { id: "s4", min: 4.6, voAt: 0.5, C: S4 },
  { id: "s5", min: 5.6, voAt: 1.5, C: S5 },
  { id: "s6", min: 5.4, voAt: 0.4, C: S6 },
  { id: "s7", min: 6.0, voAt: 0.3, C: S7 },
  { id: "s8", min: 5.8, voAt: 0.6, C: S8 },
  { id: "s9", min: 3.9, voAt: 0.3, C: S9 },
  { id: "s10", min: 4.6, voAt: 0.8, C: S10 },
  { id: "s11", min: 6.2, voAt: 0.6, C: S11 },
];

/** Recompute scene starts + clock key moments for a language version (voice lengths differ). */
const computeTimeline = (lang?: string) => {
  let acc = 0;
  for (const s of scenes) {
    starts[s.id] = acc;
    acc += sceneLength(MOVIE, s, lang);
  }
  clock = {
    cut: starts.s5 / FPS + CUT_AT,
    snip: (starts.s10 - 0.25 * FPS) / FPS,
    reset: starts.s11 / FPS,
  };
};
computeTimeline();

export const ep2Scenes = scenes;
export const Ep2Disarm60: React.FC<{ lang?: string }> = ({ lang }) => {
  computeTimeline(lang);
  return <Movie movie={MOVIE} lang={lang} look="spy" scenes={scenes} overlay={<CornerClock />} />;
};
