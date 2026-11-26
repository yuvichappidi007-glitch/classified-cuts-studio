/* Spy Facts #5 — the CIA's fake tiger-droppings sensor (Vietnam War). Source: cia.gov "Natural Spies". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, rand, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Redacted, RubberStamp, Stink } from "../facts/art";

const H = { file: "SPY FILE 005", year: "VIETNAM", title: "THE TIGER DROPPINGS" };
const O = { stroke: "#0b0b0b", strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* ---------------------------------------------------------- illustrations */
const Jungle: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <g>
    <rect width={760} height={600} fill={dark ? "#0f2416" : "#3f7a46"} />
    {/* back leaves */}
    {Array.from({ length: 14 }, (_, i) => (
      <ellipse
        key={i}
        cx={(i * 61) % 760}
        cy={60 + ((rand(i) + 1) / 2) * 220}
        rx={90}
        ry={34}
        fill={dark ? "#163a22" : i % 2 ? "#2f6a3a" : "#4c9150"}
        transform={`rotate(${rand(i + 3) * 40} ${(i * 61) % 760} ${60 + ((rand(i) + 1) / 2) * 220})`}
      />
    ))}
    {/* dirt path */}
    <path d="M0 470 Q380 400 760 460 L760 600 L0 600 Z" fill={dark ? "#3a2c1c" : "#8a6a44"} {...O} />
    {/* front grass */}
    {Array.from({ length: 26 }, (_, i) => (
      <path key={i} d={`M${i * 30} 600 l10 -${50 + (i % 4) * 14} l10 ${50 + (i % 4) * 14}`} fill={dark ? "#1f4a2a" : "#5aa35a"} />
    ))}
  </g>
);

/** The disguised sensor: a lumpy brown dropping with a hidden whip antenna. Bottom center at (0,0). */
const Droppings: React.FC<{ x: number; y: number; s?: number; antenna?: boolean; cutaway?: boolean }> = ({
  x,
  y,
  s = 1,
  antenna = true,
  cutaway = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {antenna && <line x1={30} y1={-40} x2={46} y2={-150} stroke="#4a3a28" strokeWidth={4} />}
    <path
      d="M-90 0 Q-100 -40 -60 -44 Q-50 -70 -10 -62 Q20 -84 50 -58 Q92 -54 90 -16 Q96 0 80 0 Z"
      fill="#6b4a2a"
      {...O}
    />
    <path d="M-60 -30 Q-30 -40 0 -32 M10 -40 Q40 -48 66 -30" fill="none" stroke="#3e2a16" strokeWidth={5} />
    {cutaway && (
      <g>
        <path d="M-70 -6 Q-72 -36 -40 -38 L60 -38 Q78 -30 74 -6 Z" fill="#20252c" stroke="#0b0b0b" strokeWidth={4} />
        {[-50, -24, 2].map((cx) => (
          <rect key={cx} x={cx} y={-32} width={20} height={22} rx={3} fill="#f5c451" stroke="#0b0b0b" strokeWidth={3} />
        ))}
        <rect x={30} y={-32} width={34} height={22} fill="#0f4d2c" stroke="#38f2ff" strokeWidth={2} />
        <line x1={46} y1={-32} x2={46} y2={-150} stroke="#38f2ff" strokeWidth={4} />
      </g>
    )}
  </g>
);

const TigerEyes: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  const blink = Math.floor(f / 50) % 4 === 3 && f % 50 < 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-34, 34].map((dx) => (
        <g key={dx}>
          <ellipse cx={dx} cy={0} rx={22} ry={blink ? 2 : 14} fill="#ffd23f" />
          {!blink && <ellipse cx={dx} cy={0} rx={5} ry={12} fill="#0b0b0b" />}
        </g>
      ))}
    </g>
  );
};

const Rings: React.FC<{ x: number; y: number; color?: string }> = ({ x, y, color = "#38f2ff" }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const p = ((f / FPS) * 0.9 + i / 4) % 1;
        return <ellipse key={i} cx={x} cy={y} rx={40 + p * 360} ry={12 + p * 90} fill="none" stroke={color} strokeWidth={5} opacity={1 - p} />;
      })}
    </g>
  );
};

const Footprint: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} fill="#3e2a16" opacity={0.85}>
    <ellipse cx={0} cy={0} rx={12} ry={20} />
    <ellipse cx={0} cy={-28} rx={10} ry={8} />
  </g>
);

const Truck: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-80} width={150} height={70} fill="#4d5a3a" {...O} />
    <rect x={30} y={-60} width={70} height={50} fill="#5c6a46" {...O} />
    <rect x={50} y={-52} width={30} height={20} fill="#a9c7d8" stroke="#0b0b0b" strokeWidth={3} />
    {[-80, 0, 70].map((cx) => (
      <circle key={cx} cx={cx} cy={-6} r={18} fill="#1b1b1b" stroke="#0b0b0b" strokeWidth={4} />
    ))}
  </g>
);

const Counter: React.FC<{ at: number[] }> = ({ at }) => {
  const f = useCurrentFrame();
  const n = at.filter((a) => f / FPS >= a).length;
  return (
    <g transform="translate(560 70)">
      <rect x={0} y={0} width={180} height={70} rx={8} fill="rgba(2,10,20,0.85)" stroke="#38f2ff" strokeWidth={3} />
      <text x={90} y={50} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={40} fill="#38f2ff">
        COUNT {n}
      </text>
    </g>
  );
};

