import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import {
  Banana,
  BananaPeel,
  Bench,
  Burst,
  Cat,
  DizzyStars,
  Dog,
  Grandpa,
  Monkey,
  Park,
  SpeedLines,
  bob,
} from "../kids/art";

const G = 1450; // ground line

/* S1 — hook: the banana peel */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const p = pop(f, 0.1, 0.5);
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        <BananaPeel x={540} y={1560} s={3.2 * p} rot={Math.sin(f / 4) * 3} />
      </Stage>
      <Stamp look="kids" text="UH-OH!" at={0.2} y={330} size={190} color="#ffe14d" />
      <Sfx name="slide-down" at={0.1} />
      <Sfx name="boing" at={0.5} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S2 — Grandpa hops over it, smug */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const x = tween(f, [0, 2.6], [-200, 760], (t) => t);
  const hop = tween(f, [1.3, 1.9], [0, 1]);
  const y = G + 60 - Math.sin(hop * Math.PI) * 260;
  const air = hop > 0 && hop < 1;
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        <BananaPeel x={560} y={G + 110} s={1.3} />
        <Grandpa x={x} y={y} s={0.95} walk={air ? 0 : f / 3} mood={air || hop >= 1 ? "smug" : "happy"} armF={air ? -120 : -10} armB={air ? 60 : 10} />
      </Stage>
      <Stamp look="kids" text="NOT TODAY!" at={1.6} y={300} />
      <Sfx name="boing" at={1.3} />
      <Sfx name="honk" at={2.0} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S3 — hup, hup, hooray: three peels */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const x = tween(f, [0, 3.4], [-150, 1000], (k) => k);
  const peels = [300, 540, 780];
  // hop whenever grandpa is near a peel
  let lift = 0;
  for (const px of peels) {
    const dx = (x - px) / 130;
    if (Math.abs(dx) < 1) lift = Math.max(lift, Math.cos((dx * Math.PI) / 2));
  }
  const spin = tween(f, [2.6, 3.2], [0, 360]);
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        {peels.map((px) => (
          <BananaPeel key={px} x={px} y={G + 110} s={1.1} />
        ))}
        <Grandpa x={x} y={G + 60 - lift * 240} s={0.9} walk={lift > 0.1 ? 0 : t * 10} mood="happy" armF={-140 + spin} armB={lift > 0.1 ? 70 : 10} />
      </Stage>
      <Sfx name="boing" at={0.45} />
      <Sfx name="boing" at={1.15} />
      <Sfx name="boing" at={1.85} />
      <Sfx name="yippee" at={2.5} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S4 — a skateboard?! Whoaaa */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const ride = tween(f, [1.0, 3.6], [0, 1], (k) => k * k);
  const x = 300 + ride * 1100;
  const boardIn = tween(f, [0.2, 1.0], [-300, 300], easeOut);
  const wobble = Math.sin(t * 14) * 10 * (t > 1 ? 1 : 0);
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        {t > 1 && <SpeedLines dir={1} opacity={0.6} />}
        <g transform={`translate(${t > 1 ? x - 300 : boardIn - 300} 0)`}>
          <SkateboardOn />
        </g>
        <Grandpa x={t > 1 ? x : 300} y={G + 40 - (t > 1 ? 10 : 0)} s={0.9} rot={wobble} mood={t > 1 ? "shock" : "happy"} armF={t > 1 ? -150 : -10} armB={t > 1 ? 150 : 10} />
      </Stage>
      <Stamp look="kids" text="WHOAAA!" at={1.3} y={300} color="#ff8c42" />
      <Sfx name="whoosh" at={0.2} />
      <Sfx name="slide-up" at={1.0} />
    </AbsoluteFill>
  );
};

const SkateboardOn: React.FC = () => (
  <g>
    <path d="M110 1450 L490 1450" stroke="transparent" />
    <g transform="translate(300 1490)">
      <path d="M-170 -40 Q-190 -40 -190 -60 L-150 -50 L150 -50 L190 -60 Q190 -40 170 -40 Z" fill="#9b5de5" stroke="#1d1d2b" strokeWidth={8} strokeLinejoin="round" />
      <circle cx={-110} cy={-18} r={22} fill="#ffe14d" stroke="#1d1d2b" strokeWidth={8} />
      <circle cx={110} cy={-18} r={22} fill="#ffe14d" stroke="#1d1d2b" strokeWidth={8} />
    </g>
  </g>
);

