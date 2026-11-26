import React from "react";
import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import scripts from "../data/scripts.json";
import durations from "../data/durations.json";

export type MovieId = keyof typeof scripts;
export type Look = "spy" | "kids";

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

/* ------------------------------------------------------------------ easing */
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeIn = Easing.bezier(0.5, 0, 0.75, 0);

/** Clamped interpolate in seconds: tween(frame, [0.2, 0.8], [0, 100]) */
export const tween = (
  frame: number,
  secs: number[],
  out: number[],
  easing: (t: number) => number = easeInOut,
) =>
  interpolate(
    frame,
    secs.map((s) => s * FPS),
    out,
    { ...clamp, easing },
  );

/** Overshooting pop-in starting at `at` seconds. Returns 0..~1.1..1 */
export const pop = (frame: number, at = 0, dur = 0.45) =>
  interpolate(frame, [at * FPS, (at + dur) * FPS], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

/** Deterministic pseudo-random in [-1, 1] */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
};

/** Camera shake offset (px) that decays after `at` seconds */
export const shake = (frame: number, at: number, power = 18, len = 0.5) => {
  const t = frame / FPS - at;
  if (t < 0 || t > len) return { x: 0, y: 0 };
  const k = (1 - t / len) * power;
  return { x: rand(frame) * k, y: rand(frame + 99) * k };
};

/* ---------------------------------------------------------------- timeline */
export type SceneProps = { d: number }; // d = scene duration in frames

export type SceneDef = {
  id: string; // matches a line id in scripts.json
  min: number; // minimum scene length in seconds
  voAt?: number; // seconds into the scene the voiceover starts
  C: React.FC<SceneProps>;
};

/** Script/voice key for a language version, e.g. "ep2-disarm60-de". English = base key. */
export const langKey = (movie: string, lang?: string) => (lang && lang !== "en" ? `${movie}-${lang}` : movie);

export const sceneLength = (movie: string, s: SceneDef, lang?: string) => {
  const vo = (durations as Record<string, Record<string, number>>)[langKey(movie, lang)]?.[s.id] ?? 0;
  return Math.ceil(Math.max(s.min, (s.voAt ?? 0.25) + vo + 0.5) * FPS);
};

export const movieLength = (movie: string, scenes: SceneDef[], lang?: string) =>
  scenes.reduce((a, s) => a + sceneLength(movie, s, lang), 0);

/* ------------------------------------------------------------------- audio */
export const Sfx: React.FC<{ name: string; at?: number; volume?: number }> = ({
  name,
  at = 0,
  volume = 0.8,
}) => (
  <Sequence from={Math.round(at * FPS)} layout="none" name={`sfx:${name}`}>
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={volume} />
  </Sequence>
);

/* ---------------------------------------------------------------- captions */
const CaptionWords: React.FC<{
  text: string;
  voDur: number;
  look: Look;
}> = ({ text, voDur, look }) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  // weight words by length so long words stay on screen longer
  const weights = words.map((w) => 1 + w.replace(/[^a-z]/gi, "").length * 0.18);
  const total = weights.reduce((a, b) => a + b, 0);
  const starts: number[] = [];
  let acc = 0;
  for (const w of weights) {
    starts.push((acc / total) * voDur);
    acc += w;
  }
  // show a rolling window of up to 4 words around the current one
  const now = frame / FPS;
  let cur = 0;
  starts.forEach((s, i) => {
    if (now >= s) cur = i;
  });
  const chunk = Math.floor(cur / 4);
  const visible = words.slice(chunk * 4, chunk * 4 + 4);

  const spy = look === "spy";
  return (
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 1250,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "8px 22px",
        opacity: tween(frame, [voDur + 0.3, voDur + 0.6], [1, 0]),
      }}
    >
      {visible.map((w, k) => {
        const i = chunk * 4 + k;
        const active = i === cur;
        const s = pop(frame, starts[i], 0.25);
        if (frame / FPS < starts[i]) return null;
        return (
          <span
            key={i}
            style={{
              fontFamily: spy ? "Bebas Neue" : "Luckiest Guy",
              fontSize: spy ? 118 : 104,
              lineHeight: 1.05,
              letterSpacing: spy ? 2 : 1,
              color: active ? (spy ? "#ff3b4e" : "#ffe14d") : "#ffffff",
              WebkitTextStroke: spy ? "0px" : "10px #1d1d2b",
              paintOrder: "stroke fill",
              textShadow: spy
                ? "0 0 30px rgba(0,0,0,0.9), 0 6px 0 rgba(0,0,0,0.6)"
                : "0 8px 0 #1d1d2b",
              scale: String(0.6 + 0.4 * s),
              display: "inline-block",
              textTransform: "uppercase",
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/* -------------------------------------------------------------- spy finish */
export const SpyGrade: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 100%)",
        }}
      />
      {/* film grain */}
      <svg width={WIDTH} height={HEIGHT} style={{ position: "absolute", opacity: 0.16, mixBlendMode: "overlay" }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 60} />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
      {/* scanlines */}
      <AbsoluteFill
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 5px)",
        }}
      />
    </AbsoluteFill>
  );
};

