/* Spy Facts #11 — the CIA's pipe with a hidden radio receiver (bone conduction).
 * Source: cia.gov/legacy/museum/artifact/radio-receiver-concealment/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 011", year: "CIA MUSEUM", title: "THE LISTENING PIPE" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Velvet: React.FC<{ color?: string }> = ({ color = "#2a1a12" }) => (
  <g>
    <rect width={760} height={600} fill={color} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M${i * 70} 0 Q${i * 70 + 30} 300 ${i * 70} 600`} stroke="#000" strokeOpacity={0.14} strokeWidth={18} fill="none" />
    ))}
  </g>
);

/** Side-view pipe. Bowl on the left, stem to the right. open: 0..1 splits it in the middle. */
const Pipe: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number; flip?: boolean }> = ({ x, y, s = 1, open = 0, rot = 0, flip = false }) => {
  const g = open * 110;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      {/* left half: bowl + shank */}
      <g transform={`translate(${-g / 2} 0)`}>
        <path d="M-200 -90 L-110 -90 L-118 40 Q-130 80 -160 80 Q-195 80 -200 40 Z" fill="#7a4a24" {...O} />
        <ellipse cx={-155} cy={-90} rx={45} ry={12} fill="#2a1a0e" {...O} />
        <path d="M-120 -10 L0 -24 L0 18 L-122 24 Z" fill="#6a3f1e" {...O} />
        <path d="M-180 -60 Q-185 0 -170 50" stroke="#a46a3a" strokeWidth={6} fill="none" />
      </g>
      {/* right half: stem + bit */}
      <g transform={`translate(${g / 2} 0)`}>
        <path d="M0 -24 L120 -18 L120 14 L0 18 Z" fill="#6a3f1e" {...O} />
        <path d="M120 -16 L230 -8 Q244 -4 244 2 Q244 8 230 10 L120 12 Z" fill="#1c1c1c" {...O} />
      </g>
      {/* the hidden receiver */}
      {open > 0.05 && (
        <g opacity={Math.min(1, open * 1.6)}>
          <rect x={-g / 2 + 4} y={-18} width={Math.max(0, g - 8)} height={34} rx={4} fill="#14422a" stroke="#38f2ff" strokeWidth={3} />
          {Array.from({ length: 4 }, (_, i) => (
            <rect key={i} x={-g / 2 + 12 + i * (g / 4.4)} y={-12} width={g / 7} height={20} fill="#f5c451" stroke="#0b0b0b" strokeWidth={2} />
          ))}
        </g>
      )}
    </g>
  );
};

const Waves: React.FC<{ x: number; y: number; color?: string; dir?: number; n?: number }> = ({ x, y, color = "#38f2ff", dir = 1, n = 3 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const p = ((f / FPS) * 1.2 + i / n) % 1;
        const r = 20 + p * 70;
        return (
          <path
            key={i}
            d={`M${x + dir * r * 0.5} ${y - r} Q${x + dir * r * 1.2} ${y} ${x + dir * r * 0.5} ${y + r}`}
            stroke={color}
            strokeWidth={6}
            fill="none"
            opacity={1 - p}
          />
        );
      })}
    </g>
  );
};

const Crosshair: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 150 }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={STAMP} strokeWidth={6} fill="none">
      <circle r={r} />
      <path d={`M${-r - 30} 0 H${-r * 0.55} M${r * 0.55} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.55} M0 ${r * 0.55} V${r + 30}`} />
    </g>
  );
};

