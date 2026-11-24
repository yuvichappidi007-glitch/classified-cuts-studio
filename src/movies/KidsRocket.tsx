import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS, Movie, SceneDef, SceneProps, Sfx, Stage, Stamp, easeIn, easeOut, pop, shake, tween } from "../lib/engine";
import { Backyard, Burst, Dog, Kid, Puff, Rocket, Soda, Space, bob } from "../kids/art";

const G = 1500;

/* S1 — hook: 3, 2, 1, BURP! */
const S1: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const count = t < 0.45 ? "3" : t < 0.75 ? "2" : t < 1.05 ? "1" : "";
  return (
    <AbsoluteFill>
      <Stage>
        <Backyard ground={G} />
        <Rocket x={800} y={G + 40} s={0.8} rot={t > 1.25 ? Math.sin(t * 40) * 4 : 0} />
        <Kid x={330} y={G + 60} s={1.05} mood={t > 1.25 ? "shock" : "happy"} armF={-160}>
          <Soda x={0} y={0} s={0.55} rot={180} />
        </Kid>
        <Burst x={420} y={760} text="BURP!" t={t - 1.25} size={1.2} />
      </Stage>
      {count && <Stamp look="kids" text={count} at={count === "3" ? 0.15 : count === "2" ? 0.45 : 0.75} y={300} size={260} color="#ffe14d" />}
      <Sfx name="fizz" at={0} volume={0.5} />
      <Sfx name="burp-big" at={1.25} volume={1} />
    </AbsoluteFill>
  );
};

/* S2 — meet Milo and the BURP-1 */
const S2: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Stage>
        <Backyard ground={G} />
        <Rocket x={760} y={G + 40} s={0.95 * pop(f, 0.6)} />
        <Kid x={300} y={G + 60 + bob(f, 6, 4)} s={1.05} mood="happy" armF={-100} armB={20} />
        <Dog x={160} y={G + 260} s={0.75} mood="happy" />
      </Stage>
      <Stamp look="kids" text="BURP-POWERED!" at={1.2} y={300} color="#ff8c42" size={120} />
      <Sfx name="pop" at={0.6} />
      <Sfx name="ding" at={1.2} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S3 — tiny burp, nothing happens */
const S3: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sip = tween(f, [0.3, 0.8], [0, 1]) - tween(f, [1.4, 1.7], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <Backyard ground={G} />
        <Rocket x={780} y={G + 40} s={0.9} rot={t > 1.9 && t < 2.3 ? Math.sin(t * 50) * 2 : 0} />
        <Kid x={330} y={G + 60} s={1.05} mood={t > 2.3 ? "sad" : "happy"} armF={-60 - sip * 100}>
          <Soda x={0} y={0} s={0.5} rot={150 + sip * 60} level={0.8} />
        </Kid>
        <Puff x={430} y={1050} t={(t - 1.9) * 1.5} />
        <text x={430} y={980} textAnchor="middle" fontFamily="Luckiest Guy" fontSize={60} fill="#1d1d2b" opacity={t > 1.9 && t < 2.6 ? 1 : 0}>burp.</text>
      </Stage>
      <Sfx name="glug" at={0.4} volume={0.6} />
      <Sfx name="burp-small" at={1.9} />
      <Sfx name="sad-trombone" at={2.5} volume={0.6} />
    </AbsoluteFill>
  );
};

/* S4 — BIGGER burp: the rocket hops */
const S4: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sip = tween(f, [0.2, 0.6], [0, 1]) - tween(f, [1.0, 1.2], [0, 1]);
  const hop = tween(f, [1.35, 1.95], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage>
        <Backyard ground={G} />
        <Rocket x={780} y={G + 40 - Math.sin(hop * Math.PI) * 260} s={0.9} flame={hop > 0 && hop < 1 ? 0.6 : 0} />
        <Kid x={330} y={G + 60 - (t > 2 ? Math.abs(Math.sin(t * 8)) * 60 : 0)} s={1.05} mood={t > 1.3 ? "happy" : "determined"} armF={-60 - sip * 100} armB={t > 2 ? 160 : 10}>
          <Soda x={0} y={0} s={0.5} rot={150 + sip * 60} level={0.5} />
        </Kid>
        <Burst x={420} y={800} text="BURRRP!" t={t - 1.25} />
      </Stage>
      <Sfx name="glug" at={0.3} volume={0.6} />
      <Sfx name="burp-big" at={1.25} />
      <Sfx name="boing" at={1.4} />
      <Sfx name="yippee" at={2.1} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S5 — uh oh, Buddy found the soda */
const S5: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const level = tween(f, [0.6, 2.4], [0.5, 0]);
  const belly = tween(f, [0.6, 2.4], [1, 1.25]);
  const turn = t > 2.6;
  return (
    <AbsoluteFill>
      <Stage>
        <Backyard ground={G} />
        <Rocket x={880} y={G + 40} s={0.75} />
        <Kid x={300} y={G + 60} s={1} flip={turn} mood={turn ? "shock" : "happy"} armF={turn ? -150 : -20} armB={turn ? 150 : 20} />
        <Dog x={560} y={G + 200} s={0.85 * belly} mood={t > 2.4 ? "smug" : "happy"} tongue={false}>
          <Soda x={60} y={-40} s={0.45} rot={110} level={level} />
        </Dog>
      </Stage>
      <Stamp look="kids" text="UH-OH..." at={2.7} y={300} color="#ffe14d" />
      <Sfx name="glug" at={0.6} />
      <Sfx name="glug" at={1.5} />
      <Sfx name="honk" at={2.6} volume={0.5} />
    </AbsoluteFill>
  );
};

