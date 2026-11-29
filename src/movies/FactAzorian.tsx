/* Spy Facts #10 — Project AZORIAN: the CIA's secret attempt to lift Soviet submarine K-129.
 * Source: cia.gov museum, "Project AZORIAN" (https://www.cia.gov/legacy/museum/exhibit/project-azorian/). */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, shake, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp } from "../facts/art";

const H = { file: "SPY FILE 010", year: "1974", title: "THE CLAW" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const sec = (f: number) => f / FPS;

/* ---------------------------------------------------------- illustrations */
/** Ocean cross-section: sky strip at top, water getting darker, sea floor at the bottom. */
const Ocean: React.FC<{ floor?: boolean }> = ({ floor = true }) => (
  <g>
    <defs>
      <linearGradient id="az-sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a78a8" />
        <stop offset="0.5" stopColor="#123f63" />
        <stop offset="1" stopColor="#06182a" />
      </linearGradient>
    </defs>
    <rect width={760} height={110} fill="#9cc9e8" />
    <rect y={110} width={760} height={490} fill="url(#az-sea)" />
    {Array.from({ length: 10 }, (_, i) => (
      <path key={i} d={`M${i * 80 - 10} 112 q20 -10 40 0`} stroke="#d9f1ff" strokeWidth={4} fill="none" />
    ))}
    {Array.from({ length: 18 }, (_, i) => (
      <circle key={i} cx={((rand(i + 7) + 1) / 2) * 760} cy={160 + ((rand(i + 31) + 1) / 2) * 340} r={3} fill="#bfe4ff" opacity={0.25} />
    ))}
    {floor && <path d="M0 560 Q190 540 380 556 Q570 572 760 548 L760 600 L0 600 Z" fill="#3b3226" {...O} />}
  </g>
);

/** The ship: hull, derrick tower, docking well. Waterline at (x,y). */
const Ship: React.FC<{ x: number; y: number; s?: number; sign?: boolean }> = ({ x, y, s = 1, sign = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* derrick */}
    <path d="M-30 -40 L-12 -150 L12 -150 L30 -40" fill="none" stroke="#0b0b0b" strokeWidth={6} />
    {[-110, -80, -55].map((yy, i) => (
      <line key={yy} x1={-22 + i * 3} y1={yy} x2={22 - i * 3} y2={yy} stroke="#0b0b0b" strokeWidth={4} />
    ))}
    <rect x={-16} y={-162} width={32} height={14} fill="#c8102e" stroke="#0b0b0b" strokeWidth={3} />
    {/* hull */}
    <path d="M-200 -40 L200 -40 L176 14 L-184 14 Z" fill="#e8e3d6" {...O} />
    <rect x={-200} y={-12} width={400} height={10} fill="#c8102e" />
    <rect x={-170} y={-80} width={80} height={40} fill="#f6f3ea" {...O} />
    {[-160, -138, -116].map((wx) => (
      <rect key={wx} x={wx} y={-70} width={14} height={12} fill="#9cc9e8" stroke="#0b0b0b" strokeWidth={2} />
    ))}
    {sign && (
      <g transform="translate(110 -88)">
        <rect x={-80} y={-26} width={160} height={52} rx={6} fill="#ffd23f" stroke="#0b0b0b" strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={26} fill="#0b0b0b">
          HUGHES
        </text>
      </g>
    )}
  </g>
);

/** Soviet trawler watching, with a pair of binoculars glinting. */
const Watcher: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const f = useCurrentFrame();
  const glint = Math.floor(f / 12) % 3 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-90 -24 L90 -24 L76 12 L-80 12 Z" fill="#5a6470" {...O} />
      <rect x={-40} y={-60} width={60} height={36} fill="#6c7784" {...O} />
      <line x1={30} y1={-24} x2={30} y2={-90} stroke="#0b0b0b" strokeWidth={4} />
      <rect x={30} y={-90} width={34} height={20} fill="#c8102e" stroke="#0b0b0b" strokeWidth={3} />
      <circle cx={-10} cy={-44} r={8} fill={glint ? "#fff6a8" : "#20252c"} stroke="#0b0b0b" strokeWidth={3} />
    </g>
  );
};

/** Golf-class style submarine silhouette. Center at (x,y). */
const Sub: React.FC<{ x: number; y: number; s?: number; rot?: number; half?: "all" | "front" | "back"; hatches?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  half = "all",
  hatches = false,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {half !== "back" && (
      <g>
        <path d="M-200 0 Q-200 -30 -150 -32 L0 -32 L0 32 L-150 32 Q-200 30 -200 0 Z" fill="#4a5058" {...O} />
        <path d="M-90 -32 L-80 -78 L-10 -78 L0 -32 Z" fill="#3a3f46" {...O} />
        {hatches &&
          [-70, -48, -26].map((hx) => <rect key={hx} x={hx} y={-74} width={14} height={10} fill="#ffd23f" stroke="#0b0b0b" strokeWidth={2} />)}
      </g>
    )}
    {half !== "front" && (
      <g>
        <path d="M0 -32 L150 -32 Q210 -20 220 0 Q210 20 150 32 L0 32 Z" fill="#4a5058" {...O} />
        <path d="M200 -8 L250 -40 L250 40 L200 8 Z" fill="#3a3f46" {...O} />
      </g>
    )}
  </g>
);

/** Capture vehicle: a claw on the end of a pipe string. Pipe top at y=0, claw at (x, depth). */
const Claw: React.FC<{ x: number; depth: number; close?: number; s?: number }> = ({ x, depth, close = 0, s = 1 }) => {
  const segs = Math.max(1, Math.floor(depth / 40));
  const open = 1 - close;
  return (
    <g>
      {Array.from({ length: segs }, (_, i) => (
        <rect key={i} x={x - 6} y={110 + (i * (depth - 110)) / segs} width={12} height={(depth - 110) / segs - 3} fill="#9aa4ae" stroke="#0b0b0b" strokeWidth={2} />
      ))}
      <g transform={`translate(${x} ${depth}) scale(${s})`}>
        <rect x={-110} y={-14} width={220} height={28} rx={6} fill="#c9ced6" {...O} />
        {[-90, -45, 0, 45, 90].map((cx) => (
          <path
            key={cx}
            d={`M${cx} 14 Q${cx + (cx <= 0 ? -30 : 30) * open} 60 ${cx + (cx <= 0 ? -10 : 10) * open + (cx <= 0 ? 14 : -14) * close} 96`}
            fill="none"
            stroke="#0b0b0b"
            strokeWidth={12}
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
  );
};

const DepthGauge: React.FC<{ value: number }> = ({ value }) => (
  <g transform="translate(24 130)">
    <rect x={0} y={0} width={200} height={64} rx={8} fill="rgba(2,10,20,0.85)" stroke="#38f2ff" strokeWidth={3} />
    <text x={100} y={44} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={34} fill="#38f2ff">
      {Math.round(value).toLocaleString("en-US")} FT
    </text>
  </g>
);

const Nodule: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 16 }) => (
  <ellipse cx={x} cy={y} rx={r} ry={r * 0.7} fill="#2b2620" stroke="#0b0b0b" strokeWidth={3} />
);

/* ------------------------------------------------------------------ scenes */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const depth = tween(f, [0, 3.2], [140, 470], (x) => x);
  const close = tween(f, [3.2, 3.8], [0, 1]);
  const zoom = 1 + tween(f, [6.0, 8.8], [0, 0.35]);
  const { x: sx, y: sy } = shake(f, 3.8, 10, 0.4);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #10">
          <g transform={`translate(${sx} ${sy}) translate(300 480) scale(${zoom}) translate(-300 -480)`}>
            <Ocean />
            <Sub x={300} y={528} s={0.7} rot={-4} />
            <Claw x={300} depth={depth} close={close} s={0.75} />
            <Ship x={300} y={112} s={0.62} />
            <g opacity={tween(f, [2.4, 2.9], [0, 1])}>
              <Watcher x={500 + Math.sin(t) * 6} y={110} s={0.6} />
            </g>
            <DepthGauge value={tween(f, [0, 3.2], [0, 16500], (x) => x)} />
          </g>
        </Polaroid>
        <RubberStamp text="ONE CLAW" x={780} y={660} rot={10} at={0.5} size={60} />
        <RubberStamp text="WATCHED" x={760} y={960} rot={-8} at={4.6} size={62} />
        <Redacted text="DEPTH: 16,500 FT" x={130} y={1570} at={1.4} />
        <Redacted text="NEARBY: SOVIET SHIPS" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="bass-hit" at={0.05} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="slide-down" at={0.6} volume={0.4} />
      <Sfx name="grapple" at={3.8} />
      <Sfx name="heartbeat" at={5.2} />
      <Sfx name="whoosh" at={6.0} volume={0.4} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sink = tween(f, [0.6, 4.2], [0, 1], (x) => x);
  const rot = tween(f, [0.6, 4.2], [0, 18]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="1968" rot={2}>
          <Ocean />
          <Sub x={380} y={170 + sink * 330} s={0.85} rot={rot} hatches />
          {Array.from({ length: 6 }, (_, i) => {
            const p = ((sec(f) * 0.8 + i / 6) % 1);
            return <circle key={i} cx={380 + rand(i) * 80} cy={170 + sink * 330 - p * 160} r={6 + (i % 3) * 3} fill="#bfe4ff" opacity={(1 - p) * 0.7} />;
          })}
        </Polaroid>
        <RubberStamp text="LOST" x={780} y={500} rot={8} at={3.8} size={84} />
        <Redacted text="SUB: K-129" x={130} y={1570} at={0.5} />
        <Redacted text="ON BOARD: NUCLEAR MISSILES" x={130} y={1650} at={2.6} size={40} />
      </FileScene>
      <Sfx name="alarm" at={0.2} volume={0.35} />
      <Sfx name="slide-down" at={0.8} volume={0.5} />
      <Sfx name="bass-hit" at={3.8} volume={0.6} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE COVER STORY" rot={-1}>
          <Ocean />
          {[120, 210, 330, 460, 590, 680].map((nx, i) => (
            <g key={nx} opacity={t >= 0.4 + i * 0.25 ? 1 : 0}>
              <Nodule x={nx} y={552} r={14 + (i % 3) * 4} />
            </g>
          ))}
          <Ship x={380 + Math.sin(t * 1.4) * 6} y={112} s={0.95} sign />
          <g opacity={tween(f, [1.0, 1.4], [0, 1])} transform={`translate(380 330) scale(${pop(f, 1.0)})`}>
            <rect x={-230} y={-44} width={460} height={88} rx={10} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={5} />
            <text x={0} y={16} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={38} fill="#0b0b0b">
              "SEA-FLOOR MINING"
            </text>
          </g>
        </Polaroid>
        <RubberStamp text="COVER STORY" x={560} y={960} rot={-6} at={2.2} size={58} />
        <Redacted text="FRONT: HOWARD HUGHES" x={130} y={1570} at={0.6} />
        <Redacted text="REAL JOB: THE SUB" x={130} y={1650} at={2.8} />
      </FileScene>
      <Sfx name="record-scratch" at={0.2} volume={0.4} />
      <Sfx name="pop" at={1.0} volume={0.5} />
      <Sfx name="sting" at={2.2} volume={0.4} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const GRAB = 4.2;
  const steps = Math.min(7, Math.floor(t / 0.55));
  const depth = 150 + steps * 50 + (t < 0.55 * 7 ? ((t % 0.55) / 0.55) * 50 : 0);
  const d = Math.min(depth, 500);
  const close = tween(f, [GRAB - 0.3, GRAB + 0.2], [0, 1]);
  const { x: sx, y: sy } = shake(f, GRAB, 12, 0.5);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE GRAB" rot={1}>
          <g transform={`translate(${sx} ${sy})`}>
            <Ocean />
            <Sub x={380} y={528} s={0.7} rot={-4} />
            <Claw x={380} depth={d} close={close} s={0.75} />
            <Ship x={380} y={112} s={0.62} />
            <g transform="translate(40 130)">
              <rect x={0} y={0} width={190} height={64} rx={8} fill="rgba(2,10,20,0.85)" stroke="#ffd23f" strokeWidth={3} />
              <text x={95} y={44} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={34} fill="#ffd23f">
                PIPE x{steps + 1}
              </text>
            </g>
          </g>
        </Polaroid>
        <RubberStamp text="GRABBED" x={770} y={500} rot={-10} at={GRAB} size={72} />
        <Redacted text="ON SITE: 4 JULY 1974" x={130} y={1570} at={0.5} />
        <Redacted text="PIPE: 60 FT AT A TIME" x={130} y={1650} at={2.2} />
      </FileScene>
      {Array.from({ length: 7 }, (_, i) => (
        <Sfx key={i} name="tick" at={0.55 * (i + 1)} volume={0.6} />
      ))}
      <Sfx name="grapple" at={GRAB} />
      <Sfx name="bass-hit" at={GRAB} volume={0.6} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const BREAK = 1.6;
  const lift = tween(f, [0, BREAK], [500, 340], (x) => x);
  const fall = tween(f, [BREAK, 3.6], [0, 1], (x) => x * x);
  const { x: sx, y: sy } = shake(f, BREAK, 16, 0.6);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="HALFWAY UP" rot={-2}>
          <g transform={`translate(${sx} ${sy})`}>
            <Ocean />
            <Claw x={380} depth={lift} close={1} s={0.75} />
            <Sub x={380} y={lift + 44} s={0.7} rot={-4} half={t < BREAK ? "all" : "front"} />
            {t >= BREAK && <Sub x={380 + fall * 60} y={lift + 44 + fall * 200} s={0.7} rot={-4 + fall * 40} half="back" />}
            <Ship x={380} y={112} s={0.62} />
          </g>
        </Polaroid>
        <RubberStamp text="BROKE APART" x={360} y={980} rot={-6} at={BREAK} size={54} />
        <Redacted text="PART OF IT: BACK TO THE BOTTOM" x={130} y={1570} at={2.0} size={38} />
      </FileScene>
      <Sfx name="slide-up" at={0.1} volume={0.4} />
      <Sfx name="crash" at={BREAK} volume={0.5} />
      <Sfx name="bass-hit" at={BREAK} volume={0.7} />
      <Sfx name="slide-down" at={BREAK + 0.2} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const SWITCH = 2.0;
  const paperY = tween(f, [0.5, 1.8], [330, 120], (x) => x);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption={t < SWITCH ? "THE BREAK-IN" : "COVER BLOWN"} rot={2}>
          {t < SWITCH ? (
            <g>
              <rect width={760} height={600} fill="#2b2a33" />
              <rect x={0} y={460} width={760} height={140} fill="#4a3b2a" />
              {/* safe with door swung open */}
              <rect x={240} y={240} width={220} height={230} fill="#5c6670" {...O} />
              <rect x={260} y={260} width={180} height={190} fill="#15181d" stroke="#0b0b0b" strokeWidth={4} />
              <path d="M460 240 L560 210 L560 500 L460 470 Z" fill="#6c7784" {...O} />
              <circle cx={520} cy={355} r={18} fill="#c9ced6" stroke="#0b0b0b" strokeWidth={4} />
              <g transform={`translate(360 ${paperY}) rotate(${t * 60})`}>
                <rect x={-50} y={-34} width={100} height={68} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={3} />
                <text x={0} y={8} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={18} fill="#c8102e">
                  SECRET
                </text>
              </g>
              <circle cx={640} cy={110} r={40} fill="#ffd23f" opacity={0.25} />
            </g>
          ) : (
            <g transform={`translate(380 300) scale(${pop(f, SWITCH)}) rotate(-4)`}>
              <rect x={-320} y={-250} width={640} height={500} fill="#f3eee0" {...O} />
              <text x={0} y={-170} textAnchor="middle" fontFamily="Bebas Neue" fontSize={64} fill="#0b0b0b">
                THE DAILY NEWS
              </text>
              <line x1={-290} y1={-140} x2={290} y2={-140} stroke="#0b0b0b" strokeWidth={4} />
              <text x={0} y={-60} textAnchor="middle" fontFamily="Bebas Neue" fontSize={86} fill="#0b0b0b">
                SECRET SHIP
              </text>
              <text x={0} y={30} textAnchor="middle" fontFamily="Bebas Neue" fontSize={86} fill="#c8102e">
                EXPOSED
              </text>
              {[90, 130, 170, 210].map((ly) => (
                <line key={ly} x1={-280} y1={ly} x2={280} y2={ly} stroke="#8a8578" strokeWidth={8} />
              ))}
            </g>
          )}
        </Polaroid>
        <RubberStamp text="CANCELLED" x={560} y={990} rot={-6} at={3.0} size={66} />
        <Redacted text="THEFT: HUGHES OFFICE" x={130} y={1570} at={0.6} />
        <Redacted text="MISSION 2: CANCELLED" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="crash" at={0.3} volume={0.4} />
      <Sfx name="whoosh" at={0.6} volume={0.4} />
      <Sfx name="bass-hit" at={SWITCH} volume={0.6} />
      <Sfx name="sting" at={3.0} volume={0.4} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 010: CLOSED" rot={-2}>
          <Ocean />
          <Sub x={380} y={528} s={0.7} rot={-4} />
          <Ship x={380} y={112} s={0.62} sign />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 4, voAt: 0.15, C: S1 },
  { id: "s2", min: 4, voAt: 0.15, C: S2 },
  { id: "s3", min: 4, voAt: 0.15, C: S3 },
  { id: "s4", min: 4.8, voAt: 0.15, C: S4 },
  { id: "s5", min: 4, voAt: 0.15, C: S5 },
  { id: "s6", min: 4, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.6, voAt: 0.15, C: S7 },
];

export const factAzorianScenes = scenes;
export const FactAzorian: React.FC = () => <Movie movie="fact-azorian" look="spy" scenes={scenes} musicVolume={0.16} />;
