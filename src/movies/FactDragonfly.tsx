/* Spy Facts #2 — the Insectothopter (1970s). Source: cia.gov "Natural Spies". */
import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, tween } from "../lib/engine";
import { Bumblebee, DroneFly, EndCard, FileScene, Polaroid, Redacted, RubberStamp, Waves } from "../facts/art";

const H = { file: "SPY FILE 002", year: "1970s", title: "INSECTOTHOPTER" };

const Sky: React.FC<{ night?: boolean }> = ({ night }) => (
  <g>
    <rect width={760} height={600} fill={night ? "#162238" : "#a9d6f2"} />
    <rect y={470} width={760} height={130} fill={night ? "#243a26" : "#86c06e"} />
    {/* flowers */}
    {[90, 220, 520, 660].map((x, i) => (
      <g key={x}>
        <line x1={x} y1={600} x2={x} y2={470 - (i % 2) * 30} stroke="#2e6b2e" strokeWidth={6} />
        <circle cx={x} cy={462 - (i % 2) * 30} r={18} fill={i % 2 ? "#ff8fb1" : "#ffd23f"} stroke="#0b0b0b" strokeWidth={4} />
      </g>
    ))}
  </g>
);

const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="SUBJECT #2">
          <Sky />
          <DroneFly x={380 + Math.sin(f / 15) * 40} y={260 + Math.sin(f / 9) * 18} s={1.1} rot={-6} />
        </Polaroid>
        <RubberStamp text="TOP SECRET" x={790} y={500} rot={8} at={0.8} />
        <Redacted text="SIZE: 1 DRAGONFLY" x={130} y={1570} at={1.6} />
        <Redacted text="WEAKNESS: A BREEZE?" x={130} y={1650} at={3.4} />
      </FileScene>
      <Sfx name="bass-hit" at={0.1} />
      <Sfx name="heartbeat" at={0.8} />
    </>
  );
};

const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="THE DISGUISE" rot={2}>
          <rect width={760} height={600} fill="#24324a" />
          <DroneFly x={360} y={300 + Math.sin(f / 9) * 10} s={1.8} />
          <Waves x={350} y={252} />
        </Polaroid>
        <Redacted text="TYPE: LISTENING DEVICE" x={130} y={1570} at={1.0} />
        <Redacted text="COVER: DRAGONFLY" x={130} y={1650} at={2.8} />
      </FileScene>
      <Sfx name="scan" at={0.3} volume={0.5} />
      <Sfx name="beep" at={1.0} />
    </>
  );
};

const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const bx = 80 + ((t * 160) % 620);
  const by = 300 + Math.sin(t * 9) * 120 + Math.sin(t * 23) * 40;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="PLAN A" rot={-1}>
          <Sky />
          <path d="M60 300 L140 180 L210 380 L290 160 L360 400 L440 190 L520 370 L600 200 L700 330" fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="14 12" opacity={0.8} />
          <Bumblebee x={bx} y={by} s={1.1} />
          {t > 3.0 && (
            <g stroke="#c8102e" strokeWidth={26} strokeLinecap="round" opacity={0.9}>
              <line x1={180} y1={120} x2={580} y2={480} />
              <line x1={580} y1={120} x2={180} y2={480} />
            </g>
          )}
        </Polaroid>
        <Redacted text="PLAN A: BUMBLEBEE" x={130} y={1570} at={0.8} />
        <Redacted text="FLIGHT: ERRATIC. GETS SWATTED." x={130} y={1650} at={2.6} size={40} />
      </FileScene>
      <Sfx name="zap" at={0.8} volume={0.4} />
      <Sfx name="snip" at={3.0} />
    </>
  );
};

const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const p = tween(f, [0.6, 6.4], [0, 1], (k) => k);
  const dx = 120 + p * 520;
  const dy = 330 - Math.sin(p * Math.PI) * 120;
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="TEST FLIGHT" rot={1}>
          <Sky />
          <line x1={0} y1={600} x2={dx} y2={dy + 20} stroke="#ff3b4e" strokeWidth={5} opacity={0.9} />
          <line x1={0} y1={600} x2={dx} y2={dy + 20} stroke="#ff3b4e" strokeWidth={16} opacity={0.25} />
          <DroneFly x={dx} y={dy} s={0.75} rot={-8} />
          {/* distance + time meters */}
          <rect x={30} y={30} width={700} height={70} rx={10} fill="rgba(0,0,0,0.6)" />
          <text x={60} y={78} fontFamily="Share Tech Mono" fontSize={40} fill="#38f2ff">
            {`${Math.round(p * 200)} m`}
          </text>
          <text x={700} y={78} textAnchor="end" fontFamily="Share Tech Mono" fontSize={40} fill="#ffd23f">
            {`${Math.round(p * 60)} s`}
          </text>
        </Polaroid>
        <Redacted text="ENGINE: FLAPS THE WINGS" x={130} y={1570} at={1.2} />
        <Redacted text="STEERING: LASER BEAM" x={130} y={1650} at={3.0} />
        <Redacted text="RANGE: 200 M IN 60 SEC" x={130} y={1730} at={5.0} />
      </FileScene>
      <Sfx name="whoosh" at={0.6} volume={0.4} />
      <Sfx name="zap" at={3.0} volume={0.4} />
      <Sfx name="ding" at={6.4} volume={0.5} />
    </>
  );
};

const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const blow = tween(f, [1.4, 3.6], [0, 1], (k) => k * k);
  return (
    <>
      <FileScene {...H}>
        <Polaroid caption="CROSSWIND TEST" rot={-2}>
          <Sky />
          {Array.from({ length: 8 }, (_, i) => {
            const x = ((t * 500 + i * 120) % 900) - 120;
            return <path key={i} d={`M${x} ${80 + i * 55} q60 -20 120 0 t120 0`} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />;
          })}
          <DroneFly x={300 + blow * 520} y={280 + blow * 120} s={0.9} rot={blow * 220} />
        </Polaroid>
        <RubberStamp text="NOT OPERATIONAL" x={540} y={560} at={3.6} size={60} />
        <Redacted text="WIND OVER 5 MPH = OFF COURSE" x={130} y={1570} at={1.6} size={40} />
      </FileScene>
      <Sfx name="smoke" at={0.6} volume={0.6} />
      <Sfx name="whoosh" at={1.4} />
      <Sfx name="sting" at={3.6} volume={0.6} />
    </>
  );
};

const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <FileScene {...H}>
        <EndCard>
          <Polaroid caption="FILE 002: CLOSED" rot={2}>
            <Sky />
            <DroneFly x={380} y={280 + Math.sin(f / 9) * 14} s={1.2} />
          </Polaroid>
          <RubberStamp text="DECLASSIFIED" x={540} y={560} at={0.3} size={70} />
        </EndCard>
      </FileScene>
      <Sfx name="ding" at={0.3} />
      <Sfx name="pop" at={1.4} volume={0.5} />
    </>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 7.4, voAt: 0.4, C: S1 },
  { id: "s2", min: 6.0, voAt: 0.3, C: S2 },
  { id: "s3", min: 6.0, voAt: 0.3, C: S3 },
  { id: "s4", min: 8.2, voAt: 0.3, C: S4 },
  { id: "s5", min: 6.6, voAt: 0.3, C: S5 },
  { id: "s6", min: 7.6, voAt: 0.3, C: S6 },
];

export const factDragonflyScenes = scenes;
export const FactDragonfly: React.FC = () => <Movie movie="fact-dragonfly" look="spy" scenes={scenes} musicVolume={0.16} />;
