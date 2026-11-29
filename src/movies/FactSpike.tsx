/* Spy Facts #9 — the CIA's "dead" drop spike (disguised as a cemetery spike).
 * Source: cia.gov/legacy/museum/artifact/dead-drop-spike/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 009", year: "UNDATED", title: "THE GRAVEYARD SPIKE" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Graveyard: React.FC<{ night?: boolean; fog?: boolean }> = ({ night = true, fog = true }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={760} height={600} fill={night ? "#1a2238" : "#8fb3c9"} />
      {night && <circle cx={640} cy={90} r={46} fill="#f2ecd2" />}
      {/* far hill */}
      <path d="M0 330 Q200 270 420 310 T760 290 L760 600 L0 600 Z" fill={night ? "#26314a" : "#6f9a6a"} />
      {/* back stones */}
      {[90, 230, 520, 660].map((x, i) => (
        <g key={x}>
          <path d={`M${x - 34} 360 L${x - 34} 300 Q${x} 262 ${x + 34} 300 L${x + 34} 360 Z`} fill={night ? "#5a6273" : "#9aa1a8"} {...O} />
          <path d={`M${x - 14} 312 h28`} stroke="#3a404c" strokeWidth={4} opacity={0.6 + (i % 2) * 0.2} />
        </g>
      ))}
      {/* cross */}
      <path d="M380 350 v-80 M356 296 h48" stroke={night ? "#6a7283" : "#a9b0b6"} strokeWidth={16} strokeLinecap="round" />
      {/* ground */}
      <path d="M0 400 Q380 370 760 400 L760 600 L0 600 Z" fill={night ? "#1f3a26" : "#4f8a46"} {...O} />
      {/* grass */}
      {Array.from({ length: 30 }, (_, i) => (
        <path key={i} d={`M${i * 26 + rand(i) * 8} 600 l8 -${30 + (i % 5) * 10} l8 ${30 + (i % 5) * 10}`} fill={night ? "#2a5233" : "#5ea653"} />
      ))}
      {fog &&
        [0, 1].map((i) => {
          const x = ((f * (0.8 + i * 0.5) + i * 300) % 1100) - 300;
          return <ellipse key={i} cx={x} cy={430 + i * 50} rx={260} ry={34} fill="#d9dde6" opacity={0.12} />;
        })}
    </g>
  );
};

/** The spike: a brown tapered stake with a round cap. Ground point at (x,y); depth 0..1 = how far pushed in. */
const Spike: React.FC<{ x: number; y: number; s?: number; depth?: number; open?: number; glow?: boolean }> = ({
  x,
  y,
  s = 1,
  depth = 0,
  open = 0,
  glow = false,
}) => {
  const L = 300;
  const up = -L + depth * 200;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={`spk${x}${y}`}>
        <rect x={-200} y={-900} width={400} height={900} />
      </clipPath>
      <g clipPath={`url(#spk${x}${y})`}>
        <g transform={`translate(0 ${up + L})`}>
          {glow && <rect x={-40} y={-L - 30} width={80} height={L + 30} fill="#ffd23f" opacity={0.18} />}
          {/* body */}
          <path d={`M-22 ${-L + 30} L22 ${-L + 30} L22 -60 L0 0 L-22 -60 Z`} fill="#6b4a2a" {...O} />
          <path d={`M-10 ${-L + 40} L-10 -70`} stroke="#8a6440" strokeWidth={5} />
          {/* hollow core */}
          {open > 0 && (
            <g opacity={open}>
              <rect x={-12} y={-L + 50} width={24} height={L - 130} fill="#14100c" stroke="#38f2ff" strokeWidth={3} />
            </g>
          )}
          {/* cap, lifts off when open */}
          <g transform={`translate(0 ${-open * 70}) rotate(${open * -18} 0 ${-L + 30})`}>
            <rect x={-30} y={-L + 6} width={60} height={30} rx={8} fill="#5a3c20" {...O} />
            <circle cx={0} cy={-L + 2} r={14} fill="#5a3c20" {...O} />
          </g>
        </g>
      </g>
      {/* soil mound */}
      <ellipse cx={0} cy={4} rx={50} ry={12} fill="#3a2a1a" stroke="#0b0b0b" strokeWidth={3} />
    </g>
  );
};