/** Dots and dashes rising from the antenna */
const Pulses: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  const code = [1, 0, 1, 1, 0, 1, 0, 0, 1];
  return (
    <g>
      {code.map((c, i) => {
        const p = ((f / FPS) * 0.6 + i / code.length) % 1;
        const yy = y - p * 260;
        return c ? (
          <circle key={i} cx={x} cy={yy} r={8} fill="#38f2ff" opacity={1 - p} />
        ) : (
          <rect key={i} x={x - 18} y={yy - 5} width={36} height={10} rx={5} fill="#38f2ff" opacity={1 - p} />
        );
      })}
    </g>
  );
};

/** A ruler under the cutaway */
const Ruler: React.FC = () => (
  <g transform="translate(150 520)">
    <rect x={0} y={0} width={460} height={44} fill="#f1e8b8" stroke="#0b0b0b" strokeWidth={3} />
    {Array.from({ length: 24 }, (_, i) => (
      <line key={i} x1={10 + i * 19} y1={0} x2={10 + i * 19} y2={i % 2 ? 14 : 24} stroke="#0b0b0b" strokeWidth={2} />
    ))}
    <text x={230} y={38} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={20} fill="#0b0b0b">
      10.3 cm x 2 cm
    </text>
  </g>
);

/* ------------------------------------------------------------------ scenes */
const S1: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="EXHIBIT #5">
        <Jungle />
        <Droppings x={380} y={500} s={1.6} />
        <Rings x={380} y={490} />
      </Polaroid>
      <RubberStamp text="CLASSIFIED" x={790} y={500} rot={8} at={0.8} />
      <Redacted text="LENGTH: 10.3 CM" x={130} y={1570} at={1.6} />
      <Redacted text="RANGE: UP TO 300 M" x={130} y={1650} at={3.4} />
    </FileScene>
    <Sfx name="bass-hit" at={0.1} />
    <Sfx name="heartbeat" at={0.8} />
  </>
);

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const tx = tween(f, [0.4, 5.4], [-160, 900], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE JUNGLE" rot={2}>
          <Jungle />
          {Array.from({ length: 6 }, (_, i) => (
            <Footprint key={i} x={80 + i * 70} y={540 - (i % 2) * 22} r={80} />
          ))}
          <Truck x={tx} y={480} s={0.9} />
        </Polaroid>
        <Redacted text="WAR: VIETNAM" x={130} y={1570} at={1.2} />
        <Redacted text="GOAL: WATCH WHO MOVES" x={130} y={1650} at={2.8} />
      </FileScene>
      <Sfx name="rain" at={0} volume={0.25} />
      <Sfx name="beep" at={1.2} />
      <Sfx name="beep" at={2.8} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE DISGUISE" rot={-1}>
        <Jungle dark />
        <TigerEyes x={560} y={190} />
        <Droppings x={300} y={500} s={1.8} antenna={false} />
        <g transform="translate(-80 -120)">
          <Stink x={380} y={560} color="#9fbf5f" />
        </g>
      </Polaroid>
      <RubberStamp text="DO NOT TOUCH" x={560} y={480} rot={-8} at={1.8} size={64} />
      <Redacted text="DISGUISE: TIGER DROPPINGS" x={130} y={1570} at={2.4} />
    </FileScene>
    <Sfx name="record-scratch" at={1.6} volume={0.5} />
    <Sfx name="sting" at={1.8} volume={0.5} />
  </>
);

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const steps = [1.2, 2.0, 2.8, 3.6];
  const tx = tween(f, [3.8, 6.6], [-160, 900], (t) => t);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE SENSOR" rot={1}>
          <Jungle />
          <Droppings x={160} y={520} s={0.9} />
          <Rings x={160} y={512} />
          {steps.map((a, i) => (
            <g key={a} opacity={f / FPS >= a ? 1 : 0}>
              <Footprint x={360 + i * 80} y={540 - (i % 2) * 24} r={80} />
            </g>
          ))}
          <Truck x={tx} y={470} s={0.75} />
          <Counter at={[...steps, 4.6]} />
        </Polaroid>
        <Redacted text="DETECTS: PEOPLE, VEHICLES, ANIMALS" x={130} y={1570} at={1.4} size={38} />
        <Redacted text="RANGE: UP TO 300 M" x={130} y={1650} at={3.6} size={38} />
      </FileScene>
      {steps.map((a) => (
        <Sfx key={a} name="tick" at={a} />
      ))}
      <Sfx name="beep" at={4.6} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE CUTAWAY" rot={-2}>
        <rect width={760} height={600} fill="#24324a" />
        <Droppings x={380} y={420} s={2.4} antenna={false} cutaway />
        <Pulses x={490} y={60} />
        <Ruler />
      </Polaroid>
      <Redacted text="POWER: TINY CELLS" x={130} y={1570} at={2.4} />
      <Redacted text="OUTPUT: CODED PULSES" x={130} y={1650} at={5.0} />
    </FileScene>
    <Sfx name="scan" at={0.3} volume={0.5} />
    <Sfx name="beep" at={2.4} />
    <Sfx name="glitch" at={5.0} volume={0.4} />
  </>
);

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 005: CLOSED" rot={2}>
          <Jungle dark />
          <TigerEyes x={560} y={190} />
          <Droppings x={330} y={500} s={1.6} />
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
  { id: "s2", min: 6.0, voAt: 0.3, C: S2 },
  { id: "s3", min: 5.6, voAt: 0.3, C: S3 },
  { id: "s4", min: 7.0, voAt: 0.3, C: S4 },
  { id: "s5", min: 8.6, voAt: 0.3, C: S5 },
  { id: "s6", min: 7.2, voAt: 0.3, C: S6 },
];

export const factTigerScenes = scenes;
export const FactTiger: React.FC = () => <Movie movie="fact-tiger" look="spy" scenes={scenes} musicVolume={0.16} />;
