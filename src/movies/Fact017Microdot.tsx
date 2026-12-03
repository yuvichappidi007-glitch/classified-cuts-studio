/* Spy Facts #17 — the CIA microdot camera (Cold War).
 * Source: cia.gov/legacy/museum/artifact/microdot-camera/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 017", year: "COLD WAR", title: "THE MICRODOT" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Paper: React.FC<{ tint?: string }> = ({ tint = "#f4ecd6" }) => (
  <g>
    <rect width={760} height={600} fill={tint} />
    {Array.from({ length: 11 }, (_, i) => (
      <line key={i} x1={40} y1={70 + i * 48} x2={720} y2={70 + i * 48} stroke="#9fb4d8" strokeWidth={2} opacity={0.6} />
    ))}
  </g>
);

/** Handwritten-looking letter lines; the dot sits at the end of line `dotLine`. */
const Letter: React.FC<{ dot?: boolean; dotGlow?: boolean }> = ({ dot = true, dotGlow = false }) => {
  const f = useCurrentFrame();
  const lines = [560, 600, 520, 610, 430, 580, 300];
  return (
    <g>
      <text x={60} y={60} fontFamily="Share Tech Mono" fontSize={26} fill="#3a3a3a">
        Dear Anna,
      </text>
      {lines.map((w, i) => (
        <path
          key={i}
          d={`M60 ${110 + i * 48} q ${w / 8} -14 ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0`}
          stroke="#2a2a3a"
          strokeWidth={4}
          fill="none"
        />
      ))}
      {dot && (
        <g>
          {dotGlow && <circle cx={372} cy={398} r={22 + Math.sin(f / 4) * 4} fill={STAMP} opacity={0.25} />}
          <circle cx={372} cy={398} r={6} fill="#111" />
        </g>
      )}
    </g>
  );
};

const Crosshair: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 90 }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={STAMP} strokeWidth={6} fill="none">
      <circle r={r} />
      <path d={`M${-r - 30} 0 H${-r * 0.5} M${r * 0.5} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.5} M0 ${r * 0.5} V${r + 30}`} />
    </g>
  );
};

/** The round microdot camera with a protruding lens. Center (x,y). */
const MicroCam: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={120} ry={24} fill="#000" opacity={0.25} />
    <rect x={-110} y={-60} width={220} height={100} rx={20} fill="#6f7680" {...O} />
    <ellipse cx={0} cy={-60} rx={110} ry={30} fill="#a7afb8" {...O} />
    <ellipse cx={0} cy={-60} rx={70} ry={18} fill="#8a929b" stroke="#0b0b0b" strokeWidth={3} />
    <rect x={-30} y={-130} width={60} height={70} fill="#4a5058" {...O} />
    <ellipse cx={0} cy={-130} rx={30} ry={10} fill="#1b2a38" {...O} />
    <ellipse cx={-6} cy={-132} rx={9} ry={3} fill="#7fd3ff" />
    {[-80, -40, 40, 80].map((k) => (
      <line key={k} x1={k} y1={-30} x2={k} y2={30} stroke="#555c64" strokeWidth={3} />
    ))}
  </g>
);

const Ruler: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={0} y={0} width={420} height={44} fill="#f1e8b8" stroke="#0b0b0b" strokeWidth={3} />
    {Array.from({ length: 22 }, (_, i) => (
      <line key={i} x1={10 + i * 19} y1={0} x2={10 + i * 19} y2={i % 2 ? 14 : 24} stroke="#0b0b0b" strokeWidth={2} />
    ))}
    <text x={210} y={38} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={22} fill="#0b0b0b">
      {label}
    </text>
  </g>
);

const Flash: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const t = f / FPS - at;
  if (t < 0 || t > 0.3) return null;
  return <rect width={760} height={600} fill="#fff" opacity={1 - t / 0.3} />;
};

/** A typed document page. */
const Doc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-200} width={300} height={400} fill="#fbf8ee" {...O} />
    <text x={0} y={-150} textAnchor="middle" fontFamily="Bebas Neue" fontSize={40} fill={STAMP}>
      TOP SECRET
    </text>
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={-120} y={-120 + i * 26} width={i % 3 === 2 ? 160 : 240} height={10} fill="#3a3a3a" opacity={0.8} />
    ))}
  </g>
);

