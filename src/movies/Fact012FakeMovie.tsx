/* Spy Facts #12 — the "Canadian Six" rescue: the CIA's fake movie "Argo" (1979-1980).
 * Pick: an operation story (exfiltration), not a gadget.
 * Source: cia.gov/legacy/museum/exhibit/rescue-of-the-canadian-six-n-a-classic-case-of-deception/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 012", year: "1979-1980", title: "THE FAKE MOVIE" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Sky: React.FC<{ dawn?: boolean }> = ({ dawn = false }) => (
  <g>
    <rect width={760} height={600} fill={dawn ? "#f0a46a" : "#141c30"} />
    <rect y={300} width={760} height={300} fill={dawn ? "#f6c48d" : "#1c2640"} opacity={0.7} />
  </g>
);

/** Six simple silhouettes in a row */
const Six: React.FC<{ x: number; y: number; s?: number; at?: number; color?: string }> = ({ x, y, s = 1, at = -1, color = "#0e1118" }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 6 }, (_, i) => {
        const p = at < 0 ? 1 : pop(f, at + i * 0.12, 0.3);
        return (
          <g key={i} transform={`translate(${i * 70} 0) scale(${p})`}>
            <circle cx={0} cy={-120} r={22} fill={color} />
            <path d="M-30 -92 Q0 -104 30 -92 L36 0 L-36 0 Z" fill={color} />
          </g>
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

const Plane: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-150 0 Q-150 -22 -110 -24 L120 -24 Q160 -20 170 0 Q160 20 120 22 L-110 22 Q-150 22 -150 0 Z" fill="#e8ecf2" {...O} />
    <path d="M-20 -10 L-70 -110 L-30 -110 L40 -10 Z" fill="#c9d0da" {...O} />
    <path d="M-20 10 L-60 90 L-25 90 L35 10 Z" fill="#c9d0da" {...O} />
    <path d="M-120 -20 L-150 -80 L-125 -80 L-95 -22 Z" fill="#c9d0da" {...O} />
    {Array.from({ length: 6 }, (_, i) => (
      <circle key={i} cx={-60 + i * 30} cy={-4} r={6} fill="#5a6b86" />
    ))}
  </g>
);

/** Clapperboard with a title */
const Clapper: React.FC<{ x: number; y: number; s?: number; open?: number; title?: string }> = ({ x, y, s = 1, open = 0, title = "ARGO" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(-160 -90) rotate(${-open * 22})`}>
      <rect x={0} y={-50} width={320} height={50} fill="#111" {...O} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${20 + i * 64} -50 L${54 + i * 64} -50 L${34 + i * 64} 0 L${0 + i * 64} 0 Z`} fill="#f2f2f2" />
      ))}
    </g>
    <rect x={-160} y={-90} width={320} height={200} fill="#111" {...O} />
    <text x={0} y={-10} textAnchor="middle" fontFamily="Bebas Neue" fontSize={90} fill="#f2f2f2" letterSpacing={8}>
      {title}
    </text>
    <line x1={-140} y1={20} x2={140} y2={20} stroke="#f2f2f2" strokeWidth={3} />
    <text x={-130} y={70} fontFamily="Share Tech Mono" fontSize={26} fill="#f2f2f2">
      SCENE 1  TAKE 1
    </text>
  </g>
);

/** Generic embassy building with a crowd at the gate */
const Embassy: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <rect width={760} height={600} fill="#9fb6c9" />
      <rect x={130} y={150} width={500} height={300} fill="#e7e1d2" {...O} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 6 }, (_, c) => <rect key={`${r}-${c}`} x={160 + c * 78} y={175 + r * 62} width={44} height={40} fill="#5a6b86" stroke="#0b0b0b" strokeWidth={3} />),
      )}
      <rect x={0} y={450} width={760} height={150} fill="#7d7a73" />
      {/* fence */}
      {Array.from({ length: 26 }, (_, i) => (
        <line key={i} x1={i * 30} y1={430} x2={i * 30} y2={520} stroke="#222" strokeWidth={5} />
      ))}
      <line x1={0} y1={440} x2={760} y2={440} stroke="#222" strokeWidth={6} />
      {/* crowd */}
      {Array.from({ length: 12 }, (_, i) => {
        const bob = Math.sin(f / 4 + i) * 6;
        return (
          <g key={i} transform={`translate(${30 + i * 62} ${560 + bob})`}>
            <circle cy={-60} r={16} fill="#2a2420" />
            <rect x={-20} y={-44} width={40} height={60} rx={10} fill={i % 2 ? "#3c3a40" : "#4a3a30"} />
            {i % 3 === 0 && <line x1={14} y1={-40} x2={30} y2={-90 - bob} stroke="#2a2420" strokeWidth={6} />}
          </g>
        );
      })}
    </g>
  );
};

