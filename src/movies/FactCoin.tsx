/* Spy Facts #8 — the CIA's hollow "silver dollar" concealment coin.
 * Source: cia.gov/legacy/museum/artifact/silver-dollar-hollow-container/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 008", year: "CIA MUSEUM", title: "THE HOLLOW COIN" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Velvet: React.FC<{ color?: string }> = ({ color = "#3a1420" }) => (
  <g>
    <rect width={760} height={600} fill={color} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M${i * 70} 0 Q${i * 70 + 30} 300 ${i * 70} 600`} stroke="#000" strokeOpacity={0.12} strokeWidth={18} fill="none" />
    ))}
  </g>
);

/** Face-on generic silver dollar, centered at (x,y), radius r. */
const CoinFace: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 150, spin = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${spin} 1)`}>
    <circle r={r} fill="#c9ccd2" {...O} />
    <circle r={r * 0.86} fill="#dfe2e7" stroke="#8d939c" strokeWidth={4} />
    {/* rim dots */}
    {Array.from({ length: 36 }, (_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * r * 0.93} cy={Math.sin(a) * r * 0.93} r={r * 0.018} fill="#8d939c" />;
    })}
    {/* stylised profile (generic) */}
    <path
      d={`M${-r * 0.1} ${-r * 0.55} Q${r * 0.25} ${-r * 0.58} ${r * 0.3} ${-r * 0.2} L${r * 0.4} ${-r * 0.05} L${r * 0.3} ${r * 0.02} Q${r * 0.32} ${r * 0.25} ${r * 0.12} ${r * 0.3} L${r * 0.1} ${r * 0.5} L${-r * 0.35} ${r * 0.5} Q${-r * 0.45} ${0} ${-r * 0.1} ${-r * 0.55} Z`}
      fill="#b9bdc4"
      stroke="#8d939c"
      strokeWidth={4}
    />
    <text y={-r * 0.64} textAnchor="middle" fontFamily="Bebas Neue" fontSize={r * 0.22} fill="#7c828b" letterSpacing={4}>
      LIBERTY
    </text>
    <text y={r * 0.74} textAnchor="middle" fontFamily="Bebas Neue" fontSize={r * 0.2} fill="#7c828b" letterSpacing={3}>
      ONE DOLLAR
    </text>
    <ellipse cx={-r * 0.45} cy={-r * 0.45} rx={r * 0.25} ry={r * 0.1} fill="#fff" opacity={0.35} transform={`rotate(-40 ${-r * 0.45} ${-r * 0.45})`} />
  </g>
);

/** Side view of the coin: two halves that can separate. open 0..1 */
const CoinSide: React.FC<{ x: number; y: number; w?: number; open?: number }> = ({ x, y, w = 480, open = 0 }) => {
  const gap = open * 120;
  const h = 34;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* lid */}
      <g transform={`translate(0 ${-gap}) rotate(${-open * 8})`}>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={8} fill="#c9ccd2" {...O} />
        {Array.from({ length: 30 }, (_, i) => (
          <line key={i} x1={-w / 2 + 10 + i * (w - 20) / 29} y1={-h + 4} x2={-w / 2 + 10 + i * (w - 20) / 29} y2={-4} stroke="#8d939c" strokeWidth={3} />
        ))}
      </g>
      {/* base with cavity */}
      <rect x={-w / 2} y={0} width={w} height={h} rx={8} fill="#c9ccd2" {...O} />
      {open > 0.05 && <rect x={-w / 2 + 26} y={2} width={w - 52} height={h - 14} rx={4} fill="#1b1d22" opacity={Math.min(1, open * 2)} />}
    </g>
  );
};

/** Open coin seen from above: base ring with a dark cavity; children drawn inside */
const CoinOpen: React.FC<{ x: number; y: number; r?: number; children?: React.ReactNode }> = ({ x, y, r = 160, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#c9ccd2" {...O} />
    <circle r={r * 0.8} fill="#1b1d22" stroke="#8d939c" strokeWidth={5} />
    {children}
  </g>
);

const Crosshair: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 170 }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={STAMP} strokeWidth={6} fill="none">
      <circle r={r} />
      <path d={`M${-r - 30} 0 H${-r * 0.55} M${r * 0.55} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.55} M0 ${r * 0.55} V${r + 30}`} />
    </g>
  );
};

const Note: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-50} y={-34} width={100} height={68} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={-38} y1={-18 + i * 13} x2={i === 3 ? 10 : 38} y2={-18 + i * 13} stroke="#555" strokeWidth={4} />
    ))}
    <line x1={0} y1={-34} x2={0} y2={34} stroke="#bbb" strokeWidth={2} />
  </g>
);

const Film: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-26} width={140} height={52} fill="#3a2a1a" stroke="#0b0b0b" strokeWidth={4} />
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i}>
        <rect x={-64 + i * 19} y={-22} width={9} height={7} fill="#e9d9b0" />
        <rect x={-64 + i * 19} y={15} width={9} height={7} fill="#e9d9b0" />
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-58 + i * 40} y={-10} width={34} height={20} fill="#6b5a40" />
    ))}
  </g>
);

/** A pile of generic change */
const Change: React.FC<{ seed?: number }> = ({ seed = 1 }) => (
  <g>
    {Array.from({ length: 16 }, (_, i) => {
      const cx = 60 + ((rand(i * 3 + seed) + 1) / 2) * 640;
      const cy = 380 + ((rand(i * 7 + seed) + 1) / 2) * 190;
      const r = 34 + (i % 3) * 10;
      const col = i % 4 === 0 ? "#b87333" : "#b9bdc4";
      return (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.45} fill={col} {...O} />
          <ellipse cx={cx} cy={cy - 2} rx={r * 0.75} ry={r * 0.32} fill="none" stroke="#0b0b0b" strokeOpacity={0.25} strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

const Hand: React.FC<{ x: number; y: number; s?: number; flip?: boolean; color?: string }> = ({ x, y, s = 1, flip = false, color = "#d9a77a" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-260} y={-40} width={160} height={80} fill="#2b3240" {...O} />
    <path d="M-100 -40 Q-20 -60 40 -30 Q80 -10 70 10 Q40 20 0 14 Q30 40 -20 44 L-100 40 Z" fill={color} {...O} />
    <path d="M-10 -10 Q30 -6 60 0" fill="none" stroke="#0b0b0b" strokeWidth={3} />
  </g>
);

const Dim: React.FC<{ x1: number; x2: number; y: number; text: string; at: number; vertical?: boolean }> = ({ x1, x2, y, text, at, vertical }) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + 0.4], [0, 1]);
  if (p <= 0) return null;
  if (vertical) {
    return (
      <g opacity={p}>
        <line x1={y} y1={x1} x2={y} y2={x1 + (x2 - x1) * p} stroke="#ffd23f" strokeWidth={6} />
        <line x1={y - 18} y1={x1} x2={y + 18} y2={x1} stroke="#ffd23f" strokeWidth={6} />
        <line x1={y - 18} y1={x2} x2={y + 18} y2={x2} stroke="#ffd23f" strokeWidth={6} />
        <text x={y + 34} y={(x1 + x2) / 2 + 16} fontFamily="Share Tech Mono" fontSize={46} fill="#ffd23f">
          {text}
        </text>
      </g>
    );
  }
  return (
    <g opacity={p}>
      <line x1={x1} y1={y} x2={x1 + (x2 - x1) * p} y2={y} stroke="#ffd23f" strokeWidth={6} />
      <line x1={x1} y1={y - 16} x2={x1} y2={y + 16} stroke="#ffd23f" strokeWidth={6} />
      <line x1={x2} y1={y - 16} x2={x2} y2={y + 16} stroke="#ffd23f" strokeWidth={6} />
      <text x={(x1 + x2) / 2} y={y + 56} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={44} fill="#ffd23f">
        {text}
      </text>
    </g>
  );
};

/* ------------------------------------------------------------------ scenes */
// Frame 1: the coin is already under a red reticle.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 5], [1, 1.12], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #8" at={-1}>
          <Velvet />
          <g transform={`translate(380 280) scale(${z}) translate(-380 -280)`}>
            <CoinFace x={380} y={270} r={170} />
          </g>
          <Crosshair x={380} y={270} />
          <Dim x1={210} x2={550} y={500} text="4 CM" at={1.4} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.6} />
        <Redacted text="CONTENTS: ???" x={130} y={1570} at={3.0} />
        <Redacted text="SEARCHED BY: NOBODY" x={130} y={1650} at={4.2} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.15} volume={0.4} />
      <Sfx name="sting" at={0.6} volume={0.5} />
      <Sfx name="tick" at={1.4} />
      <Sfx name="heartbeat" at={3.6} volume={0.6} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const spin = Math.cos(Math.min(t, 1.4) * Math.PI * 3);
  const y = tween(f, [0, 1.4], [-120, 230]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="POCKET CHANGE?" rot={2}>
          <rect width={760} height={600} fill="#6b4a2e" />
          <rect width={760} height={600} fill="#000" opacity={0.15} />
          <Change />
          <CoinFace x={380} y={y} r={120} spin={t < 1.4 ? spin : 1} />
        </Polaroid>
        <Redacted text="LOOKS LIKE: SILVER DOLLAR" x={130} y={1570} at={0.6} size={40} />
        <Redacted text="VALUE: $1 ...RIGHT?" x={130} y={1650} at={2.2} size={40} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="ding" at={1.4} volume={0.6} />
      <Sfx name="click" at={2.2} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const open = tween(f, [0.9, 1.7], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE TRICK" rot={-1}>
          <Velvet color="#1d2433" />
          <CoinSide x={380} y={340} open={open} />
          {open > 0.6 && (
            <text x={380} y={500} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#ffd23f">
              IT OPENS
            </text>
          )}
        </Polaroid>
        <RubberStamp text="HOLLOW" x={540} y={1610} rot={-6} at={1.8} size={90} />
      </FileScene>
      <Sfx name="click" at={0.9} />
      <Sfx name="slide-up" at={1.0} volume={0.6} />
      <Sfx name="bass-hit" at={1.8} />
    </>
  );
};

// Second hook (~0:13)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 2.4], [1.3, 1.5]);
  const p = tween(f, [0.4, 0.8], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="3 MILLIMETERS" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <g transform={`translate(310 330) scale(${z}) translate(-310 -330)`}>
            <CoinSide x={310} y={330} w={360} />
          </g>
          <g opacity={p} stroke="#ffd23f" strokeWidth={6}>
            <line x1={640} y1={330 - 34 * z} x2={640} y2={330 + 34 * z} />
            <line x1={620} y1={330 - 34 * z} x2={660} y2={330 - 34 * z} />
            <line x1={620} y1={330 + 34 * z} x2={660} y2={330 + 34 * z} />
          </g>
          <text x={640} y={200} textAnchor="middle" fontFamily="Bebas Neue" fontSize={90} fill="#ffd23f" opacity={p}>
            3 MM
          </text>
        </Polaroid>
        <RubberStamp text="WHAT FITS?" x={540} y={1610} rot={-6} at={1.2} size={84} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="tick" at={0.4} />
      <Sfx name="bass-hit" at={1.2} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CARGO" rot={-2}>
          <Velvet />
          <CoinOpen x={380} y={300} r={200}>
            <Note x={-40} y={-40} s={pop(f, 0.4, 0.35) * 1.2} rot={-12} />
            <Film x={30} y={60} s={pop(f, 1.6, 0.35) * 1.1} rot={8} />
          </CoinOpen>
        </Polaroid>
        <Redacted text="CARGO: SECRET MESSAGES" x={130} y={1570} at={0.4} size={40} />
        <Redacted text="CARGO: FILM" x={130} y={1650} at={1.6} size={40} />
      </FileScene>
      <Sfx name="pop" at={0.4} />
      <Sfx name="pop" at={1.6} />
      <Sfx name="whoosh" at={2.8} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const scan = tween(f, [0.3, 2.6], [40, 720], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CHECKPOINT" rot={1}>
          <rect width={760} height={600} fill="#cfd6dc" />
          <rect y={330} width={760} height={270} fill="#8d969e" stroke="#0b0b0b" strokeWidth={4} />
          <rect x={120} y={360} width={520} height={200} rx={16} fill="#5b636e" {...O} />
          <Change seed={5} />
          <g transform="translate(380 445)">
            <ellipse rx={48} ry={22} fill="#c9ccd2" {...O} />
          </g>
          <rect x={scan} y={300} width={14} height={300} fill="#38f2ff" opacity={0.7} />
          {f / FPS > 2.6 && (
            <text x={380} y={220} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#1f9d55">
              ALL CLEAR
            </text>
          )}
        </Polaroid>
        <RubberStamp text="ALMOST UNDETECTABLE" x={540} y={1610} rot={-5} at={2.8} size={60} />
      </FileScene>
      <Sfx name="scan" at={0.3} volume={0.5} />
      <Sfx name="beep" at={2.6} />
      <Sfx name="sting" at={2.8} volume={0.5} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const hx = tween(f, [0.2, 1.2], [-200, 150]);
  const hx2 = tween(f, [0.2, 1.2], [960, 610]);
  const cx = tween(f, [1.6, 2.4], [300, 470]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE HANDOFF" rot={-1}>
          <rect width={760} height={600} fill="#24324a" />
          <Hand x={hx} y={310} s={1.2} />
          <Hand x={hx2} y={330} s={1.2} flip color="#b07a52" />
          {f / FPS > 1.2 && (
            <g transform={`translate(${cx} 300)`}>
              <ellipse rx={36} ry={16} fill="#c9ccd2" {...O} />
            </g>
          )}
        </Polaroid>
        <RubberStamp text="NO SUSPICION" x={540} y={1610} rot={6} at={2.4} size={80} />
      </FileScene>
      <Sfx name="whoosh" at={0.2} volume={0.6} />
      <Sfx name="click" at={2.4} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 008: CLOSED" rot={2}>
          <Velvet />
          <CoinFace x={380} y={300} r={170} />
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
  { id: "s2", min: 3.5, voAt: 0.15, C: S2 },
  { id: "s3", min: 3.0, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.5, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.6, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.0, voAt: 0.15, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.2, C: S8 },
];

export const factCoinScenes = scenes;
export const FactCoin: React.FC = () => <Movie movie="fact-coin" look="spy" scenes={scenes} musicVolume={0.16} />;
