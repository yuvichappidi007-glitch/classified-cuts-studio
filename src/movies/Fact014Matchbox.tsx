/* Spy Facts #14 — the OSS "matchbox" camera (Eastman Kodak, WWII).
 * Source: cia.gov/legacy/museum/artifact/matchbox-camera/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 014", year: "WWII", title: "THE MATCHBOX CAMERA" };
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

/** Matchbox seen at a 3/4 angle. Center at (x,y). label: text on the top; lens: show the lens hole on the front face. */
const Matchbox: React.FC<{ x: number; y: number; s?: number; label?: string; lens?: boolean; rot?: number; open?: number; labelColor?: string }> = ({
  x,
  y,
  s = 1,
  label = "MATCHES",
  lens = true,
  rot = 0,
  open = 0,
  labelColor = "#c8102e",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* top face */}
    <path d="M-150 -60 L110 -60 L160 -100 L-100 -100 Z" fill="#c9a26a" {...O} />
    {/* front face */}
    <rect x={-150} y={-60} width={260} height={110} fill="#b58a52" {...O} />
    {/* side face */}
    <path d="M110 -60 L160 -100 L160 10 L110 50 Z" fill="#8f6a3c" {...O} />
    {/* striker strip on side */}
    <path d="M122 -50 L150 -72 L150 0 L122 22 Z" fill="#4a2e1a" />
    {/* label on front */}
    <rect x={-130} y={-46} width={220} height={82} fill="#f3e6c4" stroke="#0b0b0b" strokeWidth={3} />
    <rect x={-122} y={-38} width={204} height={66} fill="none" stroke={labelColor} strokeWidth={4} />
    <text x={-20} y={8} textAnchor="middle" fontFamily="Bebas Neue" fontSize={label.length > 9 ? 34 : 42} fill={labelColor}>
      {label}
    </text>
    {/* tray sliding out to the left */}
    {open > 0 && (
      <g transform={`translate(${-open * 120} 0)`}>
        <rect x={-150} y={-56} width={40} height={102} fill="#e2c48e" {...O} />
      </g>
    )}
    {/* lens on the side face */}
    {lens && (
      <g>
        <ellipse cx={136} cy={-20} rx={12} ry={16} fill="#0b0b0b" />
        <ellipse cx={133} cy={-24} rx={4} ry={5} fill="#7fd3ff" />
      </g>
    )}
  </g>
);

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

const Flash: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const t = f / FPS - at;
  if (t < 0 || t > 0.3) return null;
  return <rect width={760} height={600} fill="#fff" opacity={1 - t / 0.3} />;
};

/** A hand seen from the side, palm cupping. (x,y) = palm center */
const Hand: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-260 60 L-120 40 Q-60 30 -20 50 L40 60 Q70 66 66 84 Q60 100 30 96 L-10 92 L-30 110 L-260 130 Z" fill="#d9a77a" {...O} />
    <path d="M-40 52 Q-20 20 20 18 Q40 18 38 34" fill="#d9a77a" {...O} />
  </g>
);

const Factory: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#6a7d8f" />
    <rect y={420} width={760} height={180} fill="#3a4450" />
    <path d="M60 420 L60 240 L160 300 L160 240 L260 300 L260 240 L360 300 L360 420 Z" fill="#4c5966" {...O} />
    <rect x={420} y={180} width={50} height={240} fill="#4c5966" {...O} />
    <rect x={500} y={260} width={180} height={160} fill="#55626f" {...O} />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={520 + i * 55} y={290} width={35} height={40} fill="#ffd27a" stroke="#0b0b0b" strokeWidth={3} />
    ))}
  </g>
);

const Soldier: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-45 0 Q-45 -70 0 -70 Q45 -70 45 0 L50 120 L-50 120 Z" fill="#5a5f3a" {...O} />
    <circle cx={0} cy={-100} r={32} fill="#c99a70" {...O} />
    <path d="M-40 -110 Q0 -160 40 -110 L46 -100 L-46 -100 Z" fill="#4a4f2c" {...O} />
  </g>
);

/* ------------------------------------------------------------------ scenes */
// Frame 1: the matchbox under a red reticle, lens glinting.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 7], [1, 1.12], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #14" at={-1}>
          <Velvet />
          <g transform={`translate(380 300) scale(${z}) translate(-380 -300)`}>
            <Matchbox x={370} y={330} s={1.3} rot={-4} />
          </g>
          <Crosshair x={380} y={300} r={180} />
          <Flash at={5.2} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.5} />
        <Redacted text="SIZE: 6 CM" x={130} y={1570} at={2.0} />
        <Redacted text="WAR: WORLD WAR II" x={130} y={1650} at={4.2} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="scan" at={0.15} volume={0.4} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="tick" at={2.0} />
      <Sfx name="tick" at={4.2} />
      <Sfx name="click" at={5.2} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const bx = tween(f, [1.6, 3.0], [-200, 380]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="BUILT BY KODAK" rot={2}>
          <Factory />
          <Matchbox x={bx} y={500} s={0.55} />
          <text x={380} y={100} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#ffd23f" opacity={pop(f, 0.4, 0.3)}>
            EASTMAN KODAK
          </text>
        </Polaroid>
        <Redacted text="MADE FOR: THE OSS" x={130} y={1570} at={2.4} size={42} />
        <RubberStamp text="FOR THE OSS" x={760} y={1690} rot={-6} at={3.6} size={60} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="pop" at={0.4} />
      <Sfx name="slide-up" at={1.6} volume={0.5} />
      <Sfx name="bass-hit" at={3.6} />
    </>
  );
};

