/* Spy Facts #6 — "Charlie", the CIA's robot catfish (1990s UUV).
 * Source: cia.gov/legacy/museum/artifact/robot-fish-charlie/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 006", year: "1990s", title: "THE ROBOT CATFISH" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const River: React.FC<{ murky?: boolean }> = ({ murky = false }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={760} height={600} fill={murky ? "#22382f" : "#2f5d63"} />
      <rect width={760} height={70} fill={murky ? "#3c5a4a" : "#5f9aa0"} opacity={0.7} />
      {/* drifting light streaks */}
      {Array.from({ length: 7 }, (_, i) => {
        const x = ((i * 130 - (f * 1.6) + 2000) % 900) - 70;
        return <path key={i} d={`M${x} 70 l60 260`} stroke="#bfe6e0" strokeOpacity={0.08} strokeWidth={30} />;
      })}
      {/* bubbles */}
      {Array.from({ length: 10 }, (_, i) => {
        const y = 600 - (((f * (1.2 + (i % 3) * 0.5) + i * 70) % 560));
        return <circle key={i} cx={40 + i * 72 + rand(i) * 20} cy={y} r={4 + (i % 3) * 2} fill="none" stroke="#d9f3ee" strokeOpacity={0.5} strokeWidth={2} />;
      })}
      {/* riverbed */}
      <path d="M0 520 Q190 490 380 515 T760 505 L760 600 L0 600 Z" fill={murky ? "#2b2a1e" : "#5e5236"} {...O} />
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={30 + i * 90} cy={548 + (i % 2) * 18} rx={22} ry={12} fill="#7a6a48" stroke="#0b0b0b" strokeWidth={3} />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const sway = Math.sin(f / 14 + i) * 10;
        return <path key={i} d={`M${60 + i * 130} 530 q${sway} -60 ${sway * 0.4} -120`} stroke="#4e7d3e" strokeWidth={8} fill="none" />;
      })}
    </g>
  );
};

/** Side-view robot catfish facing right, centered at (x,y). ~420 wide at s=1 */
const Catfish: React.FC<{ x: number; y: number; s?: number; flip?: boolean; color?: string; cutaway?: boolean; label?: string }> = ({
  x,
  y,
  s = 1,
  flip = false,
  color = "#b08a5a",
  cutaway = false,
  label,
}) => {
  const f = useCurrentFrame();
  const wag = Math.sin(f / 4) * 14;
  const bob = Math.sin(f / 11) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      {/* tail fin */}
      <g transform={`rotate(${wag} -170 0)`}>
        <path d="M-170 0 L-250 -60 Q-232 0 -250 60 Z" fill={color} {...O} />
        {cutaway && (
          <g>
            <circle cx={-200} cy={0} r={20} fill="#20252c" stroke="#38f2ff" strokeWidth={3} />
            {[0, 120, 240].map((a) => (
              <path key={a} d="M-200 0 l0 -18" stroke="#38f2ff" strokeWidth={5} transform={`rotate(${a + f * 18} -200 0)`} />
            ))}
          </g>
        )}
      </g>
      {/* body */}
      <path d="M-175 0 Q-120 -70 40 -72 Q150 -70 190 -10 Q196 10 180 24 Q120 66 -20 60 Q-130 52 -175 0 Z" fill={color} {...O} />
      {/* dorsal + pectoral fins */}
      <path d="M-10 -70 Q20 -120 60 -72" fill={color} {...O} />
      <path d="M40 40 Q20 90 -20 70" fill={color} {...O} />
      {/* belly */}
      <path d="M-120 40 Q20 70 160 30" fill="none" stroke="#e8d5b0" strokeWidth={6} opacity={0.7} />
      {cutaway ? (
        <g>
          <rect x={-130} y={-44} width={110} height={70} rx={10} fill="#20252c" stroke="#38f2ff" strokeWidth={3} />
          <rect x={-10} y={-44} width={70} height={70} rx={10} fill="#2a3a52" stroke="#38f2ff" strokeWidth={3} />
          <rect x={70} y={-38} width={70} height={56} rx={8} fill="#0f4d2c" stroke="#38f2ff" strokeWidth={3} />
          <line x1={105} y1={-38} x2={105} y2={-70} stroke="#38f2ff" strokeWidth={4} />
        </g>
      ) : (
        <g>
          {/* seams + rivets: it's a machine */}
          <path d="M-60 -64 Q-70 0 -60 56 M70 -66 Q80 0 70 52" fill="none" stroke="#5e4426" strokeWidth={4} />
          {[-40, -10, 20].map((ry) => (
            <circle key={ry} cx={-60} cy={ry} r={4} fill="#5e4426" />
          ))}
        </g>
      )}
      {/* eye */}
      <circle cx={140} cy={-22} r={14} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={4} />
      <circle cx={144} cy={-22} r={6} fill="#0b0b0b" />
      {/* whiskers */}
      {[
        "M182 4 Q240 10 270 50",
        "M184 0 Q250 -10 286 10",
        "M178 12 Q220 40 236 84",
      ].map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#0b0b0b" strokeWidth={4} transform={`rotate(${Math.sin(f / 8 + i) * 4} 182 4)`} />
      ))}
      {label && (
        <g transform={`scale(${flip ? -1 : 1} 1)`}>
          <rect x={-80} y={-150} width={160} height={46} rx={6} fill="#f1e8b8" stroke="#0b0b0b" strokeWidth={3} />
          <text x={0} y={-116} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#0b0b0b">
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

const Crosshair: React.FC<{ x: number; y: number; r?: number; color?: string }> = ({ x, y, r = 120, color = STAMP }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={color} strokeWidth={6} fill="none">
      <circle r={r} />
      <circle r={r * 0.3} />
      <path d={`M${-r - 30} 0 H${-r * 0.4} M${r * 0.4} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.4} M0 ${r * 0.4} V${r + 30}`} />
    </g>
  );
};

const Vial: React.FC<{ x: number; y: number; s?: number; fill: number; color?: string; q?: boolean }> = ({ x, y, s = 1, fill, color = "#7fbf8f", q = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-34} y={-160} width={68} height={24} rx={4} fill="#c8102e" stroke="#0b0b0b" strokeWidth={4} />
    <path d="M-28 -136 L-28 40 Q0 70 28 40 L28 -136 Z" fill="#e8f4f4" fillOpacity={0.35} stroke="#0b0b0b" strokeWidth={5} />
    <clipPath id={`vial${x}${y}`}>
      <path d="M-28 -136 L-28 40 Q0 70 28 40 L28 -136 Z" />
    </clipPath>
    <rect x={-30} y={52 - 186 * fill} width={60} height={200} fill={color} opacity={0.85} clipPath={`url(#vial${x}${y})`} />
    {q && fill > 0.5 && (
      <text x={0} y={10} textAnchor="middle" fontFamily="Bebas Neue" fontSize={80} fill="#0b0b0b">
        ?
      </text>
    )}
  </g>
);

const Trefoil: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#ffd23f" stroke="#0b0b0b" strokeWidth={6} />
    {[0, 120, 240].map((a) => (
      <path key={a} d="M0 -14 L-26 -58 A60 60 0 0 1 26 -58 Z" fill="#0b0b0b" transform={`rotate(${a})`} />
    ))}
    <circle r={10} fill="#0b0b0b" />
  </g>
);

const BioIcon: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#ff8a3d" stroke="#0b0b0b" strokeWidth={6} />
    {[0, 120, 240].map((a) => (
      <circle key={a} cx={0} cy={-26} r={24} fill="none" stroke="#0b0b0b" strokeWidth={9} transform={`rotate(${a})`} />
    ))}
    <circle r={12} fill="#ff8a3d" stroke="#0b0b0b" strokeWidth={6} />
  </g>
);

