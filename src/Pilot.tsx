import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const SANS =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const BG = "#0a0a12";
const TEXT = "#f5f5fa";
const DIM = "#9aa0b4";
const VIOLET = "#7c5cff";
const CYAN = "#22d3ee";

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const shift = Math.sin(t * 2.2) * 14;
  const pop = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 70 }}>
      <div style={{ display: "flex", gap: 130 }}>
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              width: 190,
              height: 190,
              borderRadius: "50%",
              background: "#ffffff",
              position: "relative",
              overflow: "hidden",
              boxShadow: "0 0 60px rgba(124,92,255,0.35)",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: 74,
                height: 74,
                borderRadius: "50%",
                background: BG,
                left: 58 + shift * (i ? 1 : -1),
                top: 58,
              }}
            />
          </div>
        ))}
      </div>
      <div
        style={{
          color: TEXT,
          fontSize: 86,
          fontWeight: 800,
          fontFamily: SANS,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.1,
          transform: `scale(${pop})`,
        }}
      >
        Everyone&apos;s staring at your shirt.
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sweep = interpolate(frame, [0, 90], [-40, 40], {
    extrapolateRight: "clamp",
  });
  const titleIn = spring({ frame, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          top: -40,
          left: "50%",
          width: 0,
          height: 0,
          transform: `translateX(-50%) rotate(${sweep}deg)`,
          transformOrigin: "top center",
          borderLeft: "300px solid transparent",
          borderRight: "300px solid transparent",
          borderTop: "1100px solid rgba(124,92,255,0.22)",
        }}
      />
      <div
        style={{
          color: TEXT,
          fontSize: 110,
          fontWeight: 900,
          fontFamily: SANS,
          textAlign: "center",
          maxWidth: 920,
          lineHeight: 1.05,
          transform: `scale(${titleIn})`,
          textShadow: "0 0 40px rgba(34,211,238,0.25)",
        }}
      >
        The Spotlight
        <br />
        Effect
      </div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const h1 = interpolate(frame, [0, 32], [0, 560], { extrapolateRight: "clamp" });
  const h2 = interpolate(frame, [12, 44], [0, 280], { extrapolateRight: "clamp" });
  const labelIn = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: "clamp" });
  const barW = 190;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 70 }}>
      <div style={{ color: TEXT, fontSize: 62, fontWeight: 800, fontFamily: SANS }}>
        In one classic study…
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 120, height: 620 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              width: barW,
              height: h1,
              background: `linear-gradient(to top, ${VIOLET}, ${CYAN})`,
              borderRadius: 16,
            }}
          />
          <div style={{ color: TEXT, fontSize: 40, fontWeight: 700, marginTop: 18, opacity: labelIn }}>
            Guessed ~50%
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div
            style={{
              width: barW,
              height: h2,
              background: "linear-gradient(to top, #3a3f55, #6b7280)",
              borderRadius: 16,
            }}
          />
          <div style={{ color: DIM, fontSize: 40, fontWeight: 700, marginTop: 18, opacity: labelIn }}>
            Actually ~25%
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const b = interpolate(frame, [34, 52], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 50 }}>
      <div
        style={{
          color: DIM,
          fontSize: 64,
          fontWeight: 700,
          fontFamily: SANS,
          opacity: a,
          textAlign: "center",
          maxWidth: 880,
        }}
      >
        That thing you replay from 5 years ago?
      </div>
      <div
        style={{
          color: TEXT,
          fontSize: 92,
          fontWeight: 900,
          fontFamily: SANS,
          opacity: b,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.05,
        }}
      >
        Nobody else remembers it.
      </div>
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pulse = 1 + Math.sin((frame / fps) * 4) * 0.03;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", gap: 40 }}>
      <div
        style={{
          color: TEXT,
          fontSize: 96,
          fontWeight: 900,
          fontFamily: SANS,
          textAlign: "center",
          maxWidth: 900,
          lineHeight: 1.05,
          transform: `scale(${pulse})`,
        }}
      >
        One psychology
        <br />
        fact a day.
      </div>
      <div
        style={{
          marginTop: 30,
          padding: "22px 54px",
          borderRadius: 999,
          background: `linear-gradient(to right, ${VIOLET}, ${CYAN})`,
          color: "#0a0a12",
          fontSize: 52,
          fontWeight: 900,
          fontFamily: SANS,
        }}
      >
        Follow
      </div>
    </AbsoluteFill>
  );
};

export const Pilot: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Audio src={staticFile("audio/chatterbox.wav")} />
      <Sequence from={0} durationInFrames={120}>
        <Scene1 />
      </Sequence>
      <Sequence from={120} durationInFrames={150}>
        <Scene2 />
      </Sequence>
      <Sequence from={270} durationInFrames={210}>
        <Scene3 />
      </Sequence>
      <Sequence from={480} durationInFrames={180}>
        <Scene4 />
      </Sequence>
      <Sequence from={660} durationInFrames={60}>
        <Scene5 />
      </Sequence>
    </AbsoluteFill>
  );
};