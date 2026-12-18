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
const W = 1080;
const H = 1920;

const rad = (d: number) => (d * Math.PI) / 180;
const limb = (x0: number, y0: number, len: number, ang: number) => {
  const a = rad(ang);
  return [x0 + Math.sin(a) * len, y0 + Math.cos(a) * len] as const;
};

type Pose = {
  armL: number;
  armR: number;
  legL: number;
  legR: number;
  head: number;
  brow: number;
  mouth: "smile" | "flat" | "open" | "frown";
  lean: number;
};

const Person: React.FC<{
  pose: Pose;
  shirt?: string;
  skin?: string;
  flip?: boolean;
}> = ({ pose, shirt = "#4f7cff", skin = "#f2c9a0", flip = false }) => {
  const hipL = [86, 258];
  const hipR = [114, 258];
  const shL = [72, 178];
  const shR = [128, 178];
  const footL = limb(hipL[0], hipL[1], 118, pose.legL);
  const footR = limb(hipR[0], hipR[1], 118, pose.legR);
  const handL = limb(shL[0], shL[1], 96, pose.armL);
  const handR = limb(shR[0], shR[1], 96, pose.armR);
  const mouth = () => {
    if (pose.mouth === "smile") return "M -18 6 Q 0 24 18 6";
    if (pose.mouth === "frown") return "M -18 16 Q 0 2 18 16";
    if (pose.mouth === "open") return "M -10 8 Q 0 30 10 8 Q 0 2 -10 8";
    return "M -16 12 L 16 12";
  };
  return (
    <svg
      width={200}
      height={400}
      viewBox="0 0 200 400"
      style={{ transform: flip ? "scaleX(-1)" : undefined, overflow: "visible" }}
    >
      <g transform={`rotate(${pose.lean} 100 258)`}>
        <line x1={hipL[0]} y1={hipL[1]} x2={footL[0]} y2={footL[1]} stroke="#2b2f3a" strokeWidth={16} strokeLinecap="round" />
        <line x1={hipR[0]} y1={hipR[1]} x2={footR[0]} y2={footR[1]} stroke="#2b2f3a" strokeWidth={16} strokeLinecap="round" />
        <rect x={68} y={150} width={64} height={116} rx={30} fill={shirt} />
        <line x1={shL[0]} y1={shL[1]} x2={handL[0]} y2={handL[1]} stroke={shirt} strokeWidth={16} strokeLinecap="round" />
        <line x1={shR[0]} y1={shR[1]} x2={handR[0]} y2={handR[1]} stroke={shirt} strokeWidth={16} strokeLinecap="round" />
        <circle cx={handL[0]} cy={handL[1]} r={11} fill={skin} />
        <circle cx={handR[0]} cy={handR[1]} r={11} fill={skin} />
        <g transform={`rotate(${pose.head} 100 112)`}>
          <circle cx={100} cy={112} r={46} fill={skin} />
          <circle cx={84} cy={106} r={7} fill="#1b1e26" />
          <circle cx={116} cy={106} r={7} fill="#1b1e26" />
          <line x1={74} y1={92 - pose.brow * 6} x2={92} y2={96 - pose.brow * 10} stroke="#1b1e26" strokeWidth={5} strokeLinecap="round" />
          <line x1={126} y1={92 - pose.brow * 6} x2={108} y2={96 - pose.brow * 10} stroke="#1b1e26" strokeWidth={5} strokeLinecap="round" />
          <path d={mouth()} transform="translate(100 132)" stroke="#1b1e26" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};

const CrowdPerson: React.FC<{
  x: number;
  y: number;
  s: number;
  variant: "phone" | "chat" | "drink" | "stare";
  hue: string;
  bob: number;
}> = ({ x, y, s, variant, hue, bob }) => {
  const big = variant === "stare";
  return (
    <div style={{ position: "absolute", left: x, top: y + bob, transform: `scale(${s})`, transformOrigin: "bottom center" }}>
      <svg width={160} height={300} viewBox="0 0 160 300" style={{ overflow: "visible" }}>
        <rect x={50} y={150} width={60} height={110} rx={28} fill={hue} />
        <g transform={`rotate(${variant === "phone" ? 18 : 0} 80 120)`}>
          <circle cx={80} cy={118} r={40} fill="#e8b48c" />
          {big ? (
            <>
              <circle cx={66} cy={112} r={12} fill="#fff" />
              <circle cx={94} cy={112} r={12} fill="#fff" />
              <circle cx={66} cy={112} r={6} fill="#1b1e26" />
              <circle cx={94} cy={112} r={6} fill="#1b1e26" />
            </>
          ) : (
            <>
              <circle cx={68} cy={116} r={5} fill="#1b1e26" />
              <circle cx={92} cy={116} r={5} fill="#1b1e26" />
            </>
          )}
        </g>
        {variant === "phone" && (
          <rect x={104} y={150} width={26} height={44} rx={5} fill="#0a0a12" stroke="#22d3ee" strokeWidth={2} />
        )}
        {variant === "drink" && (
          <rect x={104} y={150} width={22} height={30} rx={4} fill="#d9534f" />
        )}
        {variant === "chat" && (
          <>
            <circle cx={128} cy={96} r={6} fill="#9aa0b4" />
            <circle cx={144} cy={88} r={4} fill="#9aa0b4" />
          </>
        )}
      </svg>
    </div>
  );
};

const Caption: React.FC<{ text: string; k: number }> = ({ text, k }) => {
  const o = interpolate(k, [0, 8, 60, 70], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const y = interpolate(k, [0, 10], [16, 0], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 250,
        display: "flex",
        justifyContent: "center",
        opacity: o,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          background: "rgba(8,8,14,0.72)",
          color: "#fff",
          fontFamily: SANS,
          fontSize: 46,
          fontWeight: 700,
          padding: "18px 34px",
          borderRadius: 18,
          maxWidth: 900,
          textAlign: "center",
          lineHeight: 1.15,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const RoomBack: React.FC<{ cam: any; dim: number }> = ({ cam, dim }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translate(${cam.x * 0.3}px, ${cam.y * 0.3}px) scale(${1 + (cam.s - 1) * 0.3})` }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#141826, #0b0e17)" }} />
    <div style={{ position: "absolute", left: 90, top: 560, width: 300, height: 760, background: "#1d2333", border: "10px solid #2a3146", borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 150, top: 980, width: 60, height: 60, borderRadius: "50%", background: "#caa54a" }} />
    <div style={{ position: "absolute", right: 90, top: 520, width: 360, height: 420, background: "linear-gradient(#20304a,#0e1626)", border: "10px solid #2a3146" }} />
    {[0, 1, 2, 3].map((i) => (
      <div key={i} style={{ position: "absolute", right: 110, top: 560 + i * 92, width: 320, height: 26, background: "#2a3146" }} />
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 1320, height: 600, background: "linear-gradient(#0e1220,#07080d)" }} />
    <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${dim})` }} />
  </div>
);

const RoomMid: React.FC<{ cam: any; crowd: any[]; dim: number }> = ({ cam, crowd, dim }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translate(${cam.x * 0.7}px, ${cam.y * 0.7}px) scale(${1 + (cam.s - 1) * 0.7})` }}>
    <div style={{ position: "absolute", left: 60, top: 1180, width: 960, height: 40, background: "#3a2f2a", borderRadius: 10 }} />
    <div style={{ position: "absolute", left: 120, top: 1120, width: 120, height: 70, background: "#4a7a4a", borderRadius: 8 }} />
    <div style={{ position: "absolute", left: 780, top: 1080, width: 150, height: 110, background: "#5a4632", borderRadius: 10 }} />
    {crowd.map((c, i) => (
      <CrowdPerson key={i} {...c} />
    ))}
    <div style={{ position: "absolute", left: 540, top: 300, width: 8, height: 260, background: "#2a3146" }} />
    <div style={{ position: "absolute", left: 360, top: 540, width: 360, height: 60, background: "#2a3146", borderRadius: 20 }} />
    <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${dim})` }} />
  </div>
);

