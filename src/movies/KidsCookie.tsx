import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeOut, pop, shake, tween } from "../lib/engine";
import { Balloons, Burst, Cat, Cookie, CookieJar, Kitchen, Mouse, Pillows, Puff, Spoon, bob } from "../kids/art";

const FLOOR = 1640;
const SHELF = 520;
const JAR_X = 830;

const Sparkle: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[0, 1, 2, 3].map((i) => {
        const a = f / 8 + (i * Math.PI) / 2;
        const s = 0.5 + 0.5 * Math.abs(Math.sin(f / 6 + i));
        return (
          <path
            key={i}
            transform={`translate(${x + Math.cos(a) * 170} ${y + Math.sin(a) * 140}) scale(${s})`}
            d="M0 -26 L7 -7 L26 0 L7 7 L0 26 L-7 7 L-26 0 L-7 -7 Z"
            fill="#fff3a3"
            stroke="#1d1d2b"
            strokeWidth={4}
          />
        );
      })}
    </g>
  );
};

/* S1 — hook */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const zoom = tween(f, [0, 3.6], [1, 1.1]);
  return (
    <AbsoluteFill style={{ scale: String(zoom) }}>
      <Stage>
        <Kitchen shelfY={SHELF} />
        <CookieJar x={JAR_X} y={SHELF} s={0.95} />
        <Sparkle x={JAR_X} y={SHELF - 120} />
        <Cat x={360} y={FLOOR + 40} s={1.15} mood="happy" lookX={0.6} lookY={-1} squash={1 + bob(f, 4, 0.02)} />
      </Stage>
      <Sfx name="twinkle" at={0.2} />
      <Sfx name="drumroll" at={1.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S2 — Plan A: jump... splat */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const up = tween(f, [0.9, 1.4], [0, 1], easeOut);
  const slide = tween(f, [1.6, 2.6], [0, 1]);
  const y = FLOOR + 40 - up * 900 + slide * 900;
  const splat = t > 1.4 && t < 1.6;
  return (
    <AbsoluteFill>
      <Stage>
        <Kitchen shelfY={SHELF} />
        <CookieJar x={JAR_X} y={SHELF} s={0.95} />
        <Cat x={560} y={y} s={1} mood={t > 1.4 ? "dizzy" : "determined"} squash={splat ? 0.6 : t < 0.9 ? 0.85 : 1.15 - slide * 0.15} armF={-160} armB={160} lookY={-1} />
        <Burst x={560} y={760} text="SPLAT!" t={t - 1.4} />
      </Stage>
      <Stamp look="kids" text="PLAN A" at={0.2} y={260} color="#4dabf7" />
      <Sfx name="boing" at={0.9} />
      <Sfx name="splat" at={1.4} />
      <Sfx name="slide-down" at={1.6} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S3 — Plan B: pillow tower wobble, crash */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const n = Math.min(6, Math.floor(t / 0.25) + 1);
  const fall = tween(f, [2.9, 3.6], [0, 1], (k) => k * k);
  const catY = FLOOR - n * 110 + fall * 700;
  const sh = shake(f, 3.3, 20, 0.5);
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Kitchen shelfY={SHELF} />
        <CookieJar x={JAR_X} y={SHELF} s={0.95} />
        <Pillows x={560} y={FLOOR} n={n} wobble={t * 6} fall={fall} />
        <Cat x={560 + Math.sin(t * 6 + 3) * 40 * (1 - fall) + fall * 200} y={catY} s={0.8} rot={fall * 120} mood={fall > 0 ? "shock" : "determined"} armF={-150} lookY={-1} />
        <Burst x={540} y={1100} text="CRASH!" t={t - 3.3} />
      </Stage>
      <Stamp look="kids" text="PLAN B" at={0.2} y={260} color="#b197fc" />
      {[0, 0.25, 0.5, 0.75, 1.0, 1.25].map((a) => (
        <Sfx key={a} name="pop" at={a} volume={0.5} />
      ))}
      <Sfx name="wobble" at={1.6} />
      <Sfx name="crash" at={3.3} />
    </AbsoluteFill>
  );
};

/* S4 — Plan C: balloons up, up, up, pop */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const rise = tween(f, [0.2, 2.4], [0, 1], easeOut);
  const popped = t < 2.5 ? 0 : Math.min(5, Math.floor((t - 2.5) / 0.15) + 1);
  const drop = tween(f, [3.2, 3.8], [0, 1], (k) => k * k);
  const y = FLOOR - rise * 820 + drop * 900;
  return (
    <AbsoluteFill>
      <Stage>
        <Kitchen shelfY={SHELF} />
        <CookieJar x={JAR_X} y={SHELF} s={0.95} />
        <g>
          <Balloons x={480 + 70} y={y - 330} popped={popped} />
        </g>
        <Cat x={480} y={y} s={0.8} mood={drop > 0 ? "shock" : "happy"} armF={-170} lookY={-1} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Puff key={i} x={480 + (i - 2) * 90 + 70} y={y - 690} t={(t - 2.5 - i * 0.15) * 3} />
        ))}
      </Stage>
      <Stamp look="kids" text="PLAN C" at={0.2} y={260} color="#ff6b8a" />
      <Sfx name="slide-up" at={0.3} volume={0.6} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Sfx key={i} name="pop" at={2.5 + i * 0.15} />
      ))}
      <Sfx name="slide-down" at={3.2} />
    </AbsoluteFill>
  );
};

