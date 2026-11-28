/* Spy Facts #7 — CORONA: spy-satellite film caught in mid-air.
 * Source: cia.gov museum, "CORONA: America's First Imaging Satellite Program" and "CORONA Film". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, pop, rand, shake, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp } from "../facts/art";

const H = { file: "SPY FILE 007", year: "1960", title: "THE CATCH FROM SPACE" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const sec = (f: number) => f / FPS;

/* ---------------------------------------------------------- illustrations */
const Sky: React.FC<{ drift?: number }> = ({ drift = 0 }) => (
  <g>
    <defs>
      <linearGradient id="cor-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3d7fc4" />
        <stop offset="1" stopColor="#a9d4f2" />
      </linearGradient>
    </defs>
    <rect width={760} height={600} fill="url(#cor-sky)" />
    {[0, 1, 2, 3].map((i) => {
      const x = ((i * 230 - drift * (40 + i * 12)) % 1000 + 1000) % 1000 - 120;
      return (
        <g key={i} opacity={0.9}>
          <ellipse cx={x} cy={110 + i * 70} rx={90} ry={26} fill="#fff" />
          <ellipse cx={x + 50} cy={98 + i * 70} rx={60} ry={24} fill="#fff" />
        </g>
      );
    })}
    {/* Pacific */}
    <rect x={0} y={500} width={760} height={100} fill="#1f5f8f" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={i} d={`M${i * 90 - 20} ${530 + (i % 3) * 18} q20 -10 40 0`} stroke="#bfe4ff" strokeWidth={4} fill="none" />
    ))}
  </g>
);

const Space: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#070b18" />
    {Array.from({ length: 50 }, (_, i) => (
      <circle key={i} cx={((rand(i) + 1) / 2) * 760} cy={((rand(i + 50) + 1) / 2) * 420} r={i % 7 ? 2 : 3.5} fill="#fff" opacity={0.8} />
    ))}
    {/* Earth arc */}
    <ellipse cx={380} cy={1060} rx={760} ry={560} fill="#1f5f8f" stroke="#7fd3ff" strokeWidth={8} />
    <path d="M60 560 Q160 520 260 540 Q330 500 420 530 Q520 505 600 540 L620 600 L40 600 Z" fill="#3f7a46" opacity={0.85} />
  </g>
);

/** Film-return capsule ("bucket") with optional parachute. Center at (x,y). */
const Capsule: React.FC<{ x: number; y: number; s?: number; chute?: number; glow?: boolean }> = ({ x, y, s = 1, chute = 1, glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {chute > 0 && (
      <g transform={`translate(0 -20) scale(${chute}) translate(0 20)`}>
        <line x1={-70} y1={-110} x2={-14} y2={-22} stroke="#0b0b0b" strokeWidth={3} />
        <line x1={70} y1={-110} x2={14} y2={-22} stroke="#0b0b0b" strokeWidth={3} />
        <line x1={0} y1={-130} x2={0} y2={-22} stroke="#0b0b0b" strokeWidth={3} />
        <path d="M-90 -110 Q0 -200 90 -110 Q60 -124 30 -112 Q0 -126 -30 -112 Q-60 -124 -90 -110 Z" fill="#ff7a1a" {...O} />
        <path d="M-30 -112 Q-10 -180 0 -156 Q10 -180 30 -112" fill="#fff" opacity={0.9} />
      </g>
    )}
    {glow && <circle cx={0} cy={0} r={50} fill="#ffd23f" opacity={0.35} />}
    <path d="M-28 -22 L28 -22 L34 20 Q0 40 -34 20 Z" fill="#c9ced6" {...O} />
    <rect x={-30} y={-6} width={60} height={8} fill="#ff4d4d" stroke="#0b0b0b" strokeWidth={3} />
  </g>
);

/** Cargo plane, side view, flying left, with a trapeze hook hanging behind. */
const Plane: React.FC<{ x: number; y: number; s?: number; hook?: boolean }> = ({ x, y, s = 1, hook = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {hook && (
      <g>
        <line x1={60} y1={14} x2={150} y2={110} stroke="#0b0b0b" strokeWidth={5} />
        <line x1={90} y1={14} x2={180} y2={110} stroke="#0b0b0b" strokeWidth={5} />
        <line x1={140} y1={110} x2={192} y2={110} stroke="#0b0b0b" strokeWidth={6} />
        {[150, 162, 174, 186].map((hx) => (
          <path key={hx} d={`M${hx} 110 q0 14 -8 14`} stroke="#0b0b0b" strokeWidth={3} fill="none" />
        ))}
      </g>
    )}
    <path d="M-130 0 Q-150 -18 -110 -26 L120 -26 Q150 -26 160 -6 L200 -60 L220 -60 L210 0 Q160 18 100 16 L-100 16 Q-130 14 -130 0 Z" fill="#8a96a3" {...O} />
    <path d="M-30 -24 L40 -24 L10 -6 Z" fill="#5d6773" {...O} />
    <path d="M-60 -2 L60 -2 L90 30 L-40 30 Z" fill="#6c7784" {...O} />
    {[-90, -64, -38].map((wx) => (
      <circle key={wx} cx={wx} cy={-10} r={7} fill="#bfe4ff" stroke="#0b0b0b" strokeWidth={3} />
    ))}
    <text x={40} y={8} fontFamily="Share Tech Mono" fontSize={20} fill="#0b0b0b">
      USAF
    </text>
  </g>
);

const Satellite: React.FC<{ x: number; y: number; s?: number; flash?: boolean; rot?: number }> = ({ x, y, s = 1, flash, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-30} width={300} height={60} rx={26} fill="#c9ced6" {...O} />
    {[-110, -60, -10, 40, 90].map((bx) => (
      <line key={bx} x1={bx} y1={-30} x2={bx} y2={30} stroke="#0b0b0b" strokeWidth={3} opacity={0.5} />
    ))}
    <path d="M150 -26 L196 -18 L196 18 L150 26 Z" fill="#c9ced6" {...O} />
    {/* camera lens pointing down */}
    <circle cx={-20} cy={34} r={16} fill="#20252c" stroke="#0b0b0b" strokeWidth={4} />
    <circle cx={-20} cy={34} r={6} fill="#38f2ff" />
    {flash && <polygon points="-20,40 -160,330 120,330" fill="#ffffff" opacity={0.28} />}
    <text x={-120} y={10} fontFamily="Share Tech Mono" fontSize={22} fill="#0b0b0b">
      CORONA
    </text>
  </g>
);

/* ------------------------------------------------------------------ scenes */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const cy = tween(f, [0, 5.8], [150, 300], (x) => x);
  const px = tween(f, [0, 5.8], [700, 400], (x) => x);
  const zoom = 1 + tween(f, [3.6, 5.6], [0, 0.12]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="EXHIBIT #7">
          <g transform={`translate(380 300) scale(${zoom}) translate(-380 -300)`}>
            <Sky drift={t} />
            <Capsule x={330 + Math.sin(t * 2) * 8} y={cy} s={1.1} />
            <Plane x={px} y={400} s={0.9} />
          </g>
        </Polaroid>
        <RubberStamp text="ONE SHOT" x={800} y={500} rot={10} at={0.5} />
        <Redacted text="OBJECT: FILM FROM SPACE" x={130} y={1570} at={1.4} />
        <Redacted text="TOOL: ONE PLANE" x={130} y={1650} at={3.0} />
      </FileScene>
      <Sfx name="bass-hit" at={0.05} />
      <Sfx name="whoosh" at={0.3} volume={0.5} />
      <Sfx name="sting" at={0.5} volume={0.5} />
      <Sfx name="heartbeat" at={2.2} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const sx = tween(f, [0, 5.4], [150, 610], (x) => x);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="CODENAME" rot={2}>
          <Space />
          <Satellite x={sx} y={210 + Math.sin(t * 1.6) * 10} s={0.9} rot={-4} />
          <g opacity={tween(f, [2.4, 2.8], [0, 1])} transform={`translate(380 360) scale(${pop(f, 2.4)})`}>
            <rect x={-230} y={-44} width={460} height={88} rx={10} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={5} />
            <text x={0} y={18} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#0b0b0b">
              "SCIENCE PROGRAM"
            </text>
          </g>
        </Polaroid>
        <RubberStamp text="TOP SECRET" x={760} y={470} rot={9} at={0.4} size={60} />
        <RubberStamp text="COVER STORY" x={560} y={960} rot={-6} at={3.2} size={58} />
        <Redacted text="CODENAME: CORONA" x={130} y={1570} at={0.9} />
        <Redacted text="PUBLIC NAME: DISCOVERER" x={130} y={1650} at={2.9} />
      </FileScene>
      <Sfx name="scan" at={0.1} volume={0.4} />
      <Sfx name="pop" at={2.4} volume={0.5} />
      <Sfx name="sting" at={3.2} volume={0.4} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const flashes = [0.6, 1.5, 2.4];
  const flash = flashes.some((a) => t >= a && t < a + 0.25);
  const drop = tween(f, [3.0, 5.4], [0, 1], (x) => x);
  const chute = tween(f, [4.0, 4.4], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE DROP" rot={-1}>
          <Space />
          <Satellite x={380} y={150} s={0.95} flash={flash} />
          {t >= 3.0 && <Capsule x={360 + drop * 40} y={190 + drop * 300} s={0.9} chute={chute} glow={t < 3.4} />}
          {/* photo frames popping */}
          {flashes.map((a, i) => (
            <g key={a} opacity={t >= a ? 1 : 0} transform={`translate(${70 + i * 90} 60) scale(${pop(f, a)})`}>
              <rect x={0} y={0} width={70} height={52} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={3} />
              <rect x={6} y={6} width={58} height={36} fill="#5f6b55" />
            </g>
          ))}
        </Polaroid>
        <Redacted text="TARGET: SOVIET UNION" x={130} y={1570} at={0.7} />
        <Redacted text="DELIVERY: PARACHUTE" x={130} y={1650} at={3.4} />
      </FileScene>
      {flashes.map((a) => (
        <Sfx key={a} name="click" at={a} />
      ))}
      <Sfx name="slide-down" at={3.0} volume={0.5} />
      <Sfx name="pop" at={4.0} volume={0.5} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const SN = 2.3;
  const px = tween(f, [0, SN], [900, 300], (x) => x) + tween(f, [SN, 4.8], [0, -260], (x) => x);
  const caught = t >= SN;
  const { x: sx, y: sy } = shake(f, SN, 14, 0.5);
  const cx = caught ? px + 160 : 360;
  const cy = caught ? 400 + 130 - tween(f, [SN + 0.4, 4.6], [0, 70]) : tween(f, [0, SN], [250, 400 + 130]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CATCH" rot={1}>
          <g transform={`translate(${sx} ${sy})`}>
            <Sky drift={t * 2} />
            <Capsule x={cx} y={cy + 30} s={0.8} chute={caught ? 0.7 : 1} />
            <Plane x={px} y={400} s={0.9} />
          </g>
        </Polaroid>
        <RubberStamp text="CAUGHT" x={760} y={520} rot={-10} at={SN} size={72} />
        <Redacted text="WHERE: OVER THE PACIFIC" x={130} y={1570} at={0.5} />
        <Redacted text="TOOL: TRAPEZE HOOK" x={130} y={1650} at={2.6} />
      </FileScene>
      <Sfx name="whoosh" at={0.1} volume={0.5} />
      <Sfx name="grapple" at={SN} />
      <Sfx name="bass-hit" at={SN} volume={0.6} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="MISSIONS 1-13" rot={-2}>
          <rect width={760} height={600} fill="#24324a" />
          {Array.from({ length: 13 }, (_, i) => {
            const a = 0.3 + i * 0.2;
            const x = 80 + (i % 5) * 130;
            const y = 90 + Math.floor(i / 5) * 160;
            return (
              <g key={i}>
                <rect x={x - 50} y={y - 50} width={100} height={100} rx={8} fill="#f6f3ea" stroke="#0b0b0b" strokeWidth={4} />
                <text x={x} y={y + 14} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#0b0b0b">
                  {i + 1}
                </text>
                {t >= a && (
                  <g transform={`translate(${x} ${y}) scale(${pop(f, a, 0.25)})`} stroke="#c8102e" strokeWidth={12} strokeLinecap="round">
                    <line x1={-40} y1={-40} x2={40} y2={40} />
                    <line x1={40} y1={-40} x2={-40} y2={40} />
                  </g>
                )}
              </g>
            );
          })}
        </Polaroid>
        <RubberStamp text="FAILED" x={720} y={950} rot={-8} at={3.0} size={80} />
        <Redacted text="USABLE IMAGES: ZERO" x={130} y={1570} at={0.5} />
      </FileScene>
      {Array.from({ length: 13 }, (_, i) => (
        <Sfx key={i} name="tick" at={0.3 + i * 0.2} volume={0.6} />
      ))}
      <Sfx name="sad-trombone" at={3.0} volume={0.35} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = sec(f);
  const u2 = tween(f, [3.6, 4.4], [0, 90]);
  const cor = tween(f, [4.6, 5.6], [0, 400]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="MISSION XIV" rot={2}>
          <rect width={760} height={600} fill="#1d2433" />
          {t < 3.4 ? (
            <g>
              <Sky drift={t} />
              <Capsule x={380} y={300} s={1.6} chute={1} glow />
            </g>
          ) : (
            <g>
              <line x1={80} y1={520} x2={700} y2={520} stroke="#f6f3ea" strokeWidth={4} />
              <rect x={150} y={520 - u2} width={160} height={u2} fill="#8a96a3" stroke="#0b0b0b" strokeWidth={4} />
              <rect x={450} y={520 - cor} width={160} height={cor} fill="#ffd23f" stroke="#0b0b0b" strokeWidth={4} />
              <text x={230} y={570} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#f6f3ea">
                ALL U-2s
              </text>
              <text x={530} y={570} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#f6f3ea">
                1 CORONA
              </text>
            </g>
          )}
        </Polaroid>
        <RubberStamp text="SUCCESS" x={770} y={470} rot={10} at={1.2} size={70} />
        <Redacted text="DATE: 18 AUG 1960" x={130} y={1570} at={0.6} />
        <Redacted text="1 MISSION > ALL U-2 FLIGHTS" x={130} y={1650} at={4.6} size={40} />
      </FileScene>
      <Sfx name="ding" at={1.2} />
      <Sfx name="whoosh" at={3.4} volume={0.4} />
      <Sfx name="slide-up" at={3.6} volume={0.4} />
      <Sfx name="slide-up" at={4.6} volume={0.6} />
      <Sfx name="bass-hit" at={5.6} volume={0.6} />
    </>
  );
};

const S7: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 007: CLOSED" rot={-2}>
          <Sky />
          <Capsule x={300} y={320} s={1.2} />
          <Plane x={520} y={420} s={0.8} />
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
  { id: "s4", min: 4.6, voAt: 0.15, C: S4 },
  { id: "s5", min: 4, voAt: 0.15, C: S5 },
  { id: "s6", min: 6, voAt: 0.15, C: S6 },
  { id: "s7", min: 3.6, voAt: 0.15, C: S7 },
];

export const factCoronaScenes = scenes;
export const FactCorona: React.FC = () => <Movie movie="fact-corona" look="spy" scenes={scenes} musicVolume={0.16} />;
