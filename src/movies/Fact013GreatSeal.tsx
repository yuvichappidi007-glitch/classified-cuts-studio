/* Spy Facts #13 — "The Thing": the bugged Great Seal carving given to the US ambassador in Moscow.
 * Source: nsa.gov — National Cryptologic Museum exhibit "Cold War: Great Seal"
 * https://www.nsa.gov/History/National-Cryptologic-Museum/Exhibits-Artifacts/Exhibit-View/article/2718563/cold-war-great-seal/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { FileScene, INKC, PAPER, Polaroid, Redacted, RubberStamp, STAMP, Waves } from "../facts/art";

const H = { file: "SPY FILE 013", year: "NSA MUSEUM", title: "THE BUGGED SEAL" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const WOOD = "#b5793f";
const WOOD_D = "#7a4a22";

/* ---------------------------------------------------------- illustrations */

/** Office wall with wood panelling and a window. */
const Office: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <g>
    <rect width={760} height={600} fill={dark ? "#3b2a1d" : "#7d5a3c"} />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={i} x1={i * 95} y1={0} x2={i * 95} y2={600} stroke="#000" strokeOpacity={0.15} strokeWidth={6} />
    ))}
    <rect x={0} y={470} width={760} height={130} fill={dark ? "#24180f" : "#4a3220"} />
    <line x1={0} y1={470} x2={760} y2={470} stroke="#0b0b0b" strokeWidth={5} />
  </g>
);

/** Generic carved wooden seal: round plaque with a stylised eagle and shield. Center (x,y), radius r. */
const Seal: React.FC<{ x: number; y: number; r?: number; xray?: number; vib?: number }> = ({ x, y, r = 130, xray = 0, vib = 0 }) => {
  const f = useCurrentFrame();
  const d = vib * Math.sin(f * 1.7) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={WOOD} {...O} />
      <circle r={r * 0.86} fill="none" stroke={WOOD_D} strokeWidth={6} />
      {/* eagle wings */}
      <path
        d={`M0 ${-r * 0.2} Q${-r * 0.35} ${-r * 0.65} ${-r * 0.72} ${-r * 0.3} Q${-r * 0.45} ${-r * 0.25} ${-r * 0.5} ${r * 0.05} Q${-r * 0.25} ${-r * 0.05} 0 ${r * 0.1} Q${r * 0.25} ${-r * 0.05} ${r * 0.5} ${r * 0.05} Q${r * 0.45} ${-r * 0.25} ${r * 0.72} ${-r * 0.3} Q${r * 0.35} ${-r * 0.65} 0 ${-r * 0.2} Z`}
        fill={WOOD_D}
        stroke="#0b0b0b"
        strokeWidth={4}
      />
      {/* head */}
      <circle cx={0} cy={-r * 0.36} r={r * 0.11} fill={WOOD_D} stroke="#0b0b0b" strokeWidth={4} />
      {/* shield */}
      <path d={`M${-r * 0.2} ${-r * 0.12} H${r * 0.2} V${r * 0.2} Q0 ${r * 0.42} ${-r * 0.2} ${r * 0.2} Z`} fill="#c99a62" stroke="#0b0b0b" strokeWidth={4} />
      {[-0.1, 0, 0.1].map((dx) => (
        <line key={dx} x1={r * dx} y1={-r * 0.04} x2={r * dx} y2={r * 0.25} stroke={WOOD_D} strokeWidth={4} />
      ))}
      {/* stars arc */}
      {Array.from({ length: 9 }, (_, i) => {
        const a = Math.PI * (1.15 + (i / 8) * 0.7);
        return <circle key={i} cx={Math.cos(a) * r * 0.7} cy={Math.sin(a) * r * 0.7 + r * 0.02} r={r * 0.035} fill="#e6c48a" />;
      })}
      {/* x-ray cutaway: resonant cavity + microphone */}
      {xray > 0 && (
        <g opacity={xray}>
          <circle r={r} fill="#0a1a2a" opacity={0.75} />
          <rect x={-r * 0.22} y={-r * 0.55} width={r * 0.44} height={r * 0.55} rx={8} fill="none" stroke="#38f2ff" strokeWidth={5} />
          <line x1={-r * 0.22 + d} y1={-r * 0.02} x2={r * 0.22 + d} y2={-r * 0.02} stroke="#ffd23f" strokeWidth={7} />
          <line x1={0} y1={-r * 0.02} x2={0} y2={r * 0.55} stroke="#38f2ff" strokeWidth={4} />
          <text y={r * 0.8} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={r * 0.16} fill="#38f2ff">
            CAVITY
          </text>
        </g>
      )}
    </g>
  );
};