const LABELS = [
  { t: "ALLUMETTES", c: "#1f4fa8" },
  { t: "ZÜNDHÖLZER", c: "#2d7a3a" },
  { t: "FIAMMIFERI", c: "#c8102e" },
];

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const i = Math.min(LABELS.length - 1, Math.floor(Math.max(0, t - 0.6) / 1.2));
  const L = LABELS[i];
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="CHANGE THE LABEL" rot={-1}>
          <Velvet color="#1d2433" />
          <Matchbox x={360} y={330} s={1.4} label={t < 0.6 ? "MATCHES" : L.t} labelColor={t < 0.6 ? "#c8102e" : L.c} />
        </Polaroid>
        <Redacted text="DISGUISE: LOCAL LABEL" x={130} y={1570} at={0.8} size={42} />
      </FileScene>
      <Sfx name="slide-up" at={0.6} volume={0.5} />
      <Sfx name="slide-up" at={1.8} volume={0.5} />
      <Sfx name="slide-up" at={3.0} volume={0.5} />
    </>
  );
};

// Second hook (~0:19)
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="NO VIEWFINDER?" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <Matchbox x={330} y={330} s={1.2} />
          {[0, 1, 2].map((i) => (
            <text key={i} x={560 + i * 55} y={190 - i * 30} fontFamily="Bebas Neue" fontSize={100} fill="#ffd23f" opacity={pop(f, 0.2 + i * 0.25, 0.3)}>
              ?
            </text>
          ))}
        </Polaroid>
        <RubberStamp text="HOW?" x={540} y={1610} rot={-6} at={0.9} size={96} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="pop" at={0.2} />
      <Sfx name="pop" at={0.45} />
      <Sfx name="bass-hit" at={0.9} />
    </>
  );
};

// Payoff (~0:21): operated by feel, 16 mm film
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const film = tween(f, [1.8, 3.4], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="OPERATED BY FEEL" rot={-2}>
          <rect width={760} height={600} fill="#081822" />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={0} y1={i * 60} x2={760} y2={i * 60} stroke="#38f2ff" strokeOpacity={0.08} strokeWidth={2} />
          ))}
          <Matchbox x={360} y={250} s={1.05} />
          <Hand x={300} y={235} s={1.1} />
          {/* 16mm film strip */}
          <g transform={`translate(${760 - film * 700} 470)`}>
            <rect x={0} y={0} width={700} height={70} fill="#1b1b1b" stroke="#ffd23f" strokeWidth={3} />
            {Array.from({ length: 22 }, (_, i) => (
              <rect key={i} x={10 + i * 32} y={6} width={14} height={10} fill="#ffd23f" opacity={0.8} />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={20 + i * 115} y={22} width={90} height={40} fill="#3a4a5a" stroke="#ffd23f" strokeWidth={2} />
            ))}
          </g>
          {f / FPS > 3.0 && (
            <text x={380} y={445} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={34} fill="#ffd23f">
              16 MM FILM
            </text>
          )}
        </Polaroid>
        <RubberStamp text="BY FEEL" x={540} y={1610} rot={6} at={0.3} size={84} />
      </FileScene>
      <Sfx name="bass-hit" at={0.3} />
      <Sfx name="click" at={1.0} />
      <Sfx name="slide-up" at={1.8} volume={0.5} />
      <Sfx name="ding" at={3.0} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="BEHIND THE LINES" rot={1}>
          <rect width={760} height={600} fill="#2b3240" />
          <rect y={420} width={760} height={180} fill="#3d3a2a" />
          {/* target: a bridge */}
          <path d="M380 300 Q520 200 700 300" fill="none" stroke="#1c1c1c" strokeWidth={14} />
          {[420, 480, 540, 600, 660].map((x) => (
            <line key={x} x1={x} y1={300} x2={x} y2={420} stroke="#1c1c1c" strokeWidth={10} />
          ))}
          <Soldier x={600} y={300} s={0.7} flip />
          <Matchbox x={160} y={380} s={0.6} rot={-8} />
          <Flash at={1.4} />
          <Flash at={3.0} />
        </Polaroid>
        <Redacted text="USE: TARGET RECORDING" x={130} y={1570} at={1.2} size={40} />
        <Redacted text="USE: PROPAGANDA PHOTOS" x={130} y={1650} at={3.0} size={40} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="click" at={1.4} />
      <Sfx name="click" at={3.0} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 014: CLOSED" rot={2}>
          <Velvet />
          <Matchbox x={370} y={330} s={1.3} rot={-4} />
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
  { id: "s4", min: 2.6, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.8, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.5, voAt: 0.15, C: S6 },
  { id: "s7", min: 5.0, voAt: 0.2, C: S7 },
];

export const fact014MatchboxScenes = scenes;
export const Fact014Matchbox: React.FC = () => <Movie movie="fact-014-matchbox" look="spy" scenes={scenes} musicVolume={0.16} />;