/* S6 — MEGA BURP: Buddy blasts off */
const S6: React.FC<SceneProps> = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const burp = 0.4;
  const launch = tween(f, [burp + 0.6, burp + 2.4], [0, 1], easeIn);
  const sh = shake(f, burp, 30, 1.6);
  const inRocket = t > burp + 0.45;
  return (
    <AbsoluteFill style={{ translate: `${sh.x}px ${sh.y}px` }}>
      <Stage>
        <Backyard ground={G} />
        <g transform={`translate(0 ${-launch * 2400})`}>
          <Rocket x={700} y={G + 40} s={0.95} flame={inRocket ? 1 : 0} />
          {inRocket && (
            <g transform="translate(700 1250) scale(0.42)">
              <Dog x={-150} y={260} mood="shock" />
            </g>
          )}
        </g>
        {!inRocket && <Dog x={430} y={G + 200 - tween(f, [burp, burp + 0.45], [0, 500])} s={0.9} rot={tween(f, [burp, burp + 0.45], [0, -40])} mood="shock" />}
        <Kid x={220} y={G + 60} s={1} mood="shock" armF={-160} armB={160} />
        <Puff x={700} y={G + 40} t={(t - burp - 0.6) * 0.8} color="#dee2e6" />
        <Burst x={560} y={760} text="MEGA BURP!" t={(t - burp) * 0.7} size={1.15} color="#ff922b" />
      </Stage>
      <Sfx name="burp-mega" at={burp} volume={1} />
      <Sfx name="cartoon-boom" at={burp + 0.6} />
      <Sfx name="whoosh" at={burp + 1.2} />
    </AbsoluteFill>
  );
};

/* S7 — to the moon (rocket dives back down toward the yard = loop) */
const S7: React.FC<SceneProps> = ({ d }) => {
  const f = useCurrentFrame();
  const end = d / FPS;
  const y = tween(f, [0, 1.6], [2300, 1200], easeOut);
  const x = 420 + Math.sin(f / 12) * 60;
  const dive = tween(f, [end - 0.8, end], [0, 1], easeIn);
  return (
    <AbsoluteFill>
      <Stage>
        <Space />
        <g transform={`translate(0 ${dive * 1400})`}>
          <Rocket x={x} y={y} s={0.85} rot={Math.sin(f / 10) * 8 + dive * 180} flame={1} />
          <g transform={`translate(${x} ${y - 255}) scale(0.38)`}>
            <Dog x={-150} y={260} mood="happy" />
          </g>
        </g>
      </Stage>
      <Stamp look="kids" text="WHERE WILL BUDDY LAND?" at={1.0} y={250} size={100} color="#ffe14d" />
      <Sfx name="twinkle" at={0.3} />
      <Sfx name="slide-down" at={end - 0.9} volume={0.6} />
    </AbsoluteFill>
  );
};

const scenes: SceneDef[] = [
  { id: "s1", min: 3.4, voAt: 0.15, C: S1 },
  { id: "s2", min: 4.4, voAt: 0.3, C: S2 },
  { id: "s3", min: 4.6, voAt: 0.2, C: S3 },
  { id: "s4", min: 4.2, voAt: 0.2, C: S4 },
  { id: "s5", min: 4.4, voAt: 0.3, C: S5 },
  { id: "s6", min: 4.6, voAt: 0.3, C: S6 },
  { id: "s7", min: 5.2, voAt: 0.5, C: S7 },
];

export const kidsRocketScenes = scenes;
export const KidsRocket: React.FC = () => <Movie movie="kids-rocket" look="kids" scenes={scenes} musicVolume={0.2} />;