const Crosshair: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 160 }) => {
  const f = useCurrentFrame();
  const sp = 1 + Math.sin(f / 5) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${sp})`} stroke={STAMP} strokeWidth={6} fill="none">
      <circle r={r} />
      <path d={`M${-r - 30} 0 H${-r * 0.55} M${r * 0.55} 0 H${r + 30} M0 ${-r - 30} V${-r * 0.55} M0 ${r * 0.55} V${r + 30}`} />
    </g>
  );
};

/** Sound ripples drifting from (x1,y1) toward the seal */
const VoiceRipples: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const p = ((f / FPS) * 0.8 + i / 4) % 1;
        return <circle key={i} cx={x} cy={y} r={20 + p * 120} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={(1 - p) * 0.8} />;
      })}
    </g>
  );
};

/** Simple figure: suit (adult) or school uniform (child). Feet at (x,y). */
const Figure: React.FC<{ x: number; y: number; s?: number; child?: boolean; color?: string; flip?: boolean }> = ({
  x,
  y,
  s = 1,
  child = false,
  color = "#2b3240",
  flip = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-26} y={-150} width={52} height={110} rx={18} fill={color} {...O} />
    <rect x={-22} y={-42} width={18} height={42} fill="#1b1b1b" {...O} />
    <rect x={4} y={-42} width={18} height={42} fill="#1b1b1b" {...O} />
    <circle cx={0} cy={-178} r={child ? 24 : 26} fill="#e0b48a" {...O} />
    {child ? (
      <path d="M-26 -186 Q0 -214 26 -186 Q20 -200 0 -202 Q-20 -200 -26 -186 Z" fill="#6b3d1f" stroke="#0b0b0b" strokeWidth={3} />
    ) : (
      <>
        <path d="M-27 -186 Q0 -212 27 -186 L27 -196 Q0 -218 -27 -196 Z" fill="#555" stroke="#0b0b0b" strokeWidth={3} />
        <path d="M0 -150 L-8 -120 L0 -96 L8 -120 Z" fill={STAMP} />
      </>
    )}
    {child && <path d="M-16 -150 L0 -126 L16 -150" fill="none" stroke="#c8102e" strokeWidth={6} />}
  </g>
);

const Van: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-120} width={200} height={100} rx={10} fill="#5a6270" {...O} />
    <path d="M70 -110 L120 -80 L130 -20 L70 -20 Z" fill="#6c7482" {...O} />
    <path d="M78 -100 L112 -80 L116 -60 L78 -60 Z" fill="#a9c7d8" stroke="#0b0b0b" strokeWidth={3} />
    <rect x={-60} y={-150} width={50} height={30} fill="#3c4250" {...O} />
    <line x1={-35} y1={-150} x2={-35} y2={-185} stroke="#0b0b0b" strokeWidth={5} />
    <circle cx={-35} cy={-190} r={8} fill={STAMP} />
    {[-90, 70].map((cx) => (
      <circle key={cx} cx={cx} cy={-18} r={22} fill="#1b1b1b" stroke="#0b0b0b" strokeWidth={4} />
    ))}
  </g>
);

const Building: React.FC<{ litWindow?: boolean }> = ({ litWindow = true }) => (
  <g>
    <rect x={380} y={60} width={360} height={430} fill="#c9b49a" {...O} />
    {[0, 1, 2].map((row) =>
      [0, 1, 2].map((col) => (
        <rect
          key={`${row}-${col}`}
          x={410 + col * 110}
          y={90 + row * 130}
          width={80}
          height={90}
          fill={litWindow && row === 1 && col === 0 ? "#ffd27a" : "#3a4a5e"}
          stroke="#0b0b0b"
          strokeWidth={4}
        />
      )),
    )}
  </g>
);

const NightStreet: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#121a2b" />
    <circle cx={110} cy={90} r={40} fill="#f1ebc8" />
    <rect x={0} y={490} width={760} height={110} fill="#2a2f3a" />
    <line x1={0} y1={490} x2={760} y2={490} stroke="#0b0b0b" strokeWidth={5} />
  </g>
);

/** Flip-calendar counting years 1945 -> 1952 */
const YearCounter: React.FC<{ x: number; y: number; from: number; to: number; start: number; end: number }> = ({ x, y, from, to, start, end }) => {
  const f = useCurrentFrame();
  const yr = Math.round(tween(f, [start, end], [from, to], (t) => t));
  const flip = ((f / FPS - start) * ((to - from) / (end - start))) % 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-110} y={-70} width={220} height={140} rx={10} fill="#f6f3ea" {...O} />
      <rect x={-110} y={-70} width={220} height={34} rx={8} fill={STAMP} stroke="#0b0b0b" strokeWidth={4} />
      <text y={52} textAnchor="middle" fontFamily="Bebas Neue" fontSize={96} fill={INKC} transform={`scale(1 ${0.85 + 0.15 * Math.abs(Math.cos(flip * Math.PI))})`}>
        {yr}
      </text>
    </g>
  );
};

const Toggle: React.FC<{ x: number; y: number; on: boolean }> = ({ x, y, on }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-44} width={180} height={88} rx={44} fill={on ? "#1f9d55" : "#555"} {...O} />
    <circle cx={on ? 46 : -46} cy={0} r={34} fill="#f6f3ea" {...O} />
    <text x={on ? -30 : 30} y={14} textAnchor="middle" fontFamily="Bebas Neue" fontSize={44} fill="#f6f3ea">
      {on ? "ON" : "OFF"}
    </text>
  </g>
);

/** End card with the NSA source line (the shared EndCard says cia.gov) */
const NsaEndCard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {children}
      <g opacity={tween(f, [0.6, 1.0], [0, 1])}>
        <rect x={110} y={1520} width={860} height={110} fill={INKC} />
        <text x={540} y={1596} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={56} fill={PAPER} letterSpacing={2}>
          SOURCE: nsa.gov
        </text>
      </g>
      <g opacity={tween(f, [1.4, 1.8], [0, 1])}>
        <text x={540} y={1735} textAnchor="middle" fontFamily="Bebas Neue" fontSize={92} fill={STAMP} letterSpacing={3}>
          FOLLOW FOR A NEW FILE DAILY
        </text>
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ scenes */
// Frame 1: the seal on the wall is already under the red reticle, with voices drifting into it.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 6], [1, 1.12], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #13" at={-1}>
          <Office />
          <g transform={`translate(380 250) scale(${z}) translate(-380 -250)`}>
            <Seal x={380} y={240} r={140} />
          </g>
          <VoiceRipples x={150} y={430} />
          <VoiceRipples x={620} y={430} />
          <Crosshair x={380} y={240} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={480} rot={8} at={0.5} />
        <Redacted text="FROM: SCHOOL CHILDREN" x={130} y={1570} at={2.2} />
        <Redacted text="LISTENING: 6 YEARS" x={130} y={1650} at={4.0} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="heartbeat" at={0.2} volume={0.6} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="tick" at={2.2} />
      <Sfx name="tick" at={4.0} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sx = tween(f, [0.4, 2.2], [250, 470]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE GIFT" rot={2}>
          <Office />
          <Figure x={140} y={540} s={0.85} child color="#3d5a80" />
          <Figure x={230} y={540} s={0.8} child color="#3d5a80" />
          <Figure x={600} y={540} s={1.1} flip />
          <g transform={`translate(${sx} 300) scale(${pop(f, 0.3, 0.4)}) translate(${-sx} -300)`}>
            <Seal x={sx} y={300} r={70} />
          </g>
        </Polaroid>
        <RubberStamp text="1945" x={790} y={470} rot={8} at={2.4} size={80} />
        <Redacted text="TO: US AMBASSADOR" x={130} y={1570} at={1.0} />
        <Redacted text="GIFT: GREAT SEAL CARVING" x={130} y={1650} at={3.6} size={40} />
      </FileScene>
      <Sfx name="whoosh" at={0.3} volume={0.6} />
      <Sfx name="ding" at={2.2} volume={0.5} />
      <Sfx name="bass-hit" at={2.4} />
      <Sfx name="click" at={3.6} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const shake = f / FPS > 4.2 && f / FPS < 4.6 ? Math.sin(f * 3) * 8 : 0;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="MOSCOW OFFICE" rot={-1}>
          <g transform={`translate(${shake} 0)`}>
            <Office dark />
            <Seal x={250} y={220} r={110} />
            <YearCounter x={570} y={230} from={1945} to={1952} start={0.3} end={3.6} />
            <rect x={120} y={400} width={520} height={60} fill="#4a3220" {...O} />
          </g>
        </Polaroid>
        <RubberStamp text="BUGGED" x={540} y={1610} rot={-6} at={4.2} size={100} />
      </FileScene>
      {[0.8, 1.3, 1.8, 2.3, 2.8, 3.3].map((a) => (
        <Sfx key={a} name="tick" at={a} volume={0.6} />
      ))}
      <Sfx name="alarm" at={4.2} volume={0.4} />
      <Sfx name="bass-hit" at={4.2} />
    </>
  );
};

// Second hook (~0:19): "But the bug isn't the strange part."
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const xray = tween(f, [0.3, 1.0], [0, 1]);
  const on = f / FPS > 3.6;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE STRANGE PART" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <Seal x={260} y={300} r={190} xray={xray} vib={on ? 1 : 0} />
          <Toggle x={610} y={300} on={on} />
          {on && (
            <text x={610} y={410} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#ffd23f">
              WHEN THEY WANT
            </text>
          )}
        </Polaroid>
        <RubberStamp text="PASSIVE" x={540} y={1610} rot={-6} at={2.0} size={100} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="scan" at={0.3} volume={0.5} />
      <Sfx name="bass-hit" at={2.0} />
      <Sfx name="click" at={3.6} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const vx = tween(f, [0, 1.0], [-200, 170]);
  const beam = f / FPS > 1.2;
  const inset = pop(f, 3.0, 0.35);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE VAN OUTSIDE" rot={-2}>
          <NightStreet />
          <Building />
          <Van x={vx} y={540} s={0.9} />
          {beam && (
            <g>
              <line x1={vx - 30} y1={370} x2={450} y2={265} stroke="#38f2ff" strokeWidth={4} strokeDasharray="14 12" opacity={0.8} />
              <Waves x={vx - 20} y={370} dir={1} />
            </g>
          )}
          {inset > 0 && (
            <g transform={`translate(590 470) scale(${inset})`}>
              <circle r={110} fill="#0a1a2a" stroke="#38f2ff" strokeWidth={6} />
              <g transform="scale(0.55)">
                <Seal x={0} y={0} r={170} xray={1} vib={1} />
              </g>
            </g>
          )}
        </Polaroid>
        <Redacted text="PARKED: OUTSIDE" x={130} y={1570} at={0.6} />
        <Redacted text="READS: MIC MOVEMENTS" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="zap" at={1.2} volume={0.5} />
      <Sfx name="beep" at={3.0} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const scan = tween(f, [0.9, 2.6], [20, 740], (x) => x);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="RADIO WAVES OFF" rot={1}>
          <Office />
          <Seal x={380} y={230} r={130} />
          <Toggle x={640} y={90} on={t < 0.5} />
          {t > 0.9 && t < 2.7 && <rect x={scan} y={0} width={14} height={600} fill="#38f2ff" opacity={0.6} />}
          {t > 2.7 && (
            <text x={380} y={450} textAnchor="middle" fontFamily="Bebas Neue" fontSize={96} fill="#1f9d55">
              NOTHING FOUND
            </text>
          )}
        </Polaroid>
        <RubberStamp text="UNDETECTABLE" x={540} y={1610} rot={-5} at={2.9} size={80} />
      </FileScene>
      <Sfx name="click" at={0.5} />
      <Sfx name="scan" at={0.9} volume={0.5} />
      <Sfx name="beep" at={2.7} />
      <Sfx name="sting" at={2.9} volume={0.5} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <NsaEndCard>
        <Polaroid caption="FILE 013: CLOSED" rot={2}>
          <Office />
          <Seal x={380} y={260} r={150} />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </NsaEndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 3.5, voAt: 0.1, C: S1 },
  { id: "s2", min: 3.5, voAt: 0.15, C: S2 },
  { id: "s3", min: 3.5, voAt: 0.15, C: S3 },
  { id: "s4", min: 3.5, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.5, voAt: 0.15, C: S5 },
  { id: "s6", min: 3.5, voAt: 0.15, C: S6 },
  { id: "s7", min: 4.5, voAt: 0.2, C: S7 },
];

export const fact013GreatSealScenes = scenes;
export const Fact013GreatSeal: React.FC = () => <Movie movie="fact-013-greatseal" look="spy" scenes={scenes} musicVolume={0.16} />;
