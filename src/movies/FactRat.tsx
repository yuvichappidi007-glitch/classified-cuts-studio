/* Spy Facts #3 — dead-rat dead drops (Cold War). Source: cia.gov "Natural Spies". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, tween } from "../lib/engine";
import { EndCard, FileScene, Polaroid, Rat, Redacted, RubberStamp, SpyCat, Stink } from "../facts/art";

const H = { file: "SPY FILE 003", year: "COLD WAR", title: "THE RAT DROP" };

const Alley: React.FC = () => (
  <g>
    <rect width={760} height={600} fill="#2b2e36" />
    {Array.from({ length: 7 }, (_, r) =>
      Array.from({ length: 6 }, (_, c) => (
        <rect key={`${r}-${c}`} x={c * 130 - (r % 2) * 65} y={r * 62} width={124} height={56} fill="#3a3e48" />
      )),
    )}
    <rect y={430} width={760} height={170} fill="#1d1f24" />
    <rect x={560} y={330} width={120} height={110} rx={8} fill="#4a5d4a" stroke="#0b0b0b" strokeWidth={5} />
    <rect x={550} y={320} width={140} height={22} rx={6} fill="#5d735d" stroke="#0b0b0b" strokeWidth={5} />
  </g>
);

const S1: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="EXHIBIT A">
        <Alley />
        <Rat x={330} y={540} s={1.05} />
        <Stink x={320} y={420} />
      </Polaroid>
      <RubberStamp text="TOP SECRET" x={790} y={500} rot={8} at={0.8} />
      <Redacted text="SUBJECT: 1 DEAD RAT" x={130} y={1570} at={1.6} />
      <Redacted text="CONTENTS: ????" x={130} y={1650} at={3.6} />
    </FileScene>
    <Sfx name="bass-hit" at={0.1} />
    <Sfx name="heartbeat" at={0.8} />
  </>
);

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const p = tween(f, [0.4, 2.4], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="HOW A DEAD DROP WORKS" rot={2}>
          <rect width={760} height={600} fill="#1d2433" />
          {[110, 650].map((x, i) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path d="M-40 470 L-32 330 Q0 310 32 330 L40 470 Z" fill="#2b2f3a" stroke="#0b0b0b" strokeWidth={5} />
              <circle cx={0} cy={296} r={28} fill="#d9a07f" stroke="#0b0b0b" strokeWidth={5} />
              <ellipse cx={0} cy={274} rx={44} ry={9} fill="#111" />
              <path d="M-24 274 Q-22 244 0 242 Q22 244 24 274 Z" fill="#111" />
              <text x={0} y={530} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={30} fill="#efe6cf">{i ? "ASSET" : "OFFICER"}</text>
            </g>
          ))}
          <rect x={340} y={410} width={80} height={60} rx={8} fill="#c9a26b" stroke="#0b0b0b" strokeWidth={5} />
          <text x={380} y={500} textAnchor="middle" fontFamily="Share Tech Mono" fontSize={28} fill="#ffd23f">DROP</text>
          <line x1={160} y1={440} x2={160 + 175 * p} y2={440} stroke="#38f2ff" strokeWidth={6} strokeDasharray="12 10" />
          <line x1={600} y1={440} x2={600 - 175 * Math.max(0, p * 2 - 1)} y2={440} stroke="#38f2ff" strokeWidth={6} strokeDasharray="12 10" />
        </Polaroid>
        <Redacted text="MEETINGS NEEDED: 0" x={130} y={1570} at={2.6} />
      </FileScene>
      <Sfx name="whoosh" at={0.4} volume={0.4} />
      <Sfx name="beep" at={2.6} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const hand = tween(f, [0.6, 1.6], [0, 1]) - tween(f, [2.0, 2.6], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE RULE" rot={-1}>
          <Alley />
          <Rat x={330} y={540} s={1.05} />
          <Stink x={320} y={420} />
          {/* a hand reaching in, then pulling back */}
          <g transform={`translate(${780 - hand * 260} ${250})`}>
            <rect x={0} y={0} width={300} height={70} rx={30} fill="#d9a07f" stroke="#0b0b0b" strokeWidth={5} />
            <rect x={-20} y={-6} width={70} height={82} rx={30} fill="#d9a07f" stroke="#0b0b0b" strokeWidth={5} />
          </g>
        </Polaroid>
        <RubberStamp text="TOO GROSS TO TOUCH" x={540} y={560} at={2.4} size={54} />
      </FileScene>
      <Sfx name="slide-up" at={0.6} volume={0.4} />
      <Sfx name="record-scratch" at={2.0} volume={0.4} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const open = tween(f, [0.5, 1.3], [0, 1]) - tween(f, [3.4, 4.0], [0, 1]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="PREPARATION" rot={1}>
          <rect width={760} height={600} fill="#2a2420" />
          <rect x={60} y={480} width={640} height={30} fill="#5a3b26" />
          <Rat x={400} y={470} s={1.5} open={Math.max(0, open)} stitched={t > 4.0} />
        </Polaroid>
        <Redacted text="1. HOLLOW IT OUT" x={130} y={1570} at={0.6} />
        <Redacted text="2. SEAL THE MESSAGE" x={130} y={1650} at={2.2} />
        <Redacted text="3. SEW IT BACK UP" x={130} y={1730} at={4.0} />
      </FileScene>
      <Sfx name="snip" at={0.5} />
      <Sfx name="click" at={2.2} />
      <Sfx name="snip" at={4.0} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const approach = tween(f, [0.2, 1.8], [-120, 470]);
  const recoil = tween(f, [2.6, 3.4], [0, 1]);
  const cx = approach + recoil * 320;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="PROBLEM: CATS" rot={-2}>
          <Alley />
          <Rat x={250} y={540} s={0.85} stitched />
          {t > 2.2 && (
            <g opacity={tween(f, [2.2, 2.6], [0, 1])}>
              <ellipse cx={250} cy={440} rx={150} ry={70} fill="#9be36b" opacity={0.35} />
              <Stink x={250} y={440} color="#9be36b" />
            </g>
          )}
          <SpyCat x={cx} y={560} s={0.6} wired={false} flip={recoil < 0.5} mood={recoil > 0 ? "bored" : "calm"} />
        </Polaroid>
        <Redacted text="FIX: A SMELL CATS HATE" x={130} y={1570} at={2.6} />
      </FileScene>
      <Sfx name="tick" at={0.4} />
      <Sfx name="smoke" at={2.2} volume={0.5} />
      <Sfx name="boing" at={2.7} volume={0.5} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 003: CLOSED" rot={2}>
          <Alley />
          <Rat x={330} y={540} s={1.05} stitched />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 7.2, voAt: 0.4, C: S1 },
  { id: "s2", min: 6.2, voAt: 0.3, C: S2 },
  { id: "s3", min: 6.0, voAt: 0.3, C: S3 },
  { id: "s4", min: 6.8, voAt: 0.3, C: S4 },
  { id: "s5", min: 6.4, voAt: 0.3, C: S5 },
  { id: "s6", min: 7.4, voAt: 0.3, C: S6 },
];

export const factRatScenes = scenes;
export const FactRat: React.FC = () => <Movie movie="fact-rat" look="spy" scenes={scenes} musicVolume={0.16} />;