/** Head in profile facing right, mouth at about (x+105, y+40). xray shows skull/jaw. */
const Head: React.FC<{ x: number; y: number; s?: number; xray?: boolean; bite?: number; hat?: boolean }> = ({
  x,
  y,
  s = 1,
  xray = false,
  bite = 0,
  hat = true,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* neck + coat */}
    <path d="M-40 90 L30 90 L40 160 L-120 200 L-140 260 L140 260 L120 190 L40 160" fill={xray ? "#0f2a3a" : "#2b3240"} {...O} />
    <rect x={-30} y={70} width={50} height={40} fill={xray ? "#13384d" : "#d9a77a"} {...O} />
    {/* head */}
    <path
      d="M-80 -60 Q-80 -130 0 -130 Q80 -130 90 -60 L95 -20 L115 0 L100 10 Q108 30 98 40 L104 50 Q100 70 70 80 L20 92 Q-60 90 -78 30 Z"
      fill={xray ? "#13384d" : "#d9a77a"}
      {...O}
    />
    {xray && (
      <g stroke="#e8f6ff" strokeWidth={4} fill="none" opacity={0.95}>
        <path d="M-60 -50 Q-60 -110 0 -112 Q66 -112 74 -50 Q78 -20 60 0" />
        {/* jaw */}
        <path d={`M-30 30 Q20 ${70 + bite * -6} 80 ${50 - bite * 6} L86 ${40 - bite * 4}`} strokeWidth={6} />
        {/* ear canal */}
        <circle cx={-20} cy={-10} r={10} />
      </g>
    )}
    {!xray && (
      <g>
        {/* ear */}
        <path d="M-30 -30 Q-50 -20 -40 10 Q-30 20 -20 6" fill="#c48f62" {...O} />
        {/* eye */}
        <circle cx={60} cy={-40} r={6} fill="#0b0b0b" />
        <path d="M45 -58 L75 -55" stroke="#0b0b0b" strokeWidth={5} />
      </g>
    )}
    {hat && !xray && (
      <g>
        <path d="M-110 -100 L120 -100 L110 -88 L-100 -88 Z" fill="#1d1d24" {...O} />
        <path d="M-60 -100 Q-60 -170 10 -170 Q70 -170 74 -100 Z" fill="#1d1d24" {...O} />
        <rect x={-58} y={-118} width={130} height={14} fill="#7a1a24" />
      </g>
    )}
  </g>
);

const Bystander: React.FC<{ x: number; y: number; s?: number; c?: string; flip?: boolean }> = ({ x, y, s = 1, c = "#4a5a6a", flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-50 0 Q-50 -80 0 -80 Q50 -80 50 0 L56 140 L-56 140 Z" fill={c} {...O} />
    <circle cx={0} cy={-115} r={38} fill="#c99a70" {...O} />
    <circle cx={14} cy={-120} r={5} fill="#0b0b0b" />
  </g>
);

const Note: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 L0 -60 L36 -50 L36 -10" fill="none" stroke="#38f2ff" strokeWidth={8} />
    <ellipse cx={-8} cy={0} rx={14} ry={10} fill="#38f2ff" />
    <ellipse cx={28} cy={-10} rx={14} ry={10} fill="#38f2ff" />
  </g>
);

/* ------------------------------------------------------------------ scenes */
// Frame 1: the pipe under a red reticle with sound waves already pulsing.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 6], [1, 1.12], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #11" at={-1}>
          <Velvet />
          <g transform={`translate(380 300) scale(${z}) translate(-380 -300)`}>
            <Pipe x={360} y={320} s={1.2} rot={-6} />
          </g>
          <Waves x={640} y={290} />
          <Crosshair x={380} y={300} r={170} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.5} />
        <Redacted text="SPEAKERS: 0" x={130} y={1570} at={2.6} />
        <Redacted text="HEADPHONES: 0" x={130} y={1650} at={4.6} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.15} volume={0.4} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="tick" at={2.6} />
      <Sfx name="tick" at={4.6} />
      <Sfx name="heartbeat" at={5.2} volume={0.6} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const hx = tween(f, [0, 0.8], [-140, 250]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CAFÉ" rot={2}>
          <rect width={760} height={600} fill="#3b2e26" />
          <rect y={430} width={760} height={170} fill="#5a4334" stroke="#0b0b0b" strokeWidth={4} />
          <Bystander x={560} y={330} s={1} c="#5b6b7a" flip />
          <Bystander x={690} y={360} s={0.9} c="#6a4a5a" flip />
          <Head x={hx} y={300} s={1} />
          <Pipe x={hx + 190} y={340} s={0.35} rot={-4} flip />
        </Polaroid>
        <Redacted text="LOOKS LIKE: A PIPE" x={130} y={1570} at={0.6} size={42} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="click" at={0.9} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const open = tween(f, [0.9, 1.8], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE MODIFICATION" rot={-1}>
          <Velvet color="#1d2433" />
          <Pipe x={380} y={300} s={1.25} open={open} />
          {open > 0.7 && (
            <text x={380} y={480} textAnchor="middle" fontFamily="Bebas Neue" fontSize={60} fill="#ffd23f">
              SUBMINIATURE RADIO RECEIVER
            </text>
          )}
        </Polaroid>
        <RubberStamp text="HIDDEN RADIO" x={540} y={1690} rot={-6} at={2.2} size={84} />
      </FileScene>
      <Sfx name="click" at={0.9} />
      <Sfx name="slide-up" at={1.0} volume={0.6} />
      <Sfx name="bass-hit" at={2.2} />
    </>
  );
};