const Crosshair: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 110 }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={STAMP} strokeWidth={6} fill="none">
      <circle r={r} />
      <circle r={r * 0.3} />
      <path d={`M${-r - 30} 0 H${-r * 0.4} M${r * 0.4} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.4} M0 ${r * 0.4} V${r + 30}`} />
    </g>
  );
};

/** Simple silhouette spy, standing at (x,y) feet */
const Agent: React.FC<{ x: number; y: number; s?: number; color?: string; flip?: boolean; walk?: number; bend?: number }> = ({
  x,
  y,
  s = 1,
  color = "#11151d",
  flip = false,
  walk = 0,
  bend = 0,
}) => {
  const f = useCurrentFrame();
  const sw = walk ? Math.sin(f / 4) * 14 * walk : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g transform={`rotate(${bend * 30} 0 -100)`}>
        <path d="M-34 -100 L-40 -230 Q0 -250 40 -230 L34 -100 Z" fill={color} {...O} />
        <circle cx={0} cy={-262} r={26} fill={color} {...O} />
        <path d="M-44 -276 L44 -276 L30 -292 L-30 -292 Z" fill={color} {...O} />
        <path d={`M30 -220 L${54 + bend * 30} ${-150 + bend * 60}`} stroke={color} strokeWidth={16} strokeLinecap="round" />
      </g>
      <path d={`M-14 -100 L${-18 + sw} 0 M14 -100 L${18 - sw} 0`} stroke={color} strokeWidth={18} strokeLinecap="round" />
    </g>
  );
};

