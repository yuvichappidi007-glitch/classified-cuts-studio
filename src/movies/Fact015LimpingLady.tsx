/* Spy Facts #15 — Virginia Hall, "The Limping Lady" (WWII, SOE/OSS).
 * Pick: an operation/mission story (a person's wartime missions), not a gadget.
 * Source: cia.gov/stories/story/virginia-hall-the-courage-and-daring-of-the-limping-lady/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";
import { Person } from "../spy/art";

const H = { file: "SPY FILE 015", year: "WWII", title: "THE LIMPING LADY" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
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

/** Our agent: long coat, hair in a bun, no hat. */
const Agent: React.FC<{ x: number; y: number; s?: number; walk?: number; coat?: string; flip?: boolean }> = ({
  x,
  y,
  s = 0.6,
  walk = 0,
  coat = "#7a5c3e",
  flip = false,
}) => <Person x={x} y={y} s={s} walk={walk} hat="none" hair="bun" coat={coat} shades={false} rim="#f2d39a" flip={flip} />;

/** Simple wooden prosthetic leg */
const WoodenLeg: React.FC<{ x: number; y: number; s?: number; rot?: number; label?: string }> = ({ x, y, s = 1, rot = 0, label }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-40 -200 Q0 -220 40 -200 L30 -40 L-30 -40 Z" fill="#b5834f" {...O} />
    <path d="M-20 -170 Q0 -160 20 -170 M-24 -120 Q0 -110 24 -120 M-26 -80 Q0 -70 26 -80" fill="none" stroke="#6b4a2a" strokeWidth={4} />
    <rect x={-16} y={-40} width={32} height={150} fill="#9a6d3e" {...O} />
    <path d="M-30 110 L50 110 Q60 130 40 140 L-30 140 Z" fill="#5a3a20" {...O} />
    <rect x={-48} y={-214} width={96} height={18} rx={6} fill="#3a2a1a" {...O} />
    {label && (
      <g transform="translate(70 -120) rotate(8)">
        <rect x={0} y={-24} width={170} height={48} fill="#f6efd8" stroke="#0b0b0b" strokeWidth={3} />
        <line x1={-30} y1={0} x2={0} y2={0} stroke="#0b0b0b" strokeWidth={3} />
        <text x={85} y={12} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#1c1a17">
          {label}
        </text>
      </g>
    )}
  </g>
);

/** Rough outline of France with network dots */
const FranceMap: React.FC<{ net?: number }> = ({ net = 0 }) => {
  const pts = [
    [330, 150],
    [430, 190],
    [270, 260],
    [400, 300],
    [500, 280],
    [320, 380],
    [450, 420],
    [380, 470],
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
    [5, 6],
    [6, 7],
    [4, 6],
  ];
  const shown = Math.floor(net * links.length);
  return (
    <g>
      <rect width={760} height={600} fill="#a9c7d8" />
      <path
        d="M300 90 L420 110 L520 170 L560 260 L540 330 L560 420 L480 520 L360 540 L260 500 L230 430 L200 330 L170 260 L230 200 L260 130 Z"
        fill="#e7dcbc"
        {...O}
      />
      {links.slice(0, shown).map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={STAMP} strokeWidth={5} strokeDasharray="10 8" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i < shown + 1 ? 12 : 6} fill={i < shown + 1 ? STAMP : "#7a6a50"} stroke="#0b0b0b" strokeWidth={3} />
      ))}
    </g>
  );
};

const PressCard: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-95} width={300} height={190} rx={10} fill="#f6efd8" {...O} />
    <rect x={-150} y={-95} width={300} height={50} rx={10} fill="#1c3a6b" {...O} />
    <text x={0} y={-58} textAnchor="middle" fontFamily="Bebas Neue" fontSize={42} fill="#f6efd8" letterSpacing={8}>
      PRESS
    </text>
    <rect x={-130} y={-30} width={90} height={110} fill="#c8b48e" stroke="#0b0b0b" strokeWidth={3} />
    <circle cx={-85} cy={5} r={22} fill="#7a5c3e" />
    <path d="M-120 75 Q-85 30 -50 75 Z" fill="#7a5c3e" />
    <text x={-20} y={0} fontFamily="Share Tech Mono" fontSize={22} fill="#1c1a17">
      AMERICAN
    </text>
    <text x={-20} y={32} fontFamily="Share Tech Mono" fontSize={22} fill="#1c1a17">
      JOURNALIST
    </text>
    <line x1={-20} y1={60} x2={130} y2={60} stroke="#1c1a17" strokeWidth={2} />
  </g>
);

const Mountains: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g>
    <rect width={760} height={600} fill={night ? "#1b2440" : "#9fc0d8"} />
    <path d="M0 520 L120 260 L220 400 L330 180 L450 380 L560 220 L680 400 L760 330 L760 600 L0 600 Z" fill={night ? "#36405e" : "#6f7f95"} {...O} />
    <path d="M90 325 L120 260 L150 325 Z M300 245 L330 180 L362 245 Z M530 285 L560 220 L592 285 Z" fill="#f4f7fb" />
    <path d="M0 560 Q380 470 760 540 L760 600 L0 600 Z" fill={night ? "#2a3350" : "#e8eef4"} />
  </g>
);

/** Hunched old woman disguise */
const OldWoman: React.FC<{ x: number; y: number; s?: number; walk?: number }> = ({ x, y, s = 1, walk = 0 }) => {
  const b = Math.sin(walk) * 4;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <line x1={70} y1={-150} x2={95} y2={0} stroke="#5a3a20" strokeWidth={8} />
      <path d="M-60 0 Q-70 -120 -30 -190 Q20 -210 60 -170 Q80 -100 70 0 Z" fill="#5b5a6e" {...O} />
      <path d="M-40 -190 Q10 -240 60 -175 Q20 -150 -40 -190 Z" fill="#7d6b8a" {...O} />
      <circle cx={30} cy={-210} r={30} fill="#d8b49a" {...O} />
      <path d="M0 -225 Q30 -270 62 -222 Q55 -200 30 -205 Q10 -200 0 -225 Z" fill="#cfcfcf" {...O} />
      <circle cx={42} cy={-208} r={4} fill="#0b0b0b" />
      <path d="M60 -120 Q80 -100 75 -80" fill="none" stroke="#0b0b0b" strokeWidth={5} />
    </g>
  );
};

const Medal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -170 L40 -170 L30 -60 L-30 -60 Z" fill="#1c3a6b" {...O} />
    <path d="M-12 -170 L12 -170 L8 -60 L-8 -60 Z" fill={STAMP} />
    <path d="M0 -60 L22 -30 L60 -30 L30 -5 L42 35 L0 12 L-42 35 L-30 -5 L-60 -30 L-22 -30 Z" fill="#c9a24a" {...O} />
    <circle cx={0} cy={-5} r={18} fill="#e9c46a" stroke="#0b0b0b" strokeWidth={3} />
  </g>
);

const Counter: React.FC<{ n: number; label: string; x?: number; y?: number }> = ({ n, label, x = 520, y = 40 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width={220} height={86} rx={8} fill="rgba(2,10,20,0.85)" stroke={STAMP} strokeWidth={3} />
    <text x={110} y={52} textAnchor="middle" fontFamily="Bebas Neue" fontSize={58} fill={STAMP}>
      {n.toLocaleString("en-US")}+
    </text>
    <text x={110} y={78} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={18} fill="#f2f2f2">
      {label}
    </text>
  </g>
);

/* ------------------------------------------------------------------ scenes */
// Frame 1: our agent under a red reticle, WANTED.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 6], [1.0, 1.12]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #15" at={-1}>
          <rect width={760} height={600} fill="#2a2a33" />
          <rect y={470} width={760} height={130} fill="#1a1a20" />
          <g transform={`translate(380 560) scale(${z}) translate(-380 -560)`}>
            <Agent x={380} y={560} s={0.66} />
          </g>
          <Crosshair x={380} y={260} r={140} />
        </Polaroid>
        <RubberStamp text="WANTED" x={800} y={470} rot={8} at={0.4} />
        <Redacted text="SUSPECT: 1 ARTIFICIAL LEG" x={130} y={1570} at={1.4} size={40} />
        <Redacted text="HUNTED BY: THE GESTAPO" x={130} y={1650} at={3.2} size={40} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="heartbeat" at={0.3} volume={0.6} />
      <Sfx name="sting" at={0.4} volume={0.5} />
      <Sfx name="tick" at={1.4} />
      <Sfx name="record-scratch" at={3.2} volume={0.4} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="VIRGINIA HALL" rot={2}>
          <rect width={760} height={600} fill="#3a3326" />
          <g opacity={pop(f, 0.1, 0.4)}>
            <Agent x={230} y={560} s={0.62} coat="#5c6b4a" />
          </g>
          <g opacity={pop(f, 1.0, 0.35)}>
            <WoodenLeg x={520} y={380} s={pop(f, 1.0, 0.35) * 1.05} rot={-6} />
          </g>
        </Polaroid>
        <Redacted text="LEFT LEG: LOST (ACCIDENT)" x={130} y={1570} at={1.0} size={40} />
        <RubberStamp text="REJECTED" x={760} y={1650} rot={-6} at={3.0} size={60} />
      </FileScene>
      <Sfx name="whoosh" at={0.1} volume={0.5} />
      <Sfx name="pop" at={1.0} />
      <Sfx name="bass-hit" at={3.0} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE COVER" rot={-1}>
          <FranceMap net={0} />
          <g opacity={pop(f, 0.8, 0.35)}>
            <PressCard x={380} y={320} s={pop(f, 0.8, 0.35) * 1.15} rot={-5} />
          </g>
        </Polaroid>
        <Redacted text="WHERE: FRANCE" x={130} y={1570} at={0.4} size={40} />
        <Redacted text="COVER: AMERICAN JOURNALIST" x={130} y={1650} at={2.0} size={40} />
      </FileScene>
      <Sfx name="whoosh" at={0.1} volume={0.5} />
      <Sfx name="click" at={0.8} />
      <Sfx name="tick" at={2.0} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const net = tween(f, [0.2, 3.0], [0, 1]);
  const chute = tween(f, [0.6, 3.6], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE NETWORK" rot={1}>
          <FranceMap net={net} />
          {/* downed pilot under a parachute */}
          <g transform={`translate(${620} ${60 + chute * 220})`}>
            <path d="M-50 0 Q0 -60 50 0 Z" fill="#f2f2f2" {...O} />
            <line x1={-48} y1={0} x2={0} y2={60} stroke="#0b0b0b" strokeWidth={3} />
            <line x1={48} y1={0} x2={0} y2={60} stroke="#0b0b0b" strokeWidth={3} />
            <circle cx={0} cy={70} r={12} fill="#c98f74" stroke="#0b0b0b" strokeWidth={3} />
            <rect x={-10} y={80} width={20} height={30} fill="#4d5a3a" stroke="#0b0b0b" strokeWidth={3} />
          </g>
        </Polaroid>
        <Redacted text="RESCUED: DOWNED PILOTS" x={130} y={1570} at={1.4} size={40} />
        <RubberStamp text="MOST WANTED" x={760} y={1650} rot={-6} at={3.6} size={56} />
      </FileScene>
      <Sfx name="beep" at={0.6} />
      <Sfx name="beep" at={1.4} />
      <Sfx name="beep" at={2.2} />
      <Sfx name="alarm" at={3.6} volume={0.3} />
    </>
  );
};

// Second hook (~0:20): she escapes... and goes back.
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const x = tween(f, [0.2, 3.2], [80, 560]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE PYRENEES" rot={-2}>
          <Mountains />
          <Agent x={x} y={560 - Math.sin((x / 760) * Math.PI) * 120} s={0.32} walk={t * 6} coat="#5c6b4a" />
          <text x={690} y={560} textAnchor="end" fontFamily="Bebas Neue" fontSize={54} fill="#1c1a17">
            SPAIN →
          </text>
        </Polaroid>
        <Redacted text="ESCAPE: ON FOOT" x={130} y={1570} at={0.4} size={40} />
        <RubberStamp text="BUT..." x={780} y={1650} rot={-6} at={2.6} size={70} />
      </FileScene>
      <Sfx name="rain" at={0} volume={0.2} />
      <Sfx name="whoosh" at={0.3} volume={0.4} />
      <Sfx name="record-scratch" at={2.6} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x = tween(f, [0.1, 3.0], [110, 470]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE DISGUISE" rot={1}>
          <rect width={760} height={600} fill="#8a9a7a" />
          <rect y={450} width={760} height={150} fill="#9a8463" />
          {/* village houses */}
          {[60, 260, 470].map((hx, i) => (
            <g key={i}>
              <rect x={hx} y={250} width={170} height={200} fill="#e6d7b5" {...O} />
              <path d={`M${hx - 15} 255 L${hx + 85} 170 L${hx + 185} 255 Z`} fill="#9a3b2e" {...O} />
              <rect x={hx + 60} y={340} width={50} height={110} fill="#5a3a20" stroke="#0b0b0b" strokeWidth={3} />
            </g>
          ))}
          <OldWoman x={x} y={540} s={1.15} walk={(f / FPS) * 5} />
        </Polaroid>
        <RubberStamp text="SHE WENT BACK" x={540} y={1610} rot={-5} at={0.3} size={66} />
      </FileScene>
      <Sfx name="bass-hit" at={0.3} />
      <Sfx name="tick" at={1.4} />
      <Sfx name="tick" at={2.4} />
    </>
  );
};

// Payoff (~0:30): 1,500+ fighters, and the medal.
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const n = Math.min(1500, Math.round(tween(f, [0.3, 2.4], [0, 1500]) / 10) * 10);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE RESULT" rot={-1}>
          <rect width={760} height={600} fill="#24324a" />
          {Array.from({ length: 36 }, (_, i) => {
            const p = pop(f, 0.3 + i * 0.05, 0.25);
            return (
              <g key={i} transform={`translate(${50 + (i % 12) * 56} ${330 + Math.floor(i / 12) * 80}) scale(${p})`}>
                <circle cy={-34} r={14} fill="#c7cfdc" />
                <path d="M-18 -18 Q0 -26 18 -18 L22 26 L-22 26 Z" fill="#c7cfdc" />
              </g>
            );
          })}
          <Counter n={n} label="FIGHTERS" x={40} y={40} />
          <g opacity={pop(f, 2.8, 0.35)}>
            <Medal x={600} y={230} s={pop(f, 2.8, 0.35) * 1.1} />
          </g>
        </Polaroid>
        <RubberStamp text="DISTINGUISHED SERVICE CROSS" x={540} y={1600} rot={-4} at={2.8} size={44} />
        <Redacted text="ONLY CIVILIAN WOMAN SO HONORED" x={120} y={1720} at={4.4} size={36} />
      </FileScene>
      <Sfx name="drumroll" at={0.3} volume={0.4} />
      <Sfx name="ding" at={2.8} />
      <Sfx name="twinkle" at={4.4} volume={0.5} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 015: CLOSED" rot={2}>
          <rect width={760} height={600} fill="#3a3326" />
          <WoodenLeg x={300} y={360} s={1.15} rot={-4} label="CUTHBERT" />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={780} y={470} rot={8} at={0.3} size={52} />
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
  { id: "s4", min: 4.0, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.2, voAt: 0.1, C: S5 },
  { id: "s6", min: 3.0, voAt: 0.1, C: S6 },
  { id: "s7", min: 5.0, voAt: 0.1, C: S7 },
  { id: "s8", min: 4.5, voAt: 0.15, C: S8 },
];

export const fact015Scenes = scenes;
export const Fact015LimpingLady: React.FC = () => <Movie movie="fact-015-limpinglady" look="spy" scenes={scenes} musicVolume={0.16} />;
