/* Spy Facts #18 — VENONA: the US program that cracked Soviet messages and found spying inside.
 * Source: nsa.gov — "Venona" historical release page
 * https://www.nsa.gov/Helpful-Links/NSA-FOIA/Declassification-Transparency-Initiatives/Historical-Releases/Venona/ */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, tween } from "../lib/engine";
import { FileScene, INKC, PAPER, Polaroid, Redacted, RubberStamp, STAMP } from "../facts/art";

const H = { file: "SPY FILE 018", year: "NSA", title: "PROJECT VENONA" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */

/** A telegram sheet filled with 5-digit cipher groups. Top-left at (x,y). */
const CipherSheet: React.FC<{ x: number; y: number; w?: number; h?: number; rot?: number; seed?: number; decoded?: number; label?: string }> = ({
  x,
  y,
  w = 300,
  h = 380,
  rot = 0,
  seed = 1,
  decoded = 0,
  label,
}) => {
  const rows = 9;
  const cols = 4;
  const words = ["AGENT", "MEETS", "AT", "DAWN", "SEND", "PLANS", "NEXT", "WEEK", "TRUST", "NO", "ONE", "HERE"];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={6} y={8} width={w} height={h} fill="#000" opacity={0.3} />
      <rect width={w} height={h} fill="#f3edd9" {...O} />
      <rect width={w} height={40} fill="#c9b78f" stroke="#0b0b0b" strokeWidth={4} />
      <text x={w / 2} y={28} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={22} fill={INKC}>
        {label ?? "TELEGRAM"}
      </text>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const i = r * cols + c;
          const isDecoded = i / (rows * cols) < decoded;
          const txt = isDecoded ? words[(i + seed) % words.length] : String(Math.floor(((rand(i * 7 + seed) + 1) / 2) * 90000) + 10000);
          return (
            <text
              key={i}
              x={18 + c * ((w - 24) / cols)}
              y={74 + r * ((h - 80) / rows)}
              fontFamily="Share Tech Mono"
              fontSize={isDecoded ? 21 : 22}
              fill={isDecoded ? STAMP : INKC}
            >
              {txt}
            </text>
          );
        }),
      )}
    </g>
  );
};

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

/** Big counter ticking up to a number */
const Counter: React.FC<{ x: number; y: number; to: number; start: number; end: number; label: string }> = ({ x, y, to, start, end, label }) => {
  const f = useCurrentFrame();
  const n = Math.round(tween(f, [start, end], [0, to]));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-130} y={-70} width={260} height={130} rx={10} fill="rgba(2,10,20,0.88)" stroke="#38f2ff" strokeWidth={4} />
      <text y={22} textAnchor="middle" fontFamily="Bebas Neue" fontSize={92} fill="#38f2ff">
        {n.toLocaleString("en-US")}
      </text>
      <text y={48} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={20} fill="#9fe9f5">
        {label}
      </text>
    </g>
  );
};

/** 1940s radio intercept desk with headphones and a big receiver */
const RadioRoom: React.FC = () => {
  const f = useCurrentFrame();
  const needle = Math.sin(f / 6) * 30;
  return (
    <g>
      <rect width={760} height={600} fill="#2b3442" />
      <rect x={0} y={430} width={760} height={170} fill="#4a3725" />
      <line x1={0} y1={430} x2={760} y2={430} stroke="#0b0b0b" strokeWidth={5} />
      <rect x={90} y={220} width={330} height={210} rx={10} fill="#5b5446" {...O} />
      <circle cx={170} cy={300} r={46} fill="#e9e2c8" {...O} />
      <line x1={170} y1={300} x2={170 + Math.sin((needle * Math.PI) / 180) * 38} y2={300 - Math.cos((needle * Math.PI) / 180) * 38} stroke={STAMP} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={270 + i * 50} cy={380} r={16} fill="#2a2a2a" {...O} />
      ))}
      <rect x={250} y={260} width={140} height={60} fill="#1a2a1a" stroke="#0b0b0b" strokeWidth={4} />
      <path d={`M256 290 ${Array.from({ length: 12 }, (_, i) => `L${262 + i * 10} ${290 + Math.sin(f / 3 + i) * 18}`).join(" ")}`} fill="none" stroke="#5dff8a" strokeWidth={3} />
      {/* headphones */}
      <path d="M500 400 Q560 320 620 400" fill="none" stroke="#1b1b1b" strokeWidth={10} />
      <rect x={486} y={390} width={30} height={46} rx={10} fill="#1b1b1b" />
      <rect x={604} y={390} width={30} height={46} rx={10} fill="#1b1b1b" />
    </g>
  );
};

/** Progress bar from 0 to 100% with a month label */
const CrackBar: React.FC<{ start: number; end: number }> = ({ start, end }) => {
  const f = useCurrentFrame();
  const p = tween(f, [start, end], [0, 1], (t) => t);
  const months = Math.round(p * 23);
  return (
    <g transform="translate(80 470)">
      <rect width={600} height={60} rx={8} fill="#111" stroke="#38f2ff" strokeWidth={4} />
      <rect x={6} y={6} width={588 * p} height={48} rx={6} fill={p >= 1 ? "#1f9d55" : "#38f2ff"} />
      <text x={300} y={-18} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#9fe9f5">
        {p >= 1 ? "ALMOST 2 YEARS: CRACKED" : `DECRYPTING... MONTH ${months}`}
      </text>
    </g>
  );
};

/** Atom symbol for the atomic bomb research payoff */
const Atom: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const a = (f / FPS) * 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 60, 120].map((r) => (
        <ellipse key={r} rx={130} ry={46} fill="none" stroke="#ffd23f" strokeWidth={8} transform={`rotate(${r + a * 0.2})`} />
      ))}
      <circle r={26} fill={STAMP} stroke="#0b0b0b" strokeWidth={4} />
    </g>
  );
};

/** End card with the NSA source line */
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
// Frame 1: a pile of coded Soviet telegrams under the red reticle, counter ticking toward 3,000.
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const z = tween(f, [0, 7], [1, 1.1], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #18" at={-1}>
          <rect width={760} height={600} fill="#1d2433" />
          <g transform={`translate(380 300) scale(${z}) translate(-380 -300)`}>
            <CipherSheet x={80} y={150} rot={-8} seed={3} />
            <CipherSheet x={240} y={110} rot={4} seed={7} />
            <CipherSheet x={400} y={160} rot={10} seed={11} label="MOSCOW" />
          </g>
          <Crosshair x={400} y={300} />
          <g transform={`translate(600 80) scale(${pop(f, 2.2, 0.35)}) translate(-600 -80)`}>
            <Counter x={600} y={80} to={3000} start={2.2} end={4.6} label="MESSAGES" />
          </g>
        </Polaroid>
        <RubberStamp text="TOP SECRET" x={760} y={1465} rot={-6} at={0.5} size={56} />
        <Redacted text="SOVIET MESSAGES: CRACKED" x={130} y={1570} at={3.0} size={40} />
        <Redacted text="TARGET: ATOMIC BOMB" x={130} y={1650} at={5.4} size={40} />
      </FileScene>
      <Sfx name="bass-hit" at={0} />
      <Sfx name="heartbeat" at={0.2} volume={0.6} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="scan" at={2.2} volume={0.4} />
      <Sfx name="tick" at={3.0} />
      <Sfx name="tick" at={5.4} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="1943: THE INTERCEPT ROOM" rot={2}>
        <RadioRoom />
      </Polaroid>
      <RubberStamp text="FEB 1943" x={790} y={470} rot={8} at={1.0} size={64} />
      <RubberStamp text="CODENAME: VENONA" x={540} y={1610} rot={-5} at={3.2} size={76} />
    </FileScene>
    <Sfx name="beep" at={0.2} volume={0.5} />
    <Sfx name="bass-hit" at={1.0} />
    <Sfx name="sting" at={3.2} volume={0.5} />
  </>
);

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const slide = tween(f, [0, 0.6], [-400, 0]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE MISSION" rot={-1}>
          <rect width={760} height={600} fill="#26303f" />
          <g transform={`translate(${slide} 0)`}>
            <CipherSheet x={210} y={100} w={340} h={420} seed={5} label="DIPLOMATIC" />
          </g>
        </Polaroid>
        <Redacted text="READ: SOVIET DIPLOMATIC MAIL" x={130} y={1600} at={0.8} size={38} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.6} />
      <Sfx name="click" at={0.8} />
    </>
  );
};

// Twist (~0:17): "But the messages weren't just diplomacy."
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const shake = f / FPS > 1.2 && f / FPS < 1.6 ? Math.sin(f * 3) * 8 : 0;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE TWIST" rot={1}>
          <g transform={`translate(${shake} 0)`}>
            <rect width={760} height={600} fill="#26303f" />
            <CipherSheet x={210} y={100} w={340} h={420} seed={5} label="DIPLOMATIC?" />
          </g>
        </Polaroid>
        <RubberStamp text="ESPIONAGE" x={540} y={760} rot={-12} at={1.2} size={100} />
      </FileScene>
      <Sfx name="record-scratch" at={0.05} volume={0.5} />
      <Sfx name="bass-hit" at={1.2} />
      <Sfx name="alarm" at={1.25} volume={0.3} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const decoded = tween(f, [0.3, 2.6], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="BREAKING THE KGB CODE" rot={-2}>
          <rect width={760} height={600} fill="#141a24" />
          <CipherSheet x={230} y={20} w={300} h={400} seed={9} decoded={decoded} label="KGB" />
          <CrackBar start={0.2} end={2.6} />
        </Polaroid>
        <RubberStamp text="CRACKED" x={540} y={1610} rot={-6} at={2.6} size={100} />
      </FileScene>
      <Sfx name="scan" at={0.2} volume={0.5} />
      <Sfx name="beep" at={2.6} />
      <Sfx name="bass-hit" at={2.6} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="WHAT IT EXPOSED" rot={1}>
        <rect width={760} height={600} fill="#1d2433" />
        <CipherSheet x={60} y={90} w={300} h={400} seed={2} decoded={1} label="SOVIET PLANS" rot={-4} />
        <CipherSheet x={400} y={90} w={300} h={400} seed={8} decoded={1} label="INSIDE THE US" rot={4} />
      </Polaroid>
      <RubberStamp text="TREASON" x={540} y={780} rot={-10} at={1.6} size={100} />
      <Redacted text="PROGRAM ENDED: 1980" x={130} y={1600} at={2.6} size={40} />
    </FileScene>
    <Sfx name="click" at={0.4} />
    <Sfx name="bass-hit" at={1.6} />
    <Sfx name="tick" at={2.6} />
  </>
);

// Payoff (~0:29): 49 messages about the atomic bomb research
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="RELEASE #1: 1995" rot={-1}>
          <rect width={760} height={600} fill="#121a2b" />
          <Atom x={240} y={300} s={1.2} />
          <g transform={`translate(560 300) scale(${pop(f, 1.2, 0.35)}) translate(-560 -300)`}>
            <Counter x={560} y={300} to={49} start={1.2} end={2.6} label="ATOMIC MESSAGES" />
          </g>
        </Polaroid>
        <RubberStamp text="MADE PUBLIC" x={760} y={1465} rot={-6} at={3.8} size={56} />
        <Redacted text="TOPIC: ATOMIC BOMB RESEARCH" x={130} y={1600} at={2.8} size={38} />
      </FileScene>
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="scan" at={1.2} volume={0.4} />
      <Sfx name="tick" at={2.8} />
      <Sfx name="sting" at={3.8} volume={0.5} />
    </>
  );
};

const S8: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <NsaEndCard>
        <Polaroid caption="FILE 018: CLOSED" rot={2}>
          <rect width={760} height={600} fill="#1d2433" />
          <CipherSheet x={230} y={90} w={300} h={400} seed={4} decoded={1} label="VENONA" />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </NsaEndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 8.0, voAt: 0.1, C: S1 },
  { id: "s2", min: 5.4, voAt: 0.1, C: S2 },
  { id: "s3", min: 2.9, voAt: 0.1, C: S3 },
  { id: "s4", min: 3.4, voAt: 0.1, C: S4 },
  { id: "s5", min: 3.4, voAt: 0.1, C: S5 },
  { id: "s6", min: 4.2, voAt: 0.1, C: S6 },
  { id: "s7", min: 6.8, voAt: 0.1, C: S7 },
  { id: "s8", min: 4.0, voAt: 0.1, C: S8 },
];

export const fact018VenonaScenes = scenes;
export const Fact018Venona: React.FC = () => <Movie movie="fact-018-venona" look="spy" scenes={scenes} musicVolume={0.16} />;