const Paper: React.FC<{ x: number; y: number; kind: "msg" | "doc" | "film"; s: number }> = ({ x, y, kind, s }) => {
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === "msg" && (
        <g>
          <rect x={-50} y={-30} width={100} height={60} rx={4} fill="#f6f3ea" {...O} />
          <path d="M-36 -12 h72 M-36 4 h56 M-36 18 h64" stroke="#555" strokeWidth={4} />
        </g>
      )}
      {kind === "doc" && (
        <g>
          <rect x={-42} y={-56} width={84} height={112} fill="#f1e8b8" {...O} />
          <rect x={-30} y={-38} width={60} height={12} fill="#0b0b0b" />
          <path d="M-30 -10 h60 M-30 6 h50 M-30 22 h60" stroke="#555" strokeWidth={4} />
          <text x={0} y={46} textAnchor="middle" fontFamily="Bebas Neue" fontSize={20} fill={STAMP}>
            SECRET
          </text>
        </g>
      )}
      {kind === "film" && (
        <g>
          <circle r={44} fill="#2a2a2a" {...O} />
          <circle r={14} fill="#888" stroke="#0b0b0b" strokeWidth={3} />
          <path d="M44 0 h70 v34 h-70" fill="#4a3a20" stroke="#0b0b0b" strokeWidth={3} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={52 + i * 16} y={4} width={8} height={6} fill="#f6f3ea" />
          ))}
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ scenes */
// Frame 1: the spike already under a red reticle in a night graveyard.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 6.5], [1, 1.18], (t) => t);
  const ruler = tween(f, [3.4, 3.9], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #9" at={-1}>
          <g transform={`translate(380 420) scale(${z}) translate(-380 -420)`}>
            <Graveyard />
            <Spike x={380} y={500} s={0.95} />
            <Crosshair x={380} y={360} />
          </g>
          {/* two agents kept apart */}
          <g opacity={tween(f, [1.2, 1.6], [0, 1])}>
            <Agent x={90} y={560} s={0.55} />
            <Agent x={680} y={560} s={0.55} flip color="#2a1418" />
          </g>
          <g opacity={ruler}>
            <line x1={560} y1={215} x2={560} y2={215 + 285 * ruler} stroke="#ffd23f" strokeWidth={6} />
            <text x={655} y={250} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#ffd23f">
              20.6 CM
            </text>
          </g>
        </Polaroid>
        <RubberStamp text="NEVER MEET" x={800} y={480} rot={8} at={1.4} size={56} />
        <Redacted text="LOCATION: A GRAVEYARD" x={130} y={1570} at={3.2} />
        <Redacted text="CONTENTS: ???" x={130} y={1650} at={5.2} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.2} volume={0.4} />
      <Sfx name="sting" at={1.4} volume={0.5} />
      <Sfx name="tick" at={3.4} />
      <Sfx name="heartbeat" at={4.8} volume={0.6} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 3.6], [1, 1.1], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="CIA MUSEUM" rot={2}>
          <rect width={760} height={600} fill="#cfd6dc" />
          <rect y={470} width={760} height={130} fill="#8d969e" stroke="#0b0b0b" strokeWidth={4} />
          <g transform={`translate(380 300) scale(${z}) translate(-380 -300)`}>
            <g transform="rotate(90 380 300)">
              <Spike x={380} y={450} s={1.0} />
            </g>
          </g>
          <g opacity={pop(f, 1.0, 0.3)}>
            <rect x={230} y={490} width={300} height={60} rx={6} fill="#f1e8b8" stroke="#0b0b0b" strokeWidth={3} />
            <text x={380} y={532} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#0b0b0b">
              "DEAD" DROP SPIKE
            </text>
          </g>
        </Polaroid>
        <RubberStamp text="REAL" x={820} y={540} rot={10} at={1.8} size={80} />
        <Redacted text="OWNER: CIA" x={130} y={1570} at={0.6} />
        <Redacted text="SIZE: 20.6 x 3.7 CM" x={130} y={1650} at={2.2} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="pop" at={1.0} />
      <Sfx name="bonk" at={1.8} volume={0.5} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ax = tween(f, [0, 1.6], [-80, 300]);
  const aOut = tween(f, [1.8, 2.6], [300, -120]);
  const bx = tween(f, [2.6, 3.8], [860, 450]);
  const leftX = t < 1.8 ? ax : aOut;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE DROP" rot={-1}>
          <Graveyard night={false} fog={false} />
          <Spike x={380} y={500} s={0.6} />
          <Agent x={leftX} y={560} s={0.6} walk={t < 1.6 || (t > 1.8 && t < 2.6) ? 1 : 0} bend={t > 1.5 && t < 1.9 ? 1 : 0} />
          <g opacity={t > 2.5 ? 1 : 0}>
            <Agent x={bx} y={560} s={0.6} flip color="#2a1418" walk={t < 3.8 ? 1 : 0} bend={t > 3.8 ? 1 : 0} />
          </g>
          <text x={380} y={60} textAnchor="middle" fontFamily="Bebas Neue" fontSize={54} fill="#0b0b0b">
            {t < 2.6 ? "SPY A: LEAVE IT" : "SPY B: PICK IT UP"}
          </text>
        </Polaroid>
        <Redacted text="STEP 1: LEAVE MATERIAL" x={130} y={1570} at={0.8} />
        <Redacted text="STEP 2: COLLECT LATER" x={130} y={1650} at={2.8} />
      </FileScene>
      <Sfx name="click" at={1.6} />
      <Sfx name="whoosh" at={2.6} volume={0.5} />
      <Sfx name="click" at={3.9} />
    </>
  );
};

