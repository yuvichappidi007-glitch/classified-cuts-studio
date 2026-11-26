/* Channel profile picture (YouTube 800x800+, Instagram 320x320+, shown as a circle).
 * Everything important sits inside the central circle so nothing is cropped.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { GOLD, NEON, Person, RED } from "../spy/art";

type Props = { variant: "vega" | "stamp" | "icon" };

const S = 1080;

const Grain: React.FC = () => (
  <svg width={S} height={S} style={{ position: "absolute", opacity: 0.12, mixBlendMode: "overlay" }}>
    <filter id="g">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={3} />
    </filter>
    <rect width="100%" height="100%" filter="url(#g)" />
  </svg>
);

export const Avatar: React.FC<Props> = ({ variant }) => {
  return (
    <AbsoluteFill style={{ background: "#05070d" }}>
      <svg viewBox={`0 0 ${S} ${S}`} width={S} height={S} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="bg" cx="50%" cy="42%" r="65%">
            <stop offset="0" stopColor={variant === "icon" ? "#c8102e" : "#1b2c55"} />
            <stop offset="0.6" stopColor={variant === "icon" ? "#5c0614" : "#0b1226"} />
            <stop offset="1" stopColor="#03050b" />
          </radialGradient>
          <clipPath id="circle">
            <circle cx={540} cy={540} r={540} />
          </clipPath>
        </defs>
        <g clipPath="url(#circle)">
          <rect width={S} height={S} fill="url(#bg)" />

          {variant !== "icon" && (
            <>
              {/* scope rings + crosshair */}
              <circle cx={540} cy={470} r={380} fill="none" stroke={RED} strokeWidth={10} opacity={0.85} />
              <circle cx={540} cy={470} r={300} fill="none" stroke={RED} strokeWidth={3} opacity={0.5} />
              {[0, 90, 180, 270].map((a) => (
                <rect key={a} x={535} y={60} width={10} height={70} fill={RED} transform={`rotate(${a} 540 470)`} />
              ))}
              {/* neon city glow at the bottom */}
              <ellipse cx={540} cy={1080} rx={700} ry={260} fill={NEON} opacity={0.12} />
              {/* Agent Vega bust */}
              <Person x={540} y={470 + 650 * 3.3} s={3.3} armF={0} armB={0} coat="#22304f" />
            </>
          )}

          {variant === "icon" && (
            <g transform="translate(540 600)">
              {/* minimal fedora + shades mark */}
              <ellipse cx={0} cy={-40} rx={360} ry={70} fill="#05070d" />
              <path d="M-200 -46 Q-195 -330 0 -336 Q195 -330 200 -46 Z" fill="#05070d" />
              <rect x={-200} y={-120} width={400} height={44} fill={RED} />
              <rect x={-230} y={70} width={200} height={84} rx={30} fill="#05070d" />
              <rect x={30} y={70} width={200} height={84} rx={30} fill="#05070d" />
              <rect x={-30} y={96} width={60} height={18} fill="#05070d" />
              <rect x={-200} y={86} width={70} height={18} rx={9} fill={NEON} opacity={0.9} />
              <rect x={60} y={86} width={70} height={18} rx={9} fill={NEON} opacity={0.9} />
            </g>
          )}

          {variant === "stamp" && (
            <g transform="translate(540 905) rotate(-8)">
              <rect x={-330} y={-78} width={660} height={140} fill="rgba(5,7,13,0.75)" stroke={RED} strokeWidth={12} />
              <text x={0} y={36} textAnchor="middle" fontFamily="Bebas Neue" fontSize={128} letterSpacing={10} fill={RED}>
                CLASSIFIED
              </text>
            </g>
          )}

          {variant === "vega" && (
            <text x={540} y={960} textAnchor="middle" fontFamily="Bebas Neue" fontSize={150} letterSpacing={14} fill="#ffffff"
              style={{ filter: `drop-shadow(0 0 18px ${NEON})` }}>
              CC
            </text>
          )}

          {/* thin gold rim so it pops in the feed */}
          <circle cx={540} cy={540} r={528} fill="none" stroke={GOLD} strokeWidth={14} opacity={0.9} />
        </g>
      </svg>
      <Grain />
    </AbsoluteFill>
  );
};