const Handset: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={30} y1={-80} x2={40} y2={-170} stroke="#0b0b0b" strokeWidth={8} />
      <circle cx={40} cy={-172} r={9} fill="#c8102e" />
      <rect x={-50} y={-90} width={110} height={190} rx={14} fill="#3a3f47" {...O} />
      <rect x={-34} y={-72} width={78} height={44} fill="#38f2ff" opacity={0.8} stroke="#0b0b0b" strokeWidth={3} />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-32 + c * 26} y={-12 + r * 28} width={20} height={18} rx={3} fill="#9aa3b2" />),
      )}
      {[0, 1, 2].map((i) => {
        const p = ((f / FPS) * 1.1 + i / 3) % 1;
        return <path key={i} d={`M${60 + p * 120} ${-200 - p * 30} a${30 + p * 90} ${30 + p * 90} 0 0 1 0 ${80 + p * 160}`} fill="none" stroke="#38f2ff" strokeWidth={5} opacity={1 - p} />;
      })}
    </g>
  );
};

const Label: React.FC<{ x: number; y: number; at: number; text: string; tx: number; ty: number }> = ({ x, y, at, text, tx, ty }) => {
  const f = useCurrentFrame();
  const s = pop(f, at, 0.35);
  if (s <= 0) return null;
  return (
    <g opacity={Math.min(1, s * 1.4)}>
      <line x1={x} y1={y} x2={tx} y2={ty} stroke="#f1e8b8" strokeWidth={3} />
      <circle cx={x} cy={y} r={6} fill="#38f2ff" />
      <g transform={`translate(${tx} ${ty}) scale(${s})`}>
        <rect x={-(text.length * 17 + 30) / 2} y={-26} width={text.length * 17 + 30} height={44} rx={6} fill="#f1e8b8" stroke="#0b0b0b" strokeWidth={3} />
        <text x={0} y={6} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={26} fill="#0b0b0b">
          {text}
        </text>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ scenes */
// Frame 1: a fish already under a red targeting reticle.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const fx = tween(f, [0, 6], [300, 430], (t) => t);
  const ruler = tween(f, [2.6, 3.1], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #6" at={-1}>
          <River />
          <Catfish x={fx} y={300} s={0.95} />
          <Crosshair x={fx + 30} y={300} />
          <g opacity={ruler}>
            <line x1={fx - 230} y1={430} x2={fx - 230 + 480 * ruler} y2={430} stroke="#ffd23f" strokeWidth={6} />
            <text x={fx + 10} y={480} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#ffd23f">
              61 CM
            </text>
          </g>
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={1.2} />
        <Redacted text="SPECIES: NOT A FISH" x={130} y={1570} at={3.6} />
        <Redacted text="TARGET: ???" x={130} y={1650} at={5.0} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.2} volume={0.4} />
      <Sfx name="sting" at={1.2} volume={0.5} />
      <Sfx name="tick" at={2.6} />
      <Sfx name="heartbeat" at={4.6} volume={0.6} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 4.5], [1, 1.12], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="MEET CHARLIE" rot={2}>
          <rect width={760} height={600} fill="#cfd6dc" />
          <rect y={420} width={760} height={180} fill="#8d969e" stroke="#0b0b0b" strokeWidth={4} />
          <g transform={`translate(380 320) scale(${z}) translate(-380 -320)`}>
            <Catfish x={380} y={330} s={1.05} label={f / FPS > 0.6 ? "CHARLIE" : undefined} />
          </g>
        </Polaroid>
        <RubberStamp text="ROBOT" x={800} y={540} rot={10} at={2.0} size={70} />
        <Redacted text="BUILT BY: CIA" x={130} y={1570} at={0.8} />
        <Redacted text="DECADE: 1990s" x={130} y={1650} at={2.6} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="pop" at={0.6} />
      <Sfx name="click" at={2.0} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const fx = tween(f, [0, 2.6], [760, 300]);
  const fill = tween(f, [2.6, 3.8], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE MISSION" rot={-1}>
          <River />
          {/* current arrows (flowing right) */}
          {[0, 1, 2].map((i) => {
            const ax = ((f * 4 + i * 260) % 900) - 100;
            return <path key={i} d={`M${ax} 130 l60 0 l-14 -12 m14 12 l-14 12`} stroke="#d9f3ee" strokeOpacity={0.6} strokeWidth={6} fill="none" />;
          })}
          <Catfish x={fx} y={330} s={0.8} flip />
          <text x={380} y={60} textAnchor="middle" fontFamily="Bebas Neue" fontSize={58} fill="#ffd23f">
            ◀ UPSTREAM
          </text>
          <g opacity={f / FPS > 2.4 ? 1 : 0}>
            <Vial x={640} y={360} s={0.9} fill={fill} />
          </g>
        </Polaroid>
        <Redacted text="TASK: WATER SAMPLE" x={130} y={1570} at={1.0} />
        <Redacted text="RULE: DON'T GET SEEN" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="whoosh" at={0.1} volume={0.6} />
      <Sfx name="glug" at={2.6} />
      <Sfx name="beep" at={3.0} />
    </>
  );
};

