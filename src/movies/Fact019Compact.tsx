/* Spy Facts #19 — the CIA modified makeup compact (code hidden in the mirror).
 * Source: cia.gov/legacy/museum/artifact/modified-makeup-compact/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 019", year: "CIA MUSEUM", title: "THE COMPACT" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const CODE = ["7 4 1 9", "K Q R 2", "0 8 3 6"];

/* ---------------------------------------------------------- illustrations */
const Vanity: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#3a2230" />
    <rect y={430} width={760} height={170} fill="#5a3a2a" />
    {Array.from({ length: 6 }, (_, i) => (
      <circle key={i} cx={70 + i * 125} cy={40} r={16} fill="#ffe7a8" opacity={0.7} />
    ))}
  </g>
);

/**
 * Open makeup compact. `tilt` 0..1: 0 = mirror shows a plain reflection, 1 = code fully revealed.
 * Center of the hinge at (x,y).
 */
const Compact: React.FC<{ x: number; y: number; s?: number; tilt?: number; closed?: boolean }> = ({ x, y, s = 1, tilt = 0, closed = false }) => {
  const f = useCurrentFrame();
  const lidSkew = -10 * tilt;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* shadow */}
      <ellipse cx={0} cy={150} rx={170} ry={26} fill="#000" opacity={0.3} />
      {/* base with powder */}
      <ellipse cx={0} cy={110} rx={150} ry={46} fill="#c9a24a" {...O} />
      <ellipse cx={0} cy={100} rx={120} ry={34} fill="#e7c4b0" stroke="#0b0b0b" strokeWidth={3} />
      <ellipse cx={-20} cy={95} rx={40} ry={10} fill="#f3d9cb" opacity={0.8} />
      {closed ? (
        <ellipse cx={0} cy={86} rx={150} ry={46} fill="#d8b23a" {...O} />
      ) : (
        <g transform={`skewX(${lidSkew})`}>
          {/* lid with mirror */}
          <ellipse cx={0} cy={-40} rx={150} ry={130} fill="#c9a24a" {...O} />
          <ellipse cx={0} cy={-40} rx={124} ry={106} fill="#bcd3dd" stroke="#0b0b0b" strokeWidth={3} />
          {/* plain reflection sheen */}
          <path d="M-80 -110 L-20 -130 L60 30 L0 50 Z" fill="#fff" opacity={0.35 * (1 - tilt)} />
          {/* code revealed when tilted */}
          <g opacity={tilt}>
            {CODE.map((row, i) => (
              <text
                key={i}
                x={0}
                y={-80 + i * 44}
                textAnchor="middle"
                fontFamily="Share Tech Mono"
                fontSize={38}
                fill="#1a2a3a"
              >
                {row}
              </text>
            ))}
          </g>
          {tilt > 0.6 && (
            <ellipse cx={0} cy={-40} rx={124 + Math.sin(f / 4) * 4} ry={106} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={0.7} />
          )}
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

/** An envelope sliding across a dark table (secret messages). */
const Envelope: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-90} y={-55} width={180} height={110} fill="#efe1bd" {...O} />
    <path d="M-90 -55 L0 10 L90 -55" fill="none" {...O} />
    <rect x={-60} y={10} width={120} height={20} fill={STAMP} opacity={0.85} />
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

/* ------------------------------------------------------------------ scenes */
// Frame 1: the compact under a red reticle; a flicker of the code on the mirror.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const tilt = t > 3.4 && t < 4.6 ? 1 : t > 0.2 && t < 0.6 ? 0.6 : 0;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #19" at={-1}>
          <Vanity />
          <Compact x={380} y={300} s={1.05} tilt={tilt} />
          <Crosshair x={380} y={260} r={130} />
          {f / FPS > 1.5 && <Ruler x={170} y={530} label="6 CM ACROSS" />}
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.5} />
        <Redacted text="SIZE: 6 CM" x={130} y={1570} at={1.5} />
        <Redacted text="HIDES: A SECRET CODE" x={130} y={1650} at={3.4} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="glitch" at={0.2} volume={0.4} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="tick" at={1.5} />
      <Sfx name="glitch" at={3.4} volume={0.4} />
    </>
  );
};