const Ring: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={20} rx={70} ry={50} fill="none" stroke="#d8b23a" strokeWidth={18} />
    <rect x={-30} y={-50} width={60} height={44} rx={10} fill="#d8b23a" {...O} />
    <circle cx={0} cy={-28} r={5} fill="#111" />
  </g>
);

const Coin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={62} fill="#cfd4da" {...O} />
    <circle r={46} fill="none" stroke="#8a9098" strokeWidth={4} />
    <circle r={5} fill="#111" />
  </g>
);

const Envelope: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-55} width={180} height={110} fill="#efe1bd" {...O} />
    <path d="M-90 -55 L0 10 L90 -55" fill="none" {...O} />
    <rect x={50} y={-45} width={30} height={34} fill="#c8102e" stroke="#0b0b0b" strokeWidth={3} />
    <circle cx={-40} cy={25} r={5} fill="#111" />
  </g>
);

/** Magnifier / viewer. */
const Viewer: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={60} y1={60} x2={150} y2={150} stroke="#3a2a1a" strokeWidth={24} strokeLinecap="round" />
    <circle r={85} fill="#bfe8ff" fillOpacity={0.35} stroke="#2a2a2a" strokeWidth={12} />
  </g>
);

/* ------------------------------------------------------------------ scenes */
// Frame 1: a letter with one dot under a red reticle.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 5.5], [1, 1.25], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #17" at={-1}>
          <Paper />
          <g transform={`translate(372 398) scale(${z}) translate(-372 -398)`}>
            <Letter dotGlow />
          </g>
          <Crosshair x={372} y={398} r={70} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.5} />
        <Redacted text="SIZE: ONE PERIOD" x={130} y={1570} at={1.8} />
        <Redacted text="HOLDS: A WHOLE PAGE" x={130} y={1650} at={3.6} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.15} volume={0.4} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="tick" at={1.8} />
      <Sfx name="tick" at={3.6} />
    </>
  );
};

// Cold War: passing documents was very difficult.
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x = tween(f, [0.2, 2.6], [-200, 300]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE PROBLEM" rot={2}>
          <rect width={760} height={600} fill="#2b3240" />
          <rect y={430} width={760} height={170} fill="#3a3f4a" />
          {[120, 300, 480, 660].map((lx) => (
            <g key={lx}>
              <rect x={lx - 6} y={180} width={12} height={250} fill="#1a1d24" />
              <path d={`M${lx} 190 L${lx - 70} 430 L${lx + 70} 430 Z`} fill="#ffe08a" opacity={0.12} />
            </g>
          ))}
          <Doc x={x} y={300} s={0.55} />
          <text x={560} y={130} textAnchor="middle" fontFamily="Bebas Neue" fontSize={70} fill="#ffd23f" opacity={pop(f, 1.4, 0.3)}>
            CHECKPOINT
          </text>
        </Polaroid>
        <RubberStamp text="VERY DIFFICULT" x={520} y={1640} rot={-5} at={2.0} size={58} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="pop" at={1.4} />
      <Sfx name="bass-hit" at={2.0} />
    </>
  );
};

// The camera itself, with a ruler.
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const r = tween(f, [0, 3.5], [-6, 4]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CAMERA" rot={-1}>
          <rect width={760} height={600} fill="#1d2433" />
          <MicroCam x={380} y={300} s={1.4} rot={r} />
          {f / FPS > 1.4 && <Ruler x={170} y={500} label="1.6 CM x 2.8 CM" />}
        </Polaroid>
        <Redacted text="DIAMETER: 2.8 CM" x={130} y={1570} at={1.4} />
      </FileScene>
      <Sfx name="slide-up" at={0.1} volume={0.5} />
      <Sfx name="tick" at={1.4} />
    </>
  );
};