/* S5 — bonk! bonk! bonk! everybody else slips */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const slipAt = [0.9, 1.6, 2.3];
  const runner = (i: number) => {
    const t0 = slipAt[i] - 0.8;
    const x = tween(f, [t0, slipAt[i]], [-250, 380], (k) => k);
    const fall = tween(f, [slipAt[i], slipAt[i] + 0.25], [0, 1], easeOut);
    return { x: x + fall * 60, rot: -fall * 95, y: G + 120 - Math.sin(fall * Math.PI) * 120, fallen: fall >= 1 };
  };
  const m = runner(0);
  const d = runner(1);
  const c = runner(2);
  const sh = shake(f, 2.3, 14, 0.4);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Park ground={G} />
        <Bench x={830} y={G + 30} />
        <Grandpa x={830} y={G - 40} s={0.8} mood="smug" armF={-40} />
        <BananaPeel x={420} y={G + 130} s={1.2} />
        <Monkey x={m.x} y={m.y} s={0.9} rot={m.rot} mood={m.fallen ? "dizzy" : "happy"} />
        <Dog x={d.x - 60} y={d.y + 20} s={0.7} rot={d.rot} mood={d.fallen ? "dizzy" : "happy"} walk={f / 2} />
        <Cat x={c.x} y={c.y} s={0.7} rot={c.rot} mood={c.fallen ? "dizzy" : "shock"} />
        {m.fallen && <DizzyStars x={m.x - 260} y={G + 20} />}
        {slipAt.map((s, i) => (
          <Burst key={i} x={300 + i * 120} y={1050 - i * 90} text="BONK!" t={f / FPS - s} />
        ))}
      </Stage>
      {slipAt.map((s) => (
        <Sfx key={s} name="bonk" at={s} />
      ))}
      <Sfx name="slide-down" at={0.9} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S6 — Grandpa wins, banana snack, tosses the peel */
const S6: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const toss = tween(f, [end - 1.0, end], [0, 1], (k) => k);
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        <Bench x={600} y={G + 30} />
        <Grandpa x={600} y={G - 40 + bob(f, 5, 6)} s={1.05} mood="happy" armF={toss > 0 ? -150 : -110} cane={false}>
          {toss === 0 && <Banana x={0} y={-40} s={1} rot={-60} />}
        </Grandpa>
        <g opacity={0.9}>
          <Monkey x={160} y={G + 160} s={0.6} rot={-90} mood="dizzy" />
          <Cat x={250} y={G + 260} s={0.55} rot={80} mood="dizzy" />
        </g>
        {toss > 0 && <BananaPeel x={700 - toss * 200} y={900 - Math.sin(toss * Math.PI) * 500 + toss * 600} s={1 + toss * 2} rot={toss * 720} />}
      </Stage>
      <Stamp look="kids" text="GRANDPA WINS!" at={0.3} y={300} color="#69db7c" size={130} />
      <Sfx name="yippee" at={0.3} />
      <Sfx name="whoosh" at={end - 1.0} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S7 — loop: the peel lands right back where we started */
const S7: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const land = pop(f, 0, 0.4);
  const end = d / FPS;
  return (
    <AbsoluteFill>
      <Stage>
        <Park ground={G} />
        <BananaPeel x={540} y={1560} s={3.2 * land} rot={Math.sin(f / 4) * 3} />
      </Stage>
      <Stamp look="kids" text="WHO SLIPS NEXT?" at={0.6} y={300} size={120} color="#ffe14d" />
      <Sfx name="splat" at={0} />
      <Sfx name="slide-down" at={end - 1.0} volume={0.6} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.2, voAt: 0.3, C: S1 },
  { id: "s2", min: 4.8, voAt: 0.3, C: S2 },
  { id: "s3", min: 4.4, voAt: 0.3, C: S3 },
  { id: "s4", min: 4.6, voAt: 0.3, C: S4 },
  { id: "s5", min: 5.0, voAt: 0.8, C: S5 },
  { id: "s6", min: 4.6, voAt: 0.3, C: S6 },
  { id: "s7", min: 4.8, voAt: 0.6, C: S7 },
];

export const kidsBananaScenes = scenes;
export const KidsBanana: React.FC = () => <Movie movie="kids-banana" look="kids" scenes={scenes} musicVolume={0.2} />;