/* S5 — Plan D: mega spoon catapult */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fire = 1.3;
  const angle = t < fire ? tween(f, [0.2, fire], [0, -8]) : tween(f, [fire, fire + 0.15], [-8, 45], easeOut);
  const fly = tween(f, [fire + 0.1, fire + 1.3], [0, 1], (k) => k);
  const cx = 230 + fly * (JAR_X - 200 - 230);
  const cy = t < fire + 0.1 ? FLOOR - 120 : FLOOR - 120 - Math.sin(fly * Math.PI * 0.95) * 1100 - fly * (SHELF + 0 - (FLOOR - 120)) * 0.92;
  const landed = fly >= 1;
  return (
    <AbsoluteFill>
      <Stage>
        <Kitchen shelfY={SHELF} />
        <CookieJar x={JAR_X} y={SHELF} s={0.95} />
        <Spoon x={560} y={FLOOR + 40} angle={angle} s={1} />
        <Cat x={landed ? JAR_X - 220 : cx} y={landed ? SHELF + 4 : cy} s={0.55} rot={landed ? 0 : fly * 360} mood={landed ? "happy" : "shock"} />
      </Stage>
      <Stamp look="kids" text="PLAN D" at={0.2} y={260} color="#ffa94d" />
      <Sfx name="twang" at={fire} />
      <Sfx name="whoosh" at={fire + 0.1} />
      <Sfx name="boing" at={fire + 1.3} />
    </AbsoluteFill>
  );
};

/* S6 — lid off... Mousey got there first */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const lid = tween(f, [0.4, 0.9], [0, 1], easeOut);
  const reveal = pop(f, 1.0, 0.4);
  const munch = Math.floor(t * 6) % 2 === 0;
  return (
    <AbsoluteFill>
      <Stage>
        <rect width="1080" height="1920" fill="#ffe8d1" />
        <rect x={0} y={1350} width={1080} height={80} fill="#b07a4f" stroke="#1d1d2b" strokeWidth={8} />
        <CookieJar x={620} y={1360} s={2.6} lid={lid} cookie={false} />
        <g transform={`translate(620 ${1330}) scale(${1.9 * reveal})`}>
          <Mouse x={0} y={0} mood="smug" armF={-70}>
            <Cookie x={10} y={-20} s={0.75} bite={t > 1.8} />
          </Mouse>
        </g>
        <Cat x={170} y={1500} s={1.0} mood={t > 1.2 ? "shock" : "happy"} armF={-60} squash={munch && t > 1.2 ? 1.03 : 1} />
      </Stage>
      <Stamp look="kids" text="MOUSEY?!" at={1.2} y={260} color="#ffe14d" />
      <Sfx name="pop" at={0.6} />
      <Sfx name="record-scratch" at={1.1} />
      <Sfx name="burp-small" at={2.4} />
    </AbsoluteFill>
  );
};

/* S7 — the vote (loops back to the hungry cat) */
const S7: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <rect x={0} y={0} width={540} height={1920} fill="#ff9f43" />
        <rect x={540} y={0} width={540} height={1920} fill="#a4b0be" />
        <rect x={530} y={0} width={20} height={1920} fill="#1d1d2b" />
        <g transform={`translate(0 ${-pop(f, 0.2) * 0})`}>
          <Cat x={270} y={980} s={0.95 * pop(f, 0.2)} mood="sad" lookX={0.5} />
          <Mouse x={810} y={940} s={2.2 * pop(f, 0.45)} mood="smug" />
        </g>
        <text x={270} y={1100} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill="#fff" stroke="#1d1d2b" strokeWidth={12} paintOrder="stroke">CAT</text>
        <text x={810} y={1100} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={110} fill="#fff" stroke="#1d1d2b" strokeWidth={12} paintOrder="stroke">MOUSE</text>
      </Stage>
      <Stamp look="kids" text="WHO GETS IT?" at={0.6} y={260} color="#ffe14d" size={130} />
      <Sfx name="ding" at={0.2} />
      <Sfx name="ding" at={0.45} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.6, voAt: 0.3, C: S1 },
  { id: "s2", min: 4.2, voAt: 0.2, C: S2 },
  { id: "s3", min: 4.6, voAt: 0.2, C: S3 },
  { id: "s4", min: 4.4, voAt: 0.2, C: S4 },
  { id: "s5", min: 4.4, voAt: 0.2, C: S5 },
  { id: "s6", min: 4.4, voAt: 0.3, C: S6 },
  { id: "s7", min: 4.4, voAt: 0.6, C: S7 },
];

export const kidsCookieScenes = scenes;
export const KidsCookie: React.FC = () => <Movie movie="kids-cookie" look="kids" scenes={scenes} musicVolume={0.2} />;