// Officers send and receive coded messages.
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x1 = tween(f, [0.1, 1.6], [-150, 250]);
  const x2 = tween(f, [1.4, 2.9], [910, 510]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="SECRET MESSAGES" rot={2}>
          <rect width={760} height={600} fill="#1d2433" />
          <rect y={380} width={760} height={220} fill="#2b2420" />
          <Envelope x={x1} y={300} r={-8} />
          <Envelope x={x2} y={300} r={8} />
          <text x={380} y={150} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#ffd23f" opacity={pop(f, 0.9, 0.3)}>
            SEND
          </text>
          <text x={380} y={220} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#ffd23f" opacity={pop(f, 2.2, 0.3)}>
            RECEIVE
          </text>
        </Polaroid>
        <Redacted text="METHOD: CLANDESTINE" x={130} y={1600} at={1.2} />
      </FileScene>
      <Sfx name="whoosh" at={0.1} volume={0.5} />
      <Sfx name="pop" at={0.9} />
      <Sfx name="whoosh" at={1.4} volume={0.5} />
      <Sfx name="pop" at={2.2} />
    </>
  );
};

// What a code is: groups of symbols = words.
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const rows: [string, string][] = [
    ["7 4 1 9", "MEET"],
    ["K Q R 2", "TONIGHT"],
    ["0 8 3 6", "BRIDGE"],
  ];
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="WHAT IS A CODE?" rot={-1}>
          <rect width={760} height={600} fill="#f4ecd6" />
          {rows.map(([c, w], i) => {
            const a = 0.4 + i * 1.1;
            return (
              <g key={i} opacity={pop(f, a, 0.3)}>
                <text x={120} y={180 + i * 130} fontFamily="Share Tech Mono" fontSize={52} fill="#1c1a17">
                  {c}
                </text>
                <text x={420} y={180 + i * 130} fontFamily="Bebas Neue" fontSize={44} fill={STAMP}>
                  = {w}
                </text>
              </g>
            );
          })}
        </Polaroid>
        <Redacted text="SYMBOLS = WORDS" x={130} y={1570} at={0.6} />
        <Redacted text="FOR: BREVITY OR SECURITY" x={130} y={1650} at={3.0} size={40} />
      </FileScene>
      <Sfx name="tick" at={0.4} />
      <Sfx name="tick" at={1.5} />
      <Sfx name="tick" at={2.6} />
    </>
  );
};

// Second hook (~0:16): not in the case — in the mirror.
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [1.2, 3.6], [1, 1.7], (t) => t * t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE REAL TRICK" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <g opacity={1 - pop(f, 0.8, 0.3) * 0.5}>
            <text x={160} y={540} fontFamily="Bebas Neue" fontSize={60} fill="#ffd23f" opacity={pop(f, 0.2, 0.3)}>
              CASE?
            </text>
          </g>
          <g transform={`translate(380 260) scale(${z}) translate(-380 -260)`}>
            <Compact x={380} y={300} s={0.95} />
          </g>
        </Polaroid>
        <RubberStamp text="THE MIRROR" x={540} y={1610} rot={-6} at={1.2} size={84} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="pop" at={0.2} />
      <Sfx name="bass-hit" at={1.2} />
    </>
  );
};

// At a normal angle: just a compact.
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sway = Math.sin(f / 12) * 2;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="NORMAL ANGLE" rot={-2}>
          <Vanity />
          <g transform={`rotate(${sway} 380 300)`}>
            <Compact x={380} y={300} s={1.05} tilt={0} />
          </g>
        </Polaroid>
        <RubberStamp text="NOTHING TO SEE" x={540} y={1610} rot={5} at={0.8} size={62} color="#2a6b3a" />
      </FileScene>
      <Sfx name="pop" at={0.8} />
    </>
  );
};

// Payoff: tilt to the right angle — code revealed.
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const tilt = tween(f, [0.8, 2.4], [0, 1], (t) => t * t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="TILT IT" rot={1}>
          <Vanity />
          <Compact x={380} y={300} s={1.05} tilt={tilt} />
        </Polaroid>
        <RubberStamp text="CODE REVEALED" x={540} y={1610} rot={-5} at={2.5} size={70} />
      </FileScene>
      <Sfx name="slide-up" at={0.8} volume={0.5} />
      <Sfx name="scan" at={1.2} volume={0.4} />
      <Sfx name="ding" at={2.5} volume={0.6} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 019: CLOSED" rot={2}>
          <Vanity />
          <Compact x={380} y={300} s={1.0} tilt={1} />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 4.8, voAt: 0.1, C: S1 },
  { id: "s2", min: 3.2, voAt: 0.15, C: S2 },
  { id: "s3", min: 4.0, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.8, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.0, voAt: 0.15, C: S5 },
  { id: "s6", min: 4.0, voAt: 0.1, C: S6 },
  { id: "s7", min: 5.0, voAt: 0.2, C: S7 },
];

export const fact019CompactScenes = scenes;
export const Fact019Compact: React.FC = () => <Movie movie="fact-019-compact" look="spy" scenes={scenes} musicVolume={0.16} />;