const RoomFore: React.FC<{ cam: any }> = ({ cam }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translate(${cam.x * 1.15}px, ${cam.y * 1.15}px) scale(${1 + (cam.s - 1) * 1.15})`, filter: "blur(6px)" }}>
    <div style={{ position: "absolute", left: -80, bottom: -60, width: 420, height: 420, background: "#05060a", borderRadius: "50%" }} />
    <div style={{ position: "absolute", right: -100, bottom: -80, width: 460, height: 460, background: "#05060a", borderRadius: "50%" }} />
  </div>
);

const Spotlight: React.FC<{ x: number; spread: number; color: string }> = ({ x, spread, color }) => (
  <div
    style={{
      position: "absolute",
      top: -20,
      left: x,
      width: 0,
      height: 0,
      transform: "translateX(-50%)",
      borderLeft: `${spread}px solid transparent`,
      borderRight: `${spread}px solid transparent`,
      borderTop: `1500px solid ${color}`,
      opacity: 0.5,
    }}
  />
);

const camFor = (frame: number, f0: number, f1: number, a: any, b: any) => ({
  x: interpolate(frame, [f0, f1], [a.x, b.x], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  y: interpolate(frame, [f0, f1], [a.y, b.y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  s: interpolate(frame, [f0, f1], [a.s, b.s], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
});

export const Pilot2: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#07080d", fontFamily: SANS }}>
      <Audio src={staticFile("audio/sfx/roomtone.wav")} volume={0.12} />
      <Audio src={staticFile("audio/sfx/door.wav")} delayInFrames={6} volume={0.5} />
      <Audio src={staticFile("audio/sfx/sting.wav")} delayInFrames={108} volume={0.6} />
      <Audio src={staticFile("audio/sfx/whoosh.wav")} delayInFrames={210} volume={0.5} />
      <Audio src={staticFile("audio/sfx/whoosh.wav")} delayInFrames={330} volume={0.4} />
      <Audio src={staticFile("audio/sfx/pop.wav")} delayInFrames={486} volume={0.5} />
      <Audio src={staticFile("audio/sfx/ding.wav")} delayInFrames={636} volume={0.5} />
      <Audio src={staticFile("audio/chatterbox.wav")} />

      <Sequence from={0} durationInFrames={105}>
        <S1 />
      </Sequence>
      <Sequence from={105} durationInFrames={105}>
        <S2 />
      </Sequence>
      <Sequence from={210} durationInFrames={120}>
        <S3 />
      </Sequence>
      <Sequence from={330} durationInFrames={150}>
        <S4 />
      </Sequence>
      <Sequence from={480} durationInFrames={150}>
        <S5 />
      </Sequence>
      <Sequence from={630} durationInFrames={90}>
        <S6 />
      </Sequence>
    </AbsoluteFill>
  );
};

const S1: React.FC = () => {
  const f = useCurrentFrame();
  const cam = camFor(f, 0, 104, { x: 0, y: 0, s: 1.0 }, { x: -10, y: 14, s: 1.14 });
  const reach = spring({ frame: f, fps: 30, config: { damping: 200 } });
  const pose: Pose = { armL: 8, armR: interpolate(reach, [0, 1], [10, 78]), legL: 4, legR: -4, head: -4, brow: 0.6, mouth: "flat", lean: 2 };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.15} />
      <RoomMid cam={cam} dim={0.15} crowd={[]} />
      <div style={{ position: "absolute", left: 360, top: 980, transform: `translate(${cam.x * 1.0}px, ${cam.y * 1.0}px) scale(${cam.s})` }}>
        <div style={{ position: "absolute", left: 70, top: 390, width: 120, height: 24, borderRadius: 12, background: "rgba(0,0,0,0.35)", filter: "blur(2px)" }} />
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <Caption k={f} text="You walk into a room…" />
    </AbsoluteFill>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.6) * 6;
  const cam = { x: shake, y: 0, s: interpolate(f, [0, 104], [1.0, 1.28]) };
  const crowd = [
    { x: 120, y: 1080, s: 1.0, variant: "stare" as const, hue: "#6b7280", bob: 0 },
    { x: 380, y: 1040, s: 1.1, variant: "stare" as const, hue: "#7c5cff", bob: 2 },
    { x: 640, y: 1060, s: 1.0, variant: "stare" as const, hue: "#22d3ee", bob: 1 },
    { x: 860, y: 1090, s: 0.95, variant: "stare" as const, hue: "#d9534f", bob: 0 },
  ];
  const pose: Pose = { armL: 2, armR: 2, legL: 2, legR: -2, head: 0, brow: 1, mouth: "open", lean: 0 };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.35} />
      <Spotlight x={540} spread={260} color="rgba(255,240,200,0.35)" />
      <RoomMid cam={cam} dim={0.1} crowd={crowd} />
      <div style={{ position: "absolute", left: 440, top: 940, transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 55%, rgba(255,60,60,0) 40%, rgba(180,20,20,0.55) 100%)" }} />
      <Caption k={f} text="…and feel like everyone’s staring." />
    </AbsoluteFill>
  );
};

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const cam = camFor(f, 0, 119, { x: 0, y: 0, s: 1.18 }, { x: 0, y: 30, s: 1.0 });
  const crowd = [
    { x: 90, y: 1080, s: 1.0, variant: "phone" as const, hue: "#4b5563", bob: Math.sin(f * 0.1) * 3 },
    { x: 330, y: 1050, s: 1.05, variant: "chat" as const, hue: "#5b6b8c", bob: Math.sin(f * 0.12 + 1) * 3 },
    { x: 600, y: 1070, s: 1.0, variant: "drink" as const, hue: "#6b7280", bob: Math.sin(f * 0.1 + 2) * 3 },
    { x: 840, y: 1090, s: 0.95, variant: "phone" as const, hue: "#4f7cff", bob: Math.sin(f * 0.11 + 3) * 3 },
  ];
  const pose: Pose = { armL: 6, armR: 6, legL: 3, legR: -3, head: 6, brow: 0.2, mouth: "flat", lean: 0 };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.1} />
      <RoomMid cam={cam} dim={0.0} crowd={crowd} />
      <div style={{ position: "absolute", left: 150, top: 1000, transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <Caption k={f} text="That’s the spotlight effect." />
    </AbsoluteFill>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const spread = interpolate(f, [0, 149], [300, 40]);
  const cam = { x: 0, y: interpolate(f, [0, 149], [0, 40]), s: interpolate(f, [0, 149], [1.0, 1.12]) };
  const crowd = [
    { x: 120, y: 1080, s: 1.0, variant: "stare" as const, hue: "#6b7280", bob: 0 },
    { x: 640, y: 1060, s: 1.0, variant: "stare" as const, hue: "#22d3ee", bob: 0 },
  ];
  const pose: Pose = { armL: 4, armR: 4, legL: 2, legR: -2, head: 0, brow: interpolate(f, [0, 149], [1, 0.2]), mouth: "flat", lean: 0 };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.25} />
      <Spotlight x={540} spread={spread} color="rgba(255,240,200,0.4)" />
      <RoomMid cam={cam} dim={0.15} crowd={crowd} />
      <div style={{ position: "absolute", left: 440, top: 940, transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <Caption k={f} text="Your brain overestimates how much others notice." />
    </AbsoluteFill>
  );
};

const S5: React.FC = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [0, 90], [0, 1]);
  const cam = { x: interpolate(f, [0, 149], [0, -120]), y: 0, s: 1.02 };
  const crowd = [
    { x: 120, y: 1080, s: 1.0, variant: "phone" as const, hue: "#4b5563", bob: Math.sin(f * 0.1) * 2 },
    { x: 360, y: 1050, s: 1.05, variant: "chat" as const, hue: "#5b6b8c", bob: Math.sin(f * 0.12 + 1) * 2 },
    { x: 840, y: 1090, s: 0.95, variant: "drink" as const, hue: "#6b7280", bob: Math.sin(f * 0.1 + 3) * 2 },
  ];
  const pose: Pose = {
    armL: 10 + Math.sin(f) * 4,
    armR: -10 - Math.sin(f) * 4,
    legL: 20 * Math.sin(f * 0.6),
    legR: -20 * Math.sin(f * 0.6),
    head: 4,
    brow: 0.1,
    mouth: f > 60 ? "smile" : "flat",
    lean: 3,
  };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.1} />
      <RoomMid cam={cam} dim={0.0} crowd={crowd} />
      <div style={{ position: "absolute", left: 150 + walk * 360, top: 1000, transform: `translate(${cam.x}px, 0) scale(1.02)` }}>
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <Caption k={f} text="That thing from 5 years ago? Nobody remembers it." />
    </AbsoluteFill>
  );
};

const S6: React.FC = () => {
  const f = useCurrentFrame();
  const cam = { x: 0, y: 0, s: interpolate(f, [0, 89], [1.0, 1.08]) };
  const pose: Pose = { armL: 30, armR: -30, legL: 3, legR: -3, head: -3, brow: 0.1, mouth: "smile", lean: 0 };
  return (
    <AbsoluteFill>
      <RoomBack cam={cam} dim={0.2} />
      <RoomMid cam={cam} dim={0.1} crowd={[]} />
      <div style={{ position: "absolute", left: 440, top: 900, transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
        <Person pose={pose} />
      </div>
      <RoomFore cam={cam} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 470, textAlign: "center", color: "#fff", fontSize: 64, fontWeight: 900 }}>
        One psychology fact a day
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 360, textAlign: "center" }}>
        <span style={{ background: "linear-gradient(to right,#7c5cff,#22d3ee)", color: "#0a0a12", fontSize: 46, fontWeight: 900, padding: "16px 46px", borderRadius: 999 }}>Follow</span>
      </div>
      <Caption k={f} text="One psychology fact a day." />
    </AbsoluteFill>
  );
};