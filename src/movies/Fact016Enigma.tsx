/* Spy Facts #16 — the Polish mathematicians who first broke Enigma (December 1932).
 * Source: nsa.gov — "NSA/CSS National Cryptologic Museum Unveils New Polish Enigma Exhibit"
 * https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/1632427/nsacss-national-cryptologic-museum-unveils-new-polish-enigma-exhibit/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, tween } from "../lib/engine";
import { FileScene, INKC, PAPER, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 016", year: "1932", title: "THE UNBREAKABLE MACHINE" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const ROWS = ["QWERTZUIO", "ASDFGHJK", "PYXCVBNML"];

/* ---------------------------------------------------------- illustrations */

const DeskBg: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <g>
    <rect width={760} height={600} fill={dark ? "#1a1f2b" : "#3d4a5c"} />
    <rect x={0} y={430} width={760} height={170} fill={dark ? "#2a1d12" : "#5a3d24"} />
    <line x1={0} y1={430} x2={760} y2={430} stroke="#0b0b0b" strokeWidth={5} />
  </g>
);

/** Generic cipher machine in a wooden box: 3 rotors, a lampboard and a keyboard. Center-top at (x,y). */
const Machine: React.FC<{ x: number; y: number; s?: number; lit?: number; press?: number; rotorSpin?: number }> = ({
  x,
  y,
  s = 1,
  lit = -1,
  press = -1,
  rotorSpin = 0,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={0} width={500} height={330} rx={14} fill="#6b4524" {...O} />
    <rect x={-230} y={18} width={460} height={294} rx={8} fill="#1f2228" stroke="#0b0b0b" strokeWidth={4} />
    {/* rotors */}
    {[-60, 0, 60].map((rx, i) => (
      <g key={rx} transform={`translate(${rx} 52)`}>
        <rect x={-22} y={-26} width={44} height={52} rx={6} fill="#c9c2b0" stroke="#0b0b0b" strokeWidth={4} />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={-18} y1={-14 + k * 14 + ((rotorSpin * (i + 1) * 30) % 14)} x2={18} y2={-14 + k * 14 + ((rotorSpin * (i + 1) * 30) % 14)} stroke="#555" strokeWidth={3} />
        ))}
      </g>
    ))}
    {/* lampboard + keyboard */}
    {ROWS.map((row, r) =>
      row.split("").map((ch, c) => {
        const idx = r * 10 + c;
        const cx = -180 + c * 45 + r * 20;
        return (
          <g key={`${r}-${c}`}>
            <circle cx={cx} cy={110 + r * 34} r={14} fill={idx === lit ? "#ffd23f" : "#3a3d44"} stroke="#0b0b0b" strokeWidth={3} />
            <text x={cx} y={117 + r * 34} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={18} fill={idx === lit ? "#1c1a17" : "#8a8f99"}>
              {ch}
            </text>
            <circle cx={cx} cy={222 + r * 30 + (idx === press ? 4 : 0)} r={13} fill="#e8e3d6" stroke="#0b0b0b" strokeWidth={3} />
            <text x={cx} y={228 + r * 30 + (idx === press ? 4 : 0)} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={16} fill="#1c1a17">
              {ch}
            </text>
          </g>
        );
      }),
    )}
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

/** Ticker of scrambled letters typing out */
const Scramble: React.FC<{ x: number; y: number; start: number; text: string; color?: string; size?: number }> = ({ x, y, start, text, color = "#38f2ff", size = 34 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f / FPS - start) * 14)));
  return (
    <text x={x} y={y} fontFamily="Share Tech Mono" fontSize={size} fill={color} letterSpacing={4}>
      {text.slice(0, n)}
    </text>
  );
};

const Mathematician: React.FC<{ x: number; y: number; s?: number; color?: string; glasses?: boolean }> = ({ x, y, s = 1, color = "#2b3240", glasses = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-28} y={-150} width={56} height={110} rx={18} fill={color} {...O} />
    <rect x={-22} y={-42} width={18} height={42} fill="#1b1b1b" {...O} />
    <rect x={4} y={-42} width={18} height={42} fill="#1b1b1b" {...O} />
    <circle cx={0} cy={-178} r={26} fill="#e0b48a" {...O} />
    <path d="M-27 -186 Q0 -214 27 -186 Q22 -202 0 -204 Q-22 -202 -27 -186 Z" fill="#3b2a1d" stroke="#0b0b0b" strokeWidth={3} />
    {glasses && (
      <g fill="none" stroke="#0b0b0b" strokeWidth={3}>
        <circle cx={-10} cy={-178} r={7} />
        <circle cx={10} cy={-178} r={7} />
        <line x1={-3} y1={-178} x2={3} y2={-178} />
      </g>
    )}
    <path d="M0 -150 L-7 -122 L0 -100 L7 -122 Z" fill="#c8102e" />
  </g>
);

/** Chalkboard with equations being written */
const Chalkboard: React.FC<{ start: number }> = ({ start }) => {
  const f = useCurrentFrame();
  const t = f / FPS - start;
  const lines = ["P = A·B·R·B⁻¹", "S ∘ L ∘ M ∘ N", "∑ (wiring)  ✓"];
  return (
    <g>
      <rect x={60} y={40} width={640} height={260} rx={8} fill="#24362b" stroke="#6b4524" strokeWidth={12} />
      {lines.map((l, i) => (
        <text key={i} x={100} y={110 + i * 70} fontFamily="Share Tech Mono" fontSize={44} fill="#e8f0e4" opacity={t > i * 0.9 ? 1 : 0}>
          {l}
        </text>
      ))}
    </g>
  );
};

/** Rotor cutaway: a wheel with wires crossing between contacts */
const RotorCutaway: React.FC<{ x: number; y: number; r?: number; reveal: number; step: number }> = ({ x, y, r = 170, reveal, step }) => {
  const n = 10;
  return (
    <g transform={`translate(${x} ${y}) rotate(${step * 36})`}>
      <circle r={r} fill="#c9c2b0" {...O} />
      <circle r={r * 0.25} fill="#6b6b6b" stroke="#0b0b0b" strokeWidth={4} />
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const b = (((i * 3 + 4) % n) / n) * Math.PI * 2;
        return (
          <g key={i}>
            <circle cx={Math.cos(a) * r * 0.85} cy={Math.sin(a) * r * 0.85} r={9} fill="#ffd23f" stroke="#0b0b0b" strokeWidth={3} />
            {i / n < reveal && (
              <line
                x1={Math.cos(a) * r * 0.85}
                y1={Math.sin(a) * r * 0.85}
                x2={Math.cos(b) * r * 0.5}
                y2={Math.sin(b) * r * 0.5}
                stroke="#c8102e"
                strokeWidth={4}
              />
            )}
          </g>
        );
      })}
    </g>
  );
};

/** Desk calendar flipping through days, with a new key under each */
const KeyCalendar: React.FC<{ x: number; y: number; start: number }> = ({ x, y, start }) => {
  const f = useCurrentFrame();
  const t = Math.max(0, f / FPS - start);
  const day = 1 + Math.floor(t * 2.2);
  const keys = ["BQR", "MXA", "TLE", "KOW", "ZGP", "HVN", "CJU", "SDY", "FIQ", "NRB"];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-150} width={300} height={300} rx={14} fill="#f6f3ea" {...O} />
      <rect x={-150} y={-150} width={300} height={60} rx={12} fill={STAMP} stroke="#0b0b0b" strokeWidth={4} />
      <text y={-106} textAnchor="middle" fontFamily="Bebas Neue" fontSize={44} fill="#f6f3ea">
        DAY {day}
      </text>
      <text y={10} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#555">
        TODAY'S KEY
      </text>
      <text y={90} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={76} fill={INKC} letterSpacing={6}>
        {keys[(day - 1) % keys.length]}
      </text>
    </g>
  );
};

/** The Bomba: a cabinet of spinning drums */
const Bomba: React.FC<{ x: number; y: number; s?: number; spin: number; found?: boolean }> = ({ x, y, s = 1, spin, found = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-200} width={460} height={380} rx={12} fill="#4d5a6a" {...O} />
    {[0, 1].map((row) =>
      [0, 1, 2].map((col) => {
        const cx = -140 + col * 140;
        const cy = -100 + row * 160;
        return (
          <g key={`${row}-${col}`} transform={`translate(${cx} ${cy}) rotate(${spin * (row ? -1 : 1) * (40 + col * 15)})`}>
            <circle r={55} fill="#d8d2c2" {...O} />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 48} y2={Math.sin((a * Math.PI) / 180) * 48} stroke="#555" strokeWidth={4} />
            ))}
            <circle r={12} fill="#2b2f36" />
          </g>
        );
      }),
    )}
    <circle cx={190} cy={-170} r={14} fill={found ? "#1f9d55" : "#5b1a1a"} stroke="#0b0b0b" strokeWidth={3} />
  </g>
);

/** A teleprinter strip: scrambled text above, readable text below */
const DecodeStrip: React.FC<{ y: number; start: number; enc: string; dec: string }> = ({ y, start, enc, dec }) => {
  const f = useCurrentFrame();
  const t = f / FPS - start;
  const show = Math.max(0, Math.min(1, t / 0.8));
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x={40} y={0} width={680} height={110} fill="#f6f3ea" {...O} />
      <text x={70} y={44} fontFamily="Share Tech Mono" fontSize={32} fill="#999" letterSpacing={4}>
        {enc}
      </text>
      <text x={70} y={92} fontFamily="Share Tech Mono" fontSize={34} fill={INKC} letterSpacing={3} opacity={show}>
        {dec}
      </text>
    </g>
  );
};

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
// Frame 1: the machine is already under the red reticle, lamps flashing.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const z = tween(f, [0, 7], [1, 1.12], (x) => x);
  const lit = Math.floor(t * 3) % 26;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #16" at={-1}>
          <DeskBg dark />
          <g transform={`translate(380 300) scale(${z}) translate(-380 -300)`}>
            <Machine x={380} y={120} s={1} lit={lit} press={(lit + 7) % 26} rotorSpin={t} />
          </g>
          <Crosshair x={380} y={285} />
        </Polaroid>
        <RubberStamp text="UNBREAKABLE?" x={560} y={1000} rot={-6} at={2.0} size={70} />
        <Redacted text="OWNER: GERMANY" x={130} y={1570} at={2.4} />
        <Redacted text="CRACKED: 1932" x={130} y={1650} at={4.8} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="heartbeat" at={0.2} volume={0.6} />
      {[0.3, 0.6, 0.9, 1.2, 1.5].map((a) => (
        <Sfx key={a} name="click" at={a} volume={0.4} />
      ))}
      <Sfx name="sting" at={2.0} volume={0.5} />
      <Sfx name="tick" at={2.4} />
      <Sfx name="tick" at={4.8} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lit = Math.floor(t * 4) % 26;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="ENIGMA" rot={2}>
          <DeskBg />
          <Machine x={380} y={140} s={0.9} lit={lit} press={(lit + 3) % 26} rotorSpin={t} />
          <rect x={60} y={40} width={640} height={70} fill="rgba(2,10,20,0.85)" stroke="#38f2ff" strokeWidth={3} />
          <Scramble x={80} y={88} start={0.2} text="XKQ BRW TLZ PMO" />
        </Polaroid>
        <RubberStamp text="CIPHER MACHINE" x={540} y={1610} rot={-5} at={1.4} size={80} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="beep" at={0.4} volume={0.5} />
      <Sfx name="bass-hit" at={1.4} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const names = ["REJEWSKI", "ZIGALSKI", "ROZYCKI"];
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="POLAND, DEC 1932" rot={-1}>
          <rect width={760} height={600} fill="#4a5a6e" />
          <Chalkboard start={0.6} />
          <rect x={0} y={480} width={760} height={120} fill="#3a2a1c" />
          {[200, 380, 560].map((x, i) => (
            <g key={x} transform={`translate(0 ${(1 - pop(f, 0.2 + i * 0.4, 0.3)) * 80})`} opacity={pop(f, 0.2 + i * 0.4, 0.3) > 0 ? 1 : 0}>
              <Mathematician x={x} y={560} s={0.95} color={["#2b3240", "#3d4a5c", "#4a3a2c"][i]} glasses={i === 0} />
            </g>
          ))}
        </Polaroid>
        {names.map((n, i) => (
          <Redacted key={n} text={n} x={130 + (i % 2) * 420} y={1570 + Math.floor(i / 2) * 80} at={0.4 + i * 0.5} size={40} />
        ))}
      </FileScene>
      {[0.2, 0.6, 1.0].map((a) => (
        <Sfx key={a} name="pop" at={a} volume={0.5} />
      ))}
      <Sfx name="tick" at={1.6} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const reveal = tween(f, [0.3, 2.4], [0, 1]);
  const step = Math.floor(Math.max(0, t - 2.6) * 2);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE WIRING" rot={1}>
          <rect width={760} height={600} fill="#141a24" />
          <RotorCutaway x={300} y={300} r={200} reveal={reveal} step={step} />
          {["WIRING", "STEPPING", "SETUP"].map((w, i) => (
            <g key={w} opacity={t > 1.0 + i * 1.0 ? 1 : 0}>
              <rect x={540} y={140 + i * 110} width={190} height={70} rx={8} fill="#1f9d55" stroke="#0b0b0b" strokeWidth={4} />
              <text x={635} y={188 + i * 110} textAnchor="middle" fontFamily="Bebas Neue" fontSize={44} fill="#f6f3ea">
                {w} ✓
              </text>
            </g>
          ))}
        </Polaroid>
        <RubberStamp text="SOLVED" x={540} y={1610} rot={-6} at={3.8} size={110} />
      </FileScene>
      <Sfx name="scan" at={0.3} volume={0.5} />
      {[1.0, 2.0, 3.0].map((a) => (
        <Sfx key={a} name="ding" at={a} volume={0.4} />
      ))}
      <Sfx name="bass-hit" at={3.8} />
    </>
  );
};

// Second hook (~0:21): "But that wasn't enough."
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const shake = f / FPS < 0.4 ? Math.sin(f * 3) * 10 : 0;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE REAL PROBLEM" rot={-2}>
          <g transform={`translate(${shake} 0)`}>
            <DeskBg dark />
            <KeyCalendar x={380} y={280} start={0.8} />
          </g>
        </Polaroid>
        <RubberStamp text="NEW KEY DAILY" x={540} y={1610} rot={-5} at={1.6} size={86} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      {[0.8, 1.25, 1.7, 2.15, 2.6, 3.05].map((a) => (
        <Sfx key={a} name="tick" at={a} volume={0.6} />
      ))}
      <Sfx name="alarm" at={1.6} volume={0.35} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const found = t > 3.0;
  const spin = found ? 3.0 : t;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE BOMBA" rot={1}>
          <DeskBg />
          <g transform={`translate(380 300) scale(${pop(f, 0, 0.35)}) translate(-380 -300)`}>
            <Bomba x={380} y={280} s={1} spin={spin} found={found} />
          </g>
          {found && (
            <text x={380} y={540} textAnchor="middle" fontFamily="Bebas Neue" fontSize={70} fill="#1f9d55">
              KEY FOUND
            </text>
          )}
        </Polaroid>
        <Redacted text="BUILT BY: THE POLISH TEAM" x={130} y={1570} at={0.6} size={40} />
        <Redacted text="JOB: FIND THE DAILY KEY" x={130} y={1650} at={2.0} size={40} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="drumroll" at={0.4} volume={0.35} />
      <Sfx name="ding" at={3.0} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="WORLD WAR II" rot={-1}>
        <rect width={760} height={600} fill="#2b3240" />
        <DecodeStrip y={60} start={0.4} enc="QWLZ XNBR PTAK" dec="MESSAGE READ" />
        <DecodeStrip y={210} start={1.4} enc="VNEO KSJR LMDQ" dec="MESSAGE READ" />
        <DecodeStrip y={360} start={2.4} enc="ZTRB HUXW GOFY" dec="MESSAGE READ" />
      </Polaroid>
      <RubberStamp text="READ BY THE ALLIES" x={540} y={1610} rot={-5} at={3.2} size={76} />
    </FileScene>
    {[0.4, 1.4, 2.4].map((a) => (
      <Sfx key={a} name="beep" at={a} volume={0.5} />
    ))}
    <Sfx name="bass-hit" at={3.2} />
  </>
);

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <NsaEndCard>
        <Polaroid caption="FILE 016: CLOSED" rot={2}>
          <DeskBg dark />
          <Machine x={380} y={140} s={0.9} lit={12} />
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
  { id: "s2", min: 3.3, voAt: 0.1, C: S2 },
  { id: "s3", min: 3.5, voAt: 0.1, C: S3 },
  { id: "s4", min: 4.6, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.8, voAt: 0.1, C: S5 },
  { id: "s6", min: 3.8, voAt: 0.1, C: S6 },
  { id: "s7", min: 3.8, voAt: 0.1, C: S7 },
  { id: "s8", min: 4.5, voAt: 0.15, C: S8 },
];

export const fact016EnigmaScenes = scenes;
export const Fact016Enigma: React.FC = () => <Movie movie="fact-016-enigma" look="spy" scenes={scenes} musicVolume={0.16} />;