// Photograph a whole page and shrink it.
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sh = tween(f, [1.0, 2.8], [1, 0.02], (k) => k * k);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="SHRINK IT" rot={1}>
          <rect width={760} height={600} fill="#0f1a22" />
          <g opacity={t < 3 ? 1 : 0}>
            <Doc x={380} y={300} s={sh} />
          </g>
          {t >= 2.8 && <circle cx={380} cy={300} r={6} fill="#ffd23f" />}
          {t >= 2.8 && <circle cx={380} cy={300} r={24 + (t - 2.8) * 30} fill="none" stroke="#ffd23f" strokeWidth={3} opacity={Math.max(0, 1 - (t - 2.8))} />}
          <Flash at={0.7} />
        </Polaroid>
        <RubberStamp text="1 PAGE → 1 DOT" x={560} y={1620} rot={6} at={2.9} size={64} />
      </FileScene>
      <Sfx name="click" at={0.7} />
      <Sfx name="whoosh" at={1.0} volume={0.5} />
      <Sfx name="ding" at={2.9} volume={0.6} />
    </>
  );
};

// Second hook (~0:19)
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE REAL TRICK" rot={-2}>
          <rect width={760} height={600} fill="#141a24" />
          <g opacity={1 - pop(f, 0.6, 0.4) * 0.6}>
            <MicroCam x={380} y={320} s={1.1} />
          </g>
          {[0, 1, 2].map((i) => (
            <text key={i} x={540 + i * 60} y={200 - i * 30} fontFamily="Bebas Neue" fontSize={100} fill="#ffd23f" opacity={pop(f, 0.2 + i * 0.25, 0.3)}>
              ?
            </text>
          ))}
        </Polaroid>
        <RubberStamp text="WHERE?" x={540} y={1610} rot={-6} at={1.2} size={96} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="pop" at={0.2} />
      <Sfx name="pop" at={0.45} />
      <Sfx name="bass-hit" at={1.2} />
    </>
  );
};

// Payoff: hidden as a period inside a letter.
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [1.2, 3.6], [1, 2.4], (t) => t * t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="HIDDEN IN PLAIN SIGHT" rot={1}>
          <Paper />
          <g transform={`translate(372 398) scale(${z}) translate(-372 -398)`}>
            <Letter dotGlow={f / FPS > 1.2} />
          </g>
        </Polaroid>
        <RubberStamp text="A PERIOD" x={560} y={1610} rot={6} at={0.4} size={84} />
      </FileScene>
      <Sfx name="bass-hit" at={0.4} />
      <Sfx name="scan" at={1.2} volume={0.4} />
    </>
  );
};

// Other hiding places + the viewer.
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const vx = tween(f, [3.6, 5.2], [820, 380]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="OTHER HIDING PLACES" rot={-1}>
          <rect width={760} height={600} fill="#2a1a12" />
          <g opacity={pop(f, 0.3, 0.3)}>
            <Ring x={150} y={300} />
          </g>
          <g opacity={pop(f, 1.2, 0.3)}>
            <Coin x={380} y={300} />
          </g>
          <g opacity={pop(f, 2.1, 0.3)}>
            <Envelope x={610} y={300} />
          </g>
          <Viewer x={vx} y={300} s={0.9} />
        </Polaroid>
        <Redacted text="RING / COIN / MAIL" x={130} y={1570} at={0.6} size={42} />
        <Redacted text="READ WITH: A SPECIAL VIEWER" x={130} y={1650} at={3.8} size={38} />
      </FileScene>
      <Sfx name="pop" at={0.3} />
      <Sfx name="pop" at={1.2} />
      <Sfx name="pop" at={2.1} />
      <Sfx name="slide-up" at={3.6} volume={0.5} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 017: CLOSED" rot={2}>
          <Paper />
          <Letter dotGlow />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 3.5, voAt: 0.1, C: S1 },
  { id: "s2", min: 3.0, voAt: 0.15, C: S2 },
  { id: "s3", min: 3.0, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.6, voAt: 0.1, C: S4 },
  { id: "s5", min: 2.6, voAt: 0.1, C: S5 },
  { id: "s6", min: 3.8, voAt: 0.15, C: S6 },
  { id: "s7", min: 5.4, voAt: 0.15, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.2, C: S8 },
];

export const fact017MicrodotScenes = scenes;
export const Fact017Microdot: React.FC = () => <Movie movie="fact-017-microdot" look="spy" scenes={scenes} musicVolume={0.16} />;