// Second hook (~0:16)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 2.6], [1, 1.6]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE REAL TRICK" rot={1}>
          <g transform={`translate(380 360) scale(${z}) translate(-380 -360)`}>
            <Graveyard />
          </g>
          <text x={380} y={300} textAnchor="middle" fontFamily="Bebas Neue" fontSize={150} fill="#ffd23f" opacity={pop(f, 0.8, 0.3)}>
            ?
          </text>
        </Polaroid>
        <RubberStamp text="WHY HERE?" x={540} y={1610} rot={-6} at={1.0} size={80} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="bass-hit" at={1.0} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const spot = tween(f, [1.6, 2.2], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE DISGUISE" rot={-2}>
          <Graveyard night={false} fog={false} />
          {/* several grave markers: one is the drop */}
          {[150, 270, 490, 610].map((x) => (
            <Spike key={x} x={x} y={520} s={0.42} depth={0.4} />
          ))}
          <Spike x={380} y={520} s={0.42} depth={0.4} glow={t > 2.2} />
          <g opacity={spot}>
            <circle cx={380} cy={455} r={70} fill="none" stroke={STAMP} strokeWidth={6} />
          </g>
          {/* passer-by who doesn't notice */}
          <Agent x={tween(f, [0, 4.2], [-60, 820], (v) => v)} y={570} s={0.5} color="#4a4f5a" walk={1} />
        </Polaroid>
        <RubberStamp text="CEMETERY SPIKE" x={540} y={1610} rot={-4} at={1.0} size={64} />
      </FileScene>
      <Sfx name="sting" at={1.0} volume={0.5} />
      <Sfx name="ding" at={2.2} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const depth = tween(f, [0.2, 1.2], [0, 0.5]);
  const open = tween(f, [1.6, 2.2], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CUTAWAY" rot={1}>
          <rect width={760} height={600} fill="#24324a" />
          <rect y={470} width={760} height={130} fill="#3a2a1a" stroke="#0b0b0b" strokeWidth={4} />
          <Spike x={220} y={480} s={1.15} depth={depth} open={open} />
          <Paper x={500} y={150} kind="msg" s={pop(f, 2.3, 0.35)} />
          <Paper x={600} y={300} kind="doc" s={pop(f, 2.9, 0.35)} />
          <Paper x={470} y={400} kind="film" s={pop(f, 3.5, 0.35)} />
        </Polaroid>
        <Redacted text="INSIDE: HOLLOW" x={130} y={1570} at={1.6} />
        <Redacted text="HOLDS: MESSAGES / DOCS / FILM" x={130} y={1650} at={2.8} size={38} />
      </FileScene>
      <Sfx name="slide-down" at={0.2} volume={0.5} />
      <Sfx name="pop" at={1.6} />
      <Sfx name="click" at={2.3} />
      <Sfx name="click" at={2.9} />
      <Sfx name="click" at={3.5} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="NO CONTACT" rot={-1}>
          <Graveyard />
          <Spike x={380} y={500} s={0.6} depth={0.5} />
          <Agent x={tween(f, [0, 2.4], [300, -100])} y={560} s={0.55} walk={1} />
          <Agent x={tween(f, [0, 2.4], [460, 860])} y={560} s={0.55} flip color="#2a1418" walk={1} />
        </Polaroid>
        <RubberStamp text="NO MEETING" x={330} y={1590} rot={-4} at={0.4} size={50} />
        <RubberStamp text="NO CONTACT" x={740} y={1740} rot={4} at={1.4} size={50} />
      </FileScene>
      <Sfx name="bass-hit" at={0.4} />
      <Sfx name="bass-hit" at={1.4} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 009: CLOSED" rot={2}>
          <Graveyard />
          <Spike x={380} y={500} s={0.8} depth={0.3} />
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
  { id: "s3", min: 4.0, voAt: 0.15, C: S3 },
  { id: "s4", min: 3.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 4.0, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.0, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.0, voAt: 0.1, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.2, C: S8 },
];

export const factSpikeScenes = scenes;
export const FactSpike: React.FC = () => <Movie movie="fact-spike" look="spy" scenes={scenes} musicVolume={0.16} />;