/** Corner-bracket HUD label used throughout the spy films */
export const Hud: React.FC<{ text: string; at?: number; y?: number; color?: string }> = ({
  text,
  at = 0,
  y = 220,
  color = "#38f2ff",
}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS - at;
  if (t < 0) return null;
  const chars = Math.floor(t * 28);
  const blink = Math.floor(frame / 8) % 2 === 0;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          fontFamily: "Share Tech Mono",
          fontSize: 54,
          color,
          padding: "18px 34px",
          border: `3px solid ${color}`,
          background: "rgba(2,10,20,0.6)",
          letterSpacing: 4,
          boxShadow: `0 0 30px ${color}66`,
          opacity: tween(frame, [at, at + 0.15], [0, 1]),
        }}
      >
        {text.slice(0, chars)}
        <span style={{ opacity: blink ? 1 : 0 }}>▌</span>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------- movie */
export const Movie: React.FC<{
  movie: MovieId | string;
  lang?: string;
  look: Look;
  scenes: SceneDef[];
  musicVolume?: number;
  overlay?: React.ReactNode;
}> = ({ movie, lang, look, scenes, musicVolume = 0.22, overlay }) => {
  const key = langKey(movie, lang);
  const { fps } = useVideoConfig();
  const lines = (scripts as Record<string, { lines: { id: string; text: string }[] }>)[key].lines;
  const vo = (durations as Record<string, Record<string, number>>)[key];
  let from = 0;
  return (
    <AbsoluteFill style={{ background: look === "spy" ? "#05070d" : "#7fd6ff" }}>
      <Audio
        src={staticFile(`music/${look}-bed.wav`)}
        volume={musicVolume}
        name="Music bed"
      />
      {scenes.map((s) => {
        const d = sceneLength(movie, s, lang);
        const start = from;
        from += d;
        const voAt = s.voAt ?? 0.25;
        const line = lines.find((l) => l.id === s.id);
        return (
          <Sequence key={s.id} from={start} durationInFrames={d} name={`Scene ${s.id}`}>
            <s.C d={d} />
            {look === "spy" ? <SpyGrade /> : null}
            {line ? (
              <Sequence from={Math.round(voAt * fps)} name={`VO ${s.id}`}>
                <Audio src={staticFile(`vo/${key}-${s.id}.wav`)} volume={1} />
                <CaptionWords text={line.text} voDur={vo[s.id]} look={look} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
      {overlay}
    </AbsoluteFill>
  );
};

/** Full-frame SVG canvas in video coordinates */
export const Stage: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({
  children,
  style,
}) => (
  <svg
    viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
    width={WIDTH}
    height={HEIGHT}
    style={{ position: "absolute", inset: 0, ...style }}
  >
    {children}
  </svg>
);

/** Big title stamp (e.g. "PLAN A", "CHIP: MISSING") */
export const Stamp: React.FC<{
  text: string;
  at?: number;
  y?: number;
  look: Look;
  color?: string;
  size?: number;
  rotate?: number;
}> = ({ text, at = 0, y = 260, look, color, size, rotate = -4 }) => {
  const frame = useCurrentFrame();
  if (frame / FPS < at) return null;
  const s = pop(frame, at, 0.35);
  const spy = look === "spy";
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 60,
        right: 60,
        textAlign: "center",
        fontFamily: spy ? "Bebas Neue" : "Luckiest Guy",
        fontSize: size ?? (spy ? 150 : 140),
        lineHeight: 1,
        color: color ?? (spy ? "#ff3b4e" : "#ffffff"),
        WebkitTextStroke: spy ? "4px #000" : "14px #1d1d2b",
        paintOrder: "stroke fill",
        textShadow: spy ? "0 0 40px rgba(255,59,78,0.6)" : "0 12px 0 #1d1d2b",
        scale: String(0.3 + 0.7 * s),
        rotate: `${rotate}deg`,
      }}
    >
      {text}
    </div>
  );
};
