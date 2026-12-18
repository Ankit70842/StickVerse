import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const SANS =
  'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
const W = 1080;
const H = 1920;

const DOOR = "assets/plate_doorway.png.png";
const IMG = "assets/plate_imagined.png.png";
const REAL = "assets/plate_reality.png.png";
const RELAX = "assets/plate_relaxed.png.png";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

const Fade: React.FC<{ f: number; dur: number; children: React.ReactNode }> = ({ f, dur, children }) => {
  const o = Math.min(clamp(f / 10), clamp((dur - f) / 10));
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const Plate: React.FC<{
  src: string;
  cam: { x: number; y: number; s: number };
  grade?: string;
  dim?: number;
  breath?: number;
}> = ({ src, cam, grade, dim = 0, breath = 0 }) => (
  <>
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transform: `translate(${cam.x * 0.4}px, ${cam.y * 0.4}px) scale(${1.08 + (cam.s - 1) * 0.4})`,
        filter: "blur(9px) brightness(0.65)",
      }}
    />
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s + breath})`,
      }}
    />
    {grade ? <div style={{ position: "absolute", inset: 0, background: grade }} /> : null}
    {dim > 0 ? <div style={{ position: "absolute", inset: 0, background: `rgba(0,0,0,${dim})` }} /> : null}
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 48%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.55) 100%)" }} />
  </>
);

const blinkAt = (f: number, period = 72) => {
  const t = f % period;
  if (t < 3) return t / 3;
  if (t < 6) return 1 - (t - 3) / 3;
  return 0;
};

const FaceLife: React.FC<{ fx: number; fy: number; f: number; spread?: number }> = ({ fx, fy, f, spread = 0.032 }) => {
  const c = blinkAt(f);
  const h = 0.024 * H * c;
  const skin = "#e8b48c";
  return (
    <>
      {[fx - spread, fx + spread].map((x, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x * W - 26,
            top: fy * H - h / 2,
            width: 52,
            height: Math.max(h, 0.001),
            borderRadius: 20,
            background: skin,
            opacity: c > 0.02 ? 1 : 0,
          }}
        />
      ))}
    </>
  );
};

const Steam: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <>
    {[0, 1, 2].map((i) => {
      const p = (f * 0.018 + i * 0.34) % 1;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x * W - 34 + Math.sin((f + i * 40) * 0.05) * 12,
            top: y * H - p * 150,
            width: 68,
            height: 68,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.16)",
            filter: "blur(11px)",
            opacity: 0.55 * (1 - p),
            transform: `scale(${0.6 + p * 0.9})`,
          }}
        />
      );
    })}
  </>
);

const Dust: React.FC<{ f: number }> = ({ f }) => (
  <>
    {Array.from({ length: 12 }).map((_, i) => {
      const x = ((i * 97 + f * 0.3) % 1080);
      const y = ((i * 211 + f * 0.15) % 1920);
      const r = 2 + (i % 3);
      return (
        <div
          key={i}
          style={{ position: "absolute", left: x, top: y, width: r * 2, height: r * 2, borderRadius: "50%", background: "rgba(255,255,255,0.35)", filter: "blur(1px)" }}
        />
      );
    })}
  </>
);

const Caption: React.FC<{ text: string; k: number; dur: number }> = ({ text, k, dur }) => {
  const o = Math.min(clamp(k / 8), clamp((dur - k) / 8));
  const y = interpolate(k, [0, 10], [16, 0], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 250, display: "flex", justifyContent: "center", opacity: o, transform: `translateY(${y}px)` }}>
      <div style={{ background: "rgba(8,8,14,0.72)", color: "#fff", fontFamily: SANS, fontSize: 46, fontWeight: 700, padding: "18px 34px", borderRadius: 18, maxWidth: 900, textAlign: "center", lineHeight: 1.15 }}>
        {text}
      </div>
    </div>
  );
};

const cam = (f: number, f0: number, f1: number, a: any, b: any) => ({
  x: interpolate(f, [f0, f1], [a.x, b.x], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  y: interpolate(f, [f0, f1], [a.y, b.y], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  s: interpolate(f, [f0, f1], [a.s, b.s], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
});

const S1: React.FC = () => {
  const f = useCurrentFrame();
  const c = cam(f, 0, 100, { x: 0, y: 0, s: 1.0 }, { x: -8, y: 16, s: 1.13 });
  const breath = Math.sin(f * 0.08) * 0.004;
  return (
    <Fade f={f} dur={105}>
      <Plate src={DOOR} cam={c} breath={breath} dim={0.12} />
      <FaceLife fx={0.5} fy={0.42} f={f} />
      <Dust f={f} />
      <Caption k={f} dur={105} text="You walk into a room…" />
    </Fade>
  );
};

const S2: React.FC = () => {
  const f = useCurrentFrame();
  const shake = Math.sin(f * 1.7) * 7;
  const c = { x: shake, y: 0, s: interpolate(f, [0, 105], [1.02, 1.26]) };
  return (
    <Fade f={f} dur={110}>
      <Plate src={IMG} cam={c} grade="radial-gradient(circle at 50% 50%, rgba(180,20,20,0) 45%, rgba(150,10,10,0.5) 100%)" dim={0.18} />
      <FaceLife fx={0.5} fy={0.42} f={f} />
      <Caption k={f} dur={110} text="…and feel like everyone’s staring." />
    </Fade>
  );
};

const S3: React.FC = () => {
  const f = useCurrentFrame();
  const c = cam(f, 0, 120, { x: 0, y: 20, s: 1.16 }, { x: 0, y: 34, s: 1.0 });
  const steam = f > 30;
  return (
    <Fade f={f} dur={125}>
      <Plate src={REAL} cam={c} grade="linear-gradient(rgba(20,40,70,0.12), rgba(10,20,40,0.18))" />
      {steam ? <Steam x={0.56} y={0.62} f={f} /> : null}
      <Dust f={f} />
      <Caption k={f} dur={125} text="That’s the spotlight effect." />
    </Fade>
  );
};

const S4: React.FC = () => {
  const f = useCurrentFrame();
  const c = cam(f, 0, 150, { x: 0, y: 0, s: 1.0 }, { x: 0, y: 60, s: 1.42 });
  const dim = interpolate(f, [0, 150], [0.05, 0.4]);
  return (
    <Fade f={f} dur={155}>
      <Plate src={REAL} cam={c} dim={dim} />
      <FaceLife fx={0.5} fy={0.4} f={f} />
      <Caption k={f} dur={155} text="Your brain overestimates how much others notice." />
    </Fade>
  );
};

const S5: React.FC = () => {
  const f = useCurrentFrame();
  const c = cam(f, 0, 150, { x: 0, y: 0, s: 1.03 }, { x: -90, y: 0, s: 1.06 });
  return (
    <Fade f={f} dur={155}>
      <Plate src={RELAX} cam={c} grade="linear-gradient(rgba(60,40,20,0.10), rgba(30,20,10,0.16))" breath={Math.sin(f * 0.07) * 0.003} />
      <Steam x={0.44} y={0.6} f={f} />
      <Dust f={f} />
      <Caption k={f} dur={155} text="That thing from 5 years ago? Nobody remembers it." />
    </Fade>
  );
};

const S6: React.FC = () => {
  const f = useCurrentFrame();
  const c = cam(f, 0, 90, { x: 0, y: 0, s: 1.0 }, { x: 0, y: 10, s: 1.09 });
  return (
    <Fade f={f} dur={95}>
      <Plate src={RELAX} cam={c} breath={Math.sin(f * 0.09) * 0.003} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 470, textAlign: "center", color: "#fff", fontSize: 64, fontWeight: 900, fontFamily: SANS, textShadow: "0 2px 18px rgba(0,0,0,0.6)" }}>
        One psychology fact a day
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 360, textAlign: "center" }}>
        <span style={{ background: "linear-gradient(to right,#7c5cff,#22d3ee)", color: "#0a0a12", fontSize: 46, fontWeight: 900, padding: "16px 46px", borderRadius: 999, fontFamily: SANS }}>Follow</span>
      </div>
      <Caption k={f} dur={95} text="One psychology fact a day." />
    </Fade>
  );
};

export const Pilot3: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "#07080d", fontFamily: SANS }}>
      <Audio src={staticFile("audio/sfx/roomtone.wav")} volume={0.12} />
      <Audio src={staticFile("audio/sfx/door.wav")} delayInFrames={6} volume={0.5} />
      <Audio src={staticFile("audio/sfx/sting.wav")} delayInFrames={100} volume={0.6} />
      <Audio src={staticFile("audio/sfx/whoosh.wav")} delayInFrames={200} volume={0.5} />
      <Audio src={staticFile("audio/sfx/whoosh.wav")} delayInFrames={320} volume={0.4} />
      <Audio src={staticFile("audio/sfx/pop.wav")} delayInFrames={476} volume={0.5} />
      <Audio src={staticFile("audio/sfx/ding.wav")} delayInFrames={626} volume={0.5} />
      <Audio src={staticFile("audio/chatterbox.wav")} />

      <Sequence from={0} durationInFrames={105}>
        <S1 />
      </Sequence>
      <Sequence from={95} durationInFrames={110}>
        <S2 />
      </Sequence>
      <Sequence from={195} durationInFrames={125}>
        <S3 />
      </Sequence>
      <Sequence from={310} durationInFrames={155}>
        <S4 />
      </Sequence>
      <Sequence from={455} durationInFrames={155}>
        <S5 />
      </Sequence>
      <Sequence from={600} durationInFrames={120}>
        <S6 />
      </Sequence>
    </AbsoluteFill>
  );
};