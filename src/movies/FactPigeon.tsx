/* Spy Facts #4 — the CIA's camera pigeons (Cold War). Source: cia.gov "Natural Spies". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, rand, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp } from "../facts/art";

const H = { file: "SPY FILE 004", year: "COLD WAR", title: "THE CAMERA PIGEON" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations
 * Drawn in the polaroid's 760x600 photo space. */

/** A pigeon seen from the side. Center of body at (0,0). */
const Pigeon: React.FC<{ x: number; y: number; s?: number; flip?: boolean; flying?: boolean; camera?: boolean }> = ({
  x,
  y,
  s = 1,
  flip = false,
  flying = false,
  camera = false,
}) => {
  const f = useCurrentFrame();
  const flap = flying ? Math.sin(f * 0.9 + x) * 40 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {/* tail */}
      <path d="M-70 -5 L-140 -25 L-140 20 Z" fill="#6f7685" {...O} />
      {/* back wing (flying) */}
      {flying && <path d={`M-10 -20 Q-40 ${-90 - flap} -110 ${-70 - flap} Q-60 -30 -10 -10 Z`} fill="#8a92a3" {...O} />}
      {/* body */}
      <ellipse cx={0} cy={0} rx={80} ry={48} fill="#9aa2b3" {...O} />
      {/* iridescent neck */}
      <path d="M40 -30 Q70 -60 85 -40 Q90 -10 60 10 Z" fill="#4f8f7a" />
      <path d="M48 -18 Q72 -40 82 -26" fill="none" stroke="#8a5aa8" strokeWidth={8} />
      {/* head */}
      <circle cx={82} cy={-52} r={28} fill="#7d8597" {...O} />
      <path d="M106 -52 L128 -46 L106 -40 Z" fill="#e8b87a" {...O} />
      <circle cx={88} cy={-58} r={7} fill="#ff7a2e" />
      <circle cx={89} cy={-58} r={3} fill="#0b0b0b" />
      {/* folded / front wing */}
      {flying ? (
        <path d={`M-5 -15 Q-20 ${-110 - flap} -90 ${-95 - flap} Q-40 -40 -5 0 Z`} fill="#b3bac8" {...O} />
      ) : (
        <path d="M-50 -20 Q10 -30 40 5 Q-10 20 -60 10 Z" fill="#b3bac8" {...O} />
      )}
      {/* wing bars */}
      {!flying && <path d="M-30 -5 L10 0 M-34 5 L6 10" stroke="#3a3f4a" strokeWidth={5} />}
      {/* legs */}
      {!flying && (
        <g stroke="#e06a6a" strokeWidth={6} strokeLinecap="round">
          <line x1={-10} y1={44} x2={-14} y2={72} />
          <line x1={20} y1={44} x2={18} y2={72} />
        </g>
      )}
      {/* chest harness + camera */}
      {camera && (
        <g>
          <path d="M20 -40 Q40 0 30 40" fill="none" stroke="#3b2a1a" strokeWidth={6} />
          <path d="M-20 -44 Q10 10 -10 44" fill="none" stroke="#3b2a1a" strokeWidth={6} />
          <rect x={44} y={-6} width={42} height={30} rx={5} fill="#1b1d22" stroke="#0b0b0b" strokeWidth={4} />
          <circle cx={78} cy={9} r={10} fill="#38f2ff" stroke="#0b0b0b" strokeWidth={3} />
          <circle cx={50} cy={0} r={3} fill="#ff3b4e" />
        </g>
      )}
    </g>
  );
};