// Second hook (~0:14)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="NO SPEAKER?" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <Head x={300} y={280} s={1.05} />
          <Pipe x={503} y={322} s={0.38} rot={-4} flip />
          {[0, 1, 2].map((i) => (
            <text
              key={i}
              x={560 + i * 60}
              y={170 - i * 30}
              fontFamily="Bebas Neue"
              fontSize={100}
              fill="#ffd23f"
              opacity={pop(f, 0.3 + i * 0.3, 0.3)}
            >
              ?
            </text>
          ))}
        </Polaroid>
        <RubberStamp text="HOW?" x={540} y={1610} rot={-6} at={1.0} size={96} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="pop" at={0.3} />
      <Sfx name="pop" at={0.6} />
      <Sfx name="bass-hit" at={1.0} />
    </>
  );
};

// Payoff (~0:17)
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const bite = tween(f, [0.3, 0.6], [0, 1]);
  const p = ((f / FPS) * 0.9) % 1;
  // path from mouth (jaw) to ear canal in head-local coords: (86,40) -> (-20,-10)
  const hx = 300;
  const hy = 280;
  const s = 1.05;
  const px = hx + s * (86 + (-20 - 86) * p);
  const py = hy + s * (40 + (-10 - 40) * p);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="BONE CONDUCTION" rot={-2}>
          <rect width={760} height={600} fill="#081822" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={0} y1={i * 60} x2={760} y2={i * 60} stroke="#38f2ff" strokeOpacity={0.08} strokeWidth={2} />
          ))}
          <Head x={hx} y={hy} s={s} xray bite={bite} hat={false} />
          <Pipe x={503} y={322 - bite * 4} s={0.38} rot={-4} flip />
          {f / FPS > 0.6 && (
            <g>
              <circle cx={px} cy={py} r={12} fill="#ffd23f" />
              <circle cx={px} cy={py} r={24} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={0.6} />
              <Note x={hx + 40} y={hy - 150} s={pop(f, 1.6, 0.3) * 0.9} />
            </g>
          )}
          {f / FPS > 1.2 && (
            <g fontFamily="Share Tech Mono" fontSize={32} fill="#ffd23f">
              <text x={470} y={420}>JAW</text>
              <text x={40} y={120}>EAR CANAL</text>
            </g>
          )}
        </Polaroid>
        <RubberStamp text="BITE DOWN" x={540} y={1610} rot={6} at={0.4} size={84} />
      </FileScene>
      <Sfx name="click" at={0.3} />
      <Sfx name="bass-hit" at={0.4} />
      <Sfx name="scan" at={0.7} volume={0.5} />
      <Sfx name="ding" at={1.6} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="IN PLAIN SIGHT" rot={1}>
          <rect width={760} height={600} fill="#3b2e26" />
          <rect y={430} width={760} height={170} fill="#5a4334" stroke="#0b0b0b" strokeWidth={4} />
          <Bystander x={90} y={340} s={0.9} c="#6a4a5a" />
          <Bystander x={600} y={330} s={1} c="#5b6b7a" flip />
          <Head x={320} y={300} s={0.95} />
          <Pipe x={502} y={338} s={0.34} rot={-4} flip />
          <Note x={250} y={150} s={pop(f, 0.6, 0.3) * 0.7} />
        </Polaroid>
        <RubberStamp text="NOBODY NOTICED" x={540} y={1610} rot={-5} at={1.4} size={78} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="twinkle" at={0.6} volume={0.5} />
      <Sfx name="sting" at={1.4} volume={0.5} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 011: CLOSED" rot={2}>
          <Velvet />
          <Pipe x={360} y={320} s={1.2} rot={-6} />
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
  { id: "s3", min: 3.5, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.5, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.0, voAt: 0.15, C: S6 },
  { id: "s7", min: 5.0, voAt: 0.2, C: S7 },
];

export const fact011PipeScenes = scenes;
export const Fact011Pipe: React.FC = () => <Movie movie="fact-011-pipe" look="spy" scenes={scenes} musicVolume={0.16} />;
