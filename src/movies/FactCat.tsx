/* Spy Facts #1 — the CIA's spy cat (1964-1967). Source: cia.gov "Natural Spies". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, tween } from "../lib/engine";
import { BenchTalkers, EndCard, FileScene, ParkScene, Polaroid, Redacted, RubberStamp, SpyCat, Waves } from "../facts/art";

const H = { file: "SPY FILE 001", year: "1964", title: "OPERATION: SPY CAT" };

const S1: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="SUBJECT #1">
        <ParkScene />
        <SpyCat x={250} y={520} s={0.95} mood="smug" />
      </Polaroid>
      <RubberStamp text="CLASSIFIED" x={790} y={500} rot={8} at={0.8} />
      <Redacted text="SUBJECT: 1 CAT" x={130} y={1570} at={1.4} />
      <Redacted text="ENDING: WRONG?" x={130} y={1650} at={2.6} />
    </FileScene>
    <Sfx name="bass-hit" at={0.1} />
    <Sfx name="heartbeat" at={0.8} />
  </>
);

const S2: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="THE WIRING" rot={2}>
        <rect width={760} height={600} fill="#24324a" />
        <SpyCat x={380} y={560} s={1.55} />
      </Polaroid>
      <Redacted text="MIC: IN ONE EAR" x={130} y={1570} at={1.2} />
      <Redacted text="TRANSMITTER: UNDER FUR" x={130} y={1650} at={2.6} />
      <Redacted text="ANTENNA: WOVEN IN" x={130} y={1730} at={4.0} />
    </FileScene>
    <Sfx name="scan" at={0.4} volume={0.5} />
    <Sfx name="beep" at={1.2} />
    <Sfx name="beep" at={2.6} />
  </>
);

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const cx = tween(f, [0.3, 3.5], [-60, 260]);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE PLAN" rot={-1}>
          <ParkScene />
          <BenchTalkers />
          <Waves x={340} y={250} dir={-1} />
          <SpyCat x={cx} y={560} s={0.6} />
        </Polaroid>
        <Redacted text="TARGET: PARK BENCH TALKS" x={130} y={1570} at={1.6} />
      </FileScene>
      <Sfx name="tick" at={0.3} />
      <Sfx name="tick" at={0.9} />
      <Sfx name="whoosh" at={1.6} volume={0.5} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const away = f > 2.0 * FPS;
  const cx = away ? tween(f, [2.0, 4.5], [260, 820]) : 260;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="FIELD TEST" rot={1}>
          <ParkScene />
          <BenchTalkers />
          <SpyCat x={cx} y={560} s={0.6} flip={away} mood={away ? "bored" : "calm"} />
        </Polaroid>
        <RubberStamp text="FAILED" x={790} y={500} rot={8} at={2.6} size={80} />
        <Redacted text="CONTROL OVER CAT: 0%" x={130} y={1570} at={3.0} />
      </FileScene>
      <Sfx name="record-scratch" at={2.0} />
      <Sfx name="snip" at={2.6} volume={0.6} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <Polaroid caption="CASE CLOSED: 1967" rot={-2}>
        <ParkScene night />
        <SpyCat x={380} y={540} s={1.05} wired={false} mood="smug" />
      </Polaroid>
      <RubberStamp text="NOT OPERATIONAL" x={540} y={560} at={1.2} size={60} />
      <Redacted text="REAL MISSIONS: 0" x={130} y={1570} at={2.0} />
      <Redacted text="TAXI STORY: A JOKE" x={130} y={1650} at={5.6} />
    </FileScene>
    <Sfx name="sting" at={1.2} volume={0.6} />
    <Sfx name="record-scratch" at={5.6} volume={0.5} />
  </>
);

const S6: React.FC<SceneProps> = () => (
  <>
    <FileScene {...H}>
      <EndCard>
        <Polaroid caption="FILE 001: CLOSED" rot={2}>
          <ParkScene />
          <SpyCat x={380} y={540} s={1.05} mood="smug" />
        </Polaroid>
        <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
      </EndCard>
    </FileScene>
    <Sfx name="ding" at={0.3} />
    <Sfx name="pop" at={1.4} volume={0.5} />
  </>
);

const scenes: SceneDef[] = [
  { id: "s1", min: 6.0, voAt: 0.4, C: S1 },
  { id: "s2", min: 7.2, voAt: 0.3, C: S2 },
  { id: "s3", min: 6.0, voAt: 0.3, C: S3 },
  { id: "s4", min: 6.2, voAt: 0.3, C: S4 },
  { id: "s5", min: 10.0, voAt: 0.3, C: S5 },
  { id: "s6", min: 7.2, voAt: 0.3, C: S6 },
];

export const factCatScenes = scenes;
export const FactCat: React.FC = () => <Movie movie="fact-cat" look="spy" scenes={scenes} musicVolume={0.16} />;