// Second hook (~0:16)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 2.2], [1, 1.7]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE REAL SECRET" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <g transform={`translate(380 330) scale(${z})`}>
            <Vial x={0} y={40} s={1.1} fill={1} q />
          </g>
        </Polaroid>
        <RubberStamp text="WHAT'S IN IT?" x={540} y={1610} rot={-6} at={1.0} size={80} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="bass-hit" at={1.0} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const scanY = 120 + ((f / FPS) * 260) % 380;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE LAB" rot={-2}>
          <rect width={760} height={600} fill="#e4ebef" />
          <rect y={450} width={760} height={150} fill="#9aa7b0" stroke="#0b0b0b" strokeWidth={4} />
          <Vial x={170} y={400} s={1.1} fill={1} />
          <line x1={90} y1={scanY} x2={250} y2={scanY} stroke="#38f2ff" strokeWidth={6} opacity={0.9} />
          <Trefoil x={430} y={260} s={pop(f, 1.4, 0.4)} />
          <BioIcon x={620} y={260} s={pop(f, 3.0, 0.4)} />
        </Polaroid>
        <Redacted text="TEST: NUCLEAR RUNOFF" x={130} y={1570} at={1.4} />
        <Redacted text="TEST: BIOCHEMICAL AGENTS" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="scan" at={0.2} volume={0.5} />
      <Sfx name="alarm" at={1.4} volume={0.35} />
      <Sfx name="alarm" at={3.0} volume={0.35} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE CUTAWAY" rot={1}>
        <rect width={760} height={600} fill="#24324a" />
        <Catfish x={330} y={260} s={1.1} cutaway />
        <Label x={250} y={260} at={0.3} text="PRESSURE HULL" tx={170} ty={100} />
        <Label x={360} y={260} at={1.0} text="BALLAST" tx={360} ty={440} />
        <Label x={450} y={250} at={1.7} text="RADIO" tx={560} ty={100} />
        <Label x={110} y={260} at={2.4} text="MOTOR" tx={100} ty={440} />
        <Handset x={640} y={470} s={0.6} />
      </Polaroid>
      <Redacted text="CONTROL: RADIO HANDSET" x={130} y={1570} at={3.0} />
    </FileScene>
    <Sfx name="click" at={0.3} />
    <Sfx name="click" at={1.0} />
    <Sfx name="click" at={1.7} />
    <Sfx name="click" at={2.4} />
    <Sfx name="beep" at={3.0} />
  </>
);

const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x2 = tween(f, [0.3, 1.2], [960, 520]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THERE WERE TWO" rot={-1}>
          <River murky />
          <Catfish x={220} y={300} s={0.7} label="CHARLIE" />
          <Catfish x={x2} y={330} s={0.7} flip color="#9a7a52" label="CHARLENE" />
        </Polaroid>
        <RubberStamp text="PARTNER" x={540} y={1610} rot={6} at={1.4} size={80} />
      </FileScene>
      <Sfx name="whoosh" at={0.3} volume={0.6} />
      <Sfx name="sting" at={1.4} volume={0.5} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 006: CLOSED" rot={2}>
          <River />
          <Catfish x={380} y={300} s={0.95} />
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
  { id: "s3", min: 3.5, voAt: 0.15, C: S3 },
  { id: "s4", min: 3.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.5, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.5, voAt: 0.15, C: S6 },
  { id: "s7", min: 2.8, voAt: 0.1, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.2, C: S8 },
];

export const factCatfishScenes = scenes;
export const FactCatfish: React.FC = () => <Movie movie="fact-catfish" look="spy" scenes={scenes} musicVolume={0.16} />;