const Counter: React.FC<{ n: number; label: string; x?: number; y?: number }> = ({ n, label, x = 560, y = 40 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={180} height={86} rx={8} fill="rgba(2,10,20,0.85)" stroke={STAMP} strokeWidth={3} />
    <text x={90} y={52} textAnchor="middle" fontFamily="Bebas Neue" fontSize={58} fill={STAMP}>
      {n}
    </text>
    <text x={90} y={78} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={18} fill="#f2f2f2">
      {label}
    </text>
  </g>
);

/** A house window with figures hiding behind a curtain */
const SafeHouse: React.FC = () => {
  const f = useCurrentFrame();
  const curtain = tween(f, [1.4, 2.2], [0, 1]);
  return (
    <g>
      <rect width={760} height={600} fill="#1a2238" />
      <rect x={90} y={80} width={580} height={420} fill="#e3d6bd" {...O} />
      <rect x={140} y={130} width={480} height={300} fill="#ffcf73" {...O} />
      <Six x={205} y={420} s={0.9} at={0.2} />
      {/* curtain closes */}
      <rect x={140} y={130} width={240 * curtain} height={300} fill="#8a2d2d" />
      <rect x={620 - 240 * curtain} y={130} width={240 * curtain} height={300} fill="#8a2d2d" />
      <line x1={380} y1={130} x2={380} y2={430} stroke="#0b0b0b" strokeWidth={5} />
      {/* maple leaf plaque */}
      <g transform="translate(380 470)">
        <rect x={-60} y={-22} width={120} height={44} fill="#fff" stroke="#0b0b0b" strokeWidth={3} />
        <path d="M0 -16 L5 -6 L14 -10 L10 2 L18 4 L4 10 L4 18 L-4 18 L-4 10 L-18 4 L-10 2 L-14 -10 L-5 -6 Z" fill={STAMP} />
      </g>
    </g>
  );
};

const Poster: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-210} width={300} height={420} fill="#1b1036" {...O} />
    {/* planet + stars */}
    <circle cx={60} cy={-90} r={70} fill="#e2763a" />
    <ellipse cx={60} cy={-90} rx={110} ry={20} fill="none" stroke="#f5c27a" strokeWidth={6} />
    {Array.from({ length: 14 }, (_, i) => (
      <circle key={i} cx={-130 + ((i * 53) % 260)} cy={-190 + ((i * 37) % 170)} r={3} fill="#fff" />
    ))}
    <text x={0} y={70} textAnchor="middle" fontFamily="Bebas Neue" fontSize={110} fill="#ffd23f" letterSpacing={10}>
      ARGO
    </text>
    <text x={0} y={120} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={20} fill="#f2f2f2">
      A COSMIC CONFLAGRATION
    </text>
    <text x={0} y={180} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={18} fill="#b9a8ff">
      STUDIO SIX PRODUCTIONS
    </text>
  </g>
);

const Passport: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={-85} width={120} height={170} rx={8} fill="#7a1420" {...O} />
    <path d="M0 -40 L6 -28 L17 -33 L12 -18 L22 -16 L5 -8 L5 4 L-5 4 L-5 -8 L-22 -16 L-12 -18 L-17 -33 L-6 -28 Z" fill="#e9c46a" />
    <text x={0} y={40} textAnchor="middle" fontFamily="Bebas Neue" fontSize={30} fill="#e9c46a" letterSpacing={3}>
      CANADA
    </text>
    <text x={0} y={66} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={14} fill="#e9c46a">
      PASSPORT
    </text>
  </g>
);

const Disguise: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* glasses */}
    <circle cx={-50} cy={0} r={36} fill="#9ad1ff" fillOpacity={0.4} {...O} />
    <circle cx={50} cy={0} r={36} fill="#9ad1ff" fillOpacity={0.4} {...O} />
    <path d="M-14 0 Q0 -12 14 0" fill="none" stroke="#0b0b0b" strokeWidth={5} />
    {/* moustache */}
    <path d="M-70 70 Q-35 40 0 62 Q35 40 70 70 Q35 64 0 76 Q-35 64 -70 70 Z" fill="#3b2516" {...O} />
    {/* gold chain + medallion (from the page) */}
    <path d="M-60 110 Q0 170 60 110" fill="none" stroke="#e9c46a" strokeWidth={6} />
    <circle cx={0} cy={150} r={16} fill="#e9c46a" stroke="#0b0b0b" strokeWidth={3} />
  </g>
);

const Airport: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#2b3446" />
    <rect y={380} width={760} height={220} fill="#55606f" />
    <rect x={40} y={60} width={680} height={110} fill="#0d0f13" {...O} />
    <text x={70} y={110} fontFamily="Share Tech Mono" fontSize={34} fill="#ffd23f">
      DEPARTURES
    </text>
    <text x={70} y={150} fontFamily="Share Tech Mono" fontSize={30} fill="#ffd23f">
      ZURICH ....... EARLY MORNING
    </text>
    {/* desk */}
    <rect x={480} y={300} width={220} height={120} fill="#7b5a3a" {...O} />
    <text x={590} y={290} textAnchor="middle" fontFamily="Bebas Neue" fontSize={36} fill="#f2f2f2">
      PASSPORT CONTROL
    </text>
  </g>
);

/* ------------------------------------------------------------------ scenes */
// Frame 1: six hidden figures under a reticle, a plane overhead.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const px = tween(f, [0, 6], [-160, 900], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #12" at={-1}>
          <Sky />
          <Plane x={px} y={120} s={0.6} rot={-6} />
          <rect y={430} width={760} height={170} fill="#0b0f1a" />
          <Six x={205} y={470} s={0.95} />
          <Crosshair x={380} y={400} r={170} />
        </Polaroid>
        <RubberStamp text="1 SHOT" x={800} y={470} rot={8} at={0.5} />
        <Redacted text="TRAPPED: 6 AMERICANS" x={130} y={1570} at={1.6} />
        <Redacted text="COVER: A MOVIE?" x={130} y={1650} at={3.8} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="heartbeat" at={0.3} volume={0.6} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="whoosh" at={2.5} volume={0.5} />
      <Sfx name="record-scratch" at={3.8} volume={0.4} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const n = Math.min(66, Math.floor(tween(f, [1.2, 3.2], [0, 66])));
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="TEHRAN, 4 NOV 1979" rot={2}>
          <Embassy />
          {f / FPS > 1.2 && <Counter n={n} label="HOSTAGES" />}
        </Polaroid>
        <RubberStamp text="66 HOSTAGES" x={540} y={1610} rot={-5} at={3.2} size={80} />
      </FileScene>
      <Sfx name="alarm" at={0.2} volume={0.35} />
      <Sfx name="tick" at={1.2} />
      <Sfx name="bass-hit" at={3.2} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE HIDING PLACE" rot={-1}>
        <SafeHouse />
      </Polaroid>
      <Redacted text="HIDING WITH: CANADIANS" x={130} y={1570} at={1.0} size={40} />
      <Redacted text="ESCAPED: 6" x={130} y={1650} at={2.0} size={40} />
    </FileScene>
    <Sfx name="whoosh" at={0.1} volume={0.5} />
    <Sfx name="slide-down" at={1.4} volume={0.5} />
  </>
);

// Second hook (~0:14): the cover story
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const open = f / FPS < 1.6 ? tween(f, [0.2, 0.6], [0, 1]) : tween(f, [1.6, 1.75], [1, 0]);
  const z = tween(f, [0, 3], [1.0, 1.15]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE COVER STORY" rot={1}>
          <rect width={760} height={600} fill="#2a1a3a" />
          <g transform={`translate(380 320) scale(${z})`}>
            <Clapper x={0} y={0} s={1.2} open={open} title="???" />
          </g>
        </Polaroid>
        <RubberStamp text="A HOLLYWOOD MOVIE" x={540} y={1610} rot={-5} at={1.75} size={66} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="click" at={1.75} />
      <Sfx name="bass-hit" at={1.75} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="STUDIO SIX PRODUCTIONS" rot={-2}>
          <rect width={760} height={600} fill="#3a2a1a" />
          <g transform={`translate(0 0) scale(1)`} opacity={pop(f, 0.1, 0.35)}>
            <Clapper x={190} y={330} s={0.8} title="ARGO" />
          </g>
          <g opacity={pop(f, 1.2, 0.35)}>
            <Poster x={540} y={300} s={pop(f, 1.2, 0.35) * 0.95} rot={4} />
          </g>
        </Polaroid>
        <Redacted text="FILM: ARGO (SCI-FI)" x={130} y={1570} at={1.2} size={40} />
        <Redacted text="ADS: YES. MOVIE: NEVER" x={130} y={1650} at={2.6} size={40} />
      </FileScene>
      <Sfx name="pop" at={0.1} />
      <Sfx name="pop" at={1.2} />
      <Sfx name="twinkle" at={2.6} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE KIT" rot={1}>
          <rect width={760} height={600} fill="#24324a" />
          {Array.from({ length: 3 }, (_, i) => (
            <Passport key={i} x={100 + i * 120} y={310 + i * 12} s={pop(f, 0.1 + i * 0.15, 0.3)} rot={-10 + i * 8} />
          ))}
          <g opacity={pop(f, 1.6, 0.35)}>
            <Disguise x={590} y={250} s={1.0} />
          </g>
        </Polaroid>
        <RubberStamp text="CANADIAN PASSPORTS" x={540} y={1610} rot={-5} at={0.5} size={58} />
      </FileScene>
      <Sfx name="pop" at={0.1} />
      <Sfx name="pop" at={0.25} />
      <Sfx name="pop" at={0.4} />
      <Sfx name="whoosh" at={1.6} volume={0.5} />
    </>
  );
};

// Payoff (~0:30): through the airport and out.
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const walk = tween(f, [0.3, 3.0], [-420, 140]);
  const fly = tween(f, [3.6, 5.8], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="MEHRABAD AIRPORT" rot={-1}>
          {t < 3.6 ? (
            <>
              <Airport />
              <Six x={walk} y={520} s={0.75} color="#e9c46a" />
            </>
          ) : (
            <>
              <Sky dawn />
              <Plane x={-120 + fly * 1000} y={460 - fly * 330} s={0.75} rot={-16} />
              <text x={380} y={560} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#2b1a10">
                NEXT STOP: ZURICH
              </text>
            </>
          )}
        </Polaroid>
        <RubberStamp text="CLEARED" x={800} y={470} rot={8} at={3.0} />
        <Redacted text="FLIGHT: EARLY MORNING" x={130} y={1570} at={0.4} size={40} />
        <Redacted text="DESTINATION: ZURICH" x={130} y={1650} at={3.8} size={40} />
      </FileScene>
      <Sfx name="tick" at={0.4} />
      <Sfx name="beep" at={3.0} />
      <Sfx name="whoosh" at={3.6} volume={0.7} />
      <Sfx name="ding" at={5.0} volume={0.5} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 012: CLOSED" rot={2}>
          <rect width={760} height={600} fill="#1b1036" />
          <Poster x={380} y={300} s={1.1} rot={-3} />
        </Polaroid>
        <RubberStamp text="SECRET UNTIL 1997" x={780} y={470} rot={8} at={0.3} size={44} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 3.5, voAt: 0.1, C: S1 },
  { id: "s2", min: 3.5, voAt: 0.1, C: S2 },
  { id: "s3", min: 3.0, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.5, voAt: 0.1, C: S5 },
  { id: "s6", min: 3.0, voAt: 0.1, C: S6 },
  { id: "s7", min: 5.2, voAt: 0.1, C: S7 },
  { id: "s8", min: 5.0, voAt: 0.15, C: S8 },
];

export const fact012Scenes = scenes;
export const Fact012FakeMovie: React.FC = () => <Movie movie="fact-012-fakemovie" look="spy" scenes={scenes} musicVolume={0.16} />;