const CitySky: React.FC<{ night?: boolean }> = ({ night = false }) => (
  <g>
    <rect width={760} height={600} fill={night ? "#1d2a44" : "#a9d3ee"} />
    {Array.from({ length: 9 }, (_, i) => {
      const h = 120 + ((rand(i + 4) + 1) / 2) * 180;
      return (
        <g key={i}>
          <rect x={i * 88 - 10} y={600 - h} width={80} height={h} fill={night ? "#2c3a5a" : "#7c8aa3"} {...O} />
          {Array.from({ length: Math.floor(h / 50) }, (_, r) => (
            <rect key={r} x={i * 88 + 8} y={620 - h + r * 50} width={44} height={16} fill={night ? "#ffd27a" : "#dbe8f5"} />
          ))}
        </g>
      );
    })}
  </g>
);

/** A walled foreign compound seen from above-ish */
const SecretArea: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#9cb38c" />
    <rect x={160} y={300} width={460} height={240} fill="#c9bfa8" {...O} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={160 + i * 40} y1={300} x2={160 + i * 40} y2={286} stroke="#0b0b0b" strokeWidth={4} />
    ))}
    <rect x={220} y={360} width={140} height={110} fill="#8a8d93" {...O} />
    <rect x={410} y={340} width={160} height={150} fill="#7a7d84" {...O} />
    <rect x={120} y={240} width={40} height={100} fill="#6d6f74" {...O} />
    <rect x={620} y={240} width={40} height={100} fill="#6d6f74" {...O} />
    <text x={390} y={575} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={26} fill="#3a2a1a">
      [ LOCATION REDACTED ]
    </text>
  </g>
);

const Flash: React.FC<{ times: number[] }> = ({ times }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const on = times.some((x) => t >= x && t < x + 0.12);
  return <rect width={760} height={600} fill="#fff" opacity={on ? 0.55 : 0} />;
};

/** Little strip of film frames in the notes area */
const FilmStrip: React.FC<{ at: number[] }> = ({ at }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  return (
    <g transform="translate(130 1500)">
      <rect x={0} y={0} width={820} height={200} fill="#151515" />
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i}>
          <rect x={14 + i * 51} y={10} width={26} height={18} fill="#e9e2cf" />
          <rect x={14 + i * 51} y={172} width={26} height={18} fill="#e9e2cf" />
        </g>
      ))}
      {at.map((a, i) => (
        <g key={i} opacity={t >= a ? 1 : 0}>
          <rect x={30 + i * 200} y={40} width={170} height={120} fill="#9cb38c" />
          <rect x={60 + i * 200} y={80} width={110} height={60} fill="#c9bfa8" stroke="#0b0b0b" strokeWidth={3} />
          <rect x={80 + i * 200} y={92} width={30} height={30} fill="#7a7d84" />
        </g>
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ scenes */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const drift = tween(f, [0, 6], [0, 120]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="SUBJECT #4">
          <CitySky />
          {[0, 1, 2, 3].map((i) => (
            <Pigeon key={i} x={80 + i * 150 + drift} y={130 + (i % 2) * 70} s={0.42} flying />
          ))}
          <Pigeon x={330 + drift} y={300} s={0.62} flying camera />
          <circle cx={350 + drift} cy={300} r={80} fill="none" stroke="#ff3b4e" strokeWidth={6} opacity={f > 1.6 * FPS ? 1 : 0} />
        </Polaroid>
        <RubberStamp text="CLASSIFIED" x={790} y={500} rot={8} at={0.8} />
        <Redacted text="SUBJECT: 1 PIGEON" x={130} y={1570} at={1.4} />
        <Redacted text="GEAR: 1 SPY CAMERA" x={130} y={1650} at={2.8} />
      </FileScene>
      <Sfx name="bass-hit" at={0.1} />
      <Sfx name="whoosh" at={0.4} volume={0.4} />
      <Sfx name="beep" at={1.6} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const sc = tween(f, [0.2, 1.2], [0.6, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE CAMERA" rot={2}>
          <rect width={760} height={600} fill="#24324a" />
          {/* workbench */}
          <rect y={430} width={760} height={170} fill="#5a3b26" />
          <g transform={`translate(380 330) scale(${2.6 * sc})`}>
            <rect x={-42} y={-30} width={84} height={60} rx={8} fill="#1b1d22" stroke="#0b0b0b" strokeWidth={3} />
            <circle cx={22} cy={0} r={18} fill="#38f2ff" stroke="#0b0b0b" strokeWidth={3} />
            <circle cx={22} cy={0} r={8} fill="#0b2a3a" />
            <circle cx={-28} cy={-18} r={4} fill="#ff3b4e" />
            <rect x={-30} y={-42} width={24} height={12} rx={3} fill="#9aa3b2" stroke="#0b0b0b" strokeWidth={2} />
          </g>
          {/* feather for scale */}
          <path d="M120 520 Q200 470 300 500" fill="none" stroke="#e9e2cf" strokeWidth={10} strokeLinecap="round" />
        </Polaroid>
        <Redacted text="BUILT BY: OFFICE OF R&D" x={130} y={1570} at={1.6} />
        <Redacted text="SIZE: TINY  WEIGHT: LIGHT" x={130} y={1650} at={3.2} />
      </FileScene>
      <Sfx name="scan" at={0.3} volume={0.5} />
      <Sfx name="beep" at={1.6} />
      <Sfx name="beep" at={3.2} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE HARNESS" rot={-1}>
        <rect width={760} height={600} fill="#2b3348" />
        <rect y={470} width={760} height={130} fill="#6b5a46" />
        <Pigeon x={370} y={380} s={2.1} camera />
      </Polaroid>
      <Redacted text="MOUNT: CHEST HARNESS" x={130} y={1570} at={1.0} />
    </FileScene>
    <Sfx name="click" at={0.6} />
    <Sfx name="snip" at={1.0} volume={0.4} />
  </>
);

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const px = tween(f, [0.2, 6.4], [-120, 880], (t) => t);
  const shots = [2.0, 3.4, 4.8];
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE MISSION" rot={1}>
          <SecretArea />
          <Pigeon x={px} y={170} s={0.75} flying camera />
          <Flash times={shots} />
        </Polaroid>
        <FilmStrip at={shots} />
      </FileScene>
      <Sfx name="whoosh" at={0.3} volume={0.4} />
      {shots.map((s) => (
        <Sfx key={s} name="click" at={s} />
      ))}
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const spot = f > 2.2 * FPS;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE COVER" rot={-2}>
          <CitySky />
          <rect y={430} width={760} height={40} fill="#5d6371" {...O} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Pigeon key={i} x={90 + i * 145} y={378} s={0.55} flip={i % 2 === 1} camera={i === 3} />
          ))}
          <circle cx={525} cy={378} r={70} fill="none" stroke="#ff3b4e" strokeWidth={6} opacity={spot ? 1 : 0} />
        </Polaroid>
        <RubberStamp text="NOBODY SUSPECTS" x={540} y={490} rot={-6} at={1.2} size={56} />
        <Redacted text="COVER: COMPLETELY COMMON" x={130} y={1570} at={2.2} />
      </FileScene>
      <Sfx name="sting" at={1.2} volume={0.5} />
      <Sfx name="beep" at={2.2} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 004: CLOSED" rot={2}>
          <CitySky night />
          <Pigeon x={380} y={330} s={1.3} camera />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 6.8, voAt: 0.4, C: S1 },
  { id: "s2", min: 6.8, voAt: 0.3, C: S2 },
  { id: "s3", min: 4.4, voAt: 0.3, C: S3 },
  { id: "s4", min: 7.6, voAt: 0.3, C: S4 },
  { id: "s5", min: 5.6, voAt: 0.3, C: S5 },
  { id: "s6", min: 8.0, voAt: 0.3, C: S6 },
];

export const factPigeonScenes = scenes;
export const FactPigeon: React.FC = () => <Movie movie="fact-pigeon" look="spy" scenes={scenes} musicVolume={0.16} />;
