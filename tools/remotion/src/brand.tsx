// Spotlight Adz motion system: shared look for every reel.
// Rules live in tools/STYLE.md. Keep scenes inside the safe zone: x 80..1000, y 220..1480.
import React from "react";
import { Backdrop3D } from "./three/kit3d";
import {
  AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, continueRender, delayRender,
} from "remotion";

export const C = {
  // Sunlit Studio theme (chosen by the owner, 15 Nov 2026): warm cream studio, deep plum ink, aurora accents.
  bg: "#F6EADF", ink: "#1A1222", muted: "#6D5F6E", line: "rgba(26,18,34,.12)", night: "#06050C", paper: "#F3EEE7", cream: "#FFF8F0",
  yel: "#FFB800", ora: "#FF7A1A", red: "#FF3D2E", pink: "#FF2D7A", pur: "#7B3CF2", cya: "#22D3EE", green: "#25D366", waDeep: "#0E7A43",
};
export const AURORA = `linear-gradient(100deg, ${C.yel} 0%, ${C.red} 30%, ${C.pink} 55%, ${C.pur} 80%, ${C.cya} 100%)`;
export const HOT = `linear-gradient(100deg, ${C.yel}, ${C.red} 45%, ${C.pink})`;
export const AR = "Readex, sans-serif";
export const SG = "Space Grotesk, sans-serif";

// ---------- fonts ----------
const FONTS: [string, string, number][] = [
  ["Readex", "fonts/readex-500.ttf", 500], ["Readex", "fonts/readex-600.ttf", 600], ["Readex", "fonts/readex-700.ttf", 700],
  ["Space Grotesk", "fonts/space-grotesk-500.ttf", 500], ["Space Grotesk", "fonts/space-grotesk-700.ttf", 700],
  ["Inter Tight", "fonts/inter-tight-500.ttf", 500],
];
let fontsLoaded = false;
export const useFonts = () => {
  const [h] = React.useState(() => (fontsLoaded ? null : delayRender("fonts")));
  const [, setReady] = React.useState(fontsLoaded);
  React.useEffect(() => {
    if (h === null) return;
    Promise.all(FONTS.map(([fam, src, w]) => {
      const f = new FontFace(fam, `url(${staticFile(src)})`, { weight: String(w) });
      return f.load().then((ff) => document.fonts.add(ff));
    })).then(() => { fontsLoaded = true; setReady(true); requestAnimationFrame(() => continueRender(h)); }); // re-render so fitText measures the real font
  }, [h]);
};

// ---------- motion helpers ----------
export const ease = Easing.bezier(0.16, 1, 0.3, 1);       // expo-out: snappy, premium
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const at = (f: number, s: number, d: number) => interpolate(f, [s, s + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const useSpring = (delay = 0, damping = 14, mass = 0.8) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass, stiffness: 140 } });
};

// ---------- background: soft black, moving aurora light, grain, vignette ----------
export const Stage: React.FC<{ hue?: number; children?: React.ReactNode; three?: boolean }> = ({ hue = 0, children, three = true }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const b1x = 30 + Math.sin(t * 0.35 + hue) * 12, b1y = 18 + Math.cos(t * 0.27) * 6;
  const b2x = 72 + Math.cos(t * 0.3 + hue) * 10, b2y = 78 + Math.sin(t * 0.22) * 6;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(80% 60% at 50% 35%, #FFF8F0 0%, #F6EADF 55%, #EBD9C9 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(40% 26% at ${b1x}% ${b1y}%, rgba(255,184,0,.20), transparent 70%), radial-gradient(45% 30% at ${b2x}% ${b2y}%, rgba(255,45,122,.16), transparent 70%), radial-gradient(30% 20% at 85% 30%, rgba(123,60,242,.10), transparent 70%)` }} />
      {three && <Backdrop3D />}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(120% 85% at 50% 45%, transparent 60%, rgba(120,72,50,.18) 100%)" }} />
      {children}
      <Grain o={0.04} />
    </AbsoluteFill>
  );
};

export const Grain: React.FC<{ o?: number }> = ({ o = 0.06 }) => {
  const f = useCurrentFrame();
  return <Img src={staticFile(`grain${f % 8}.png`)} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, opacity: o, mixBlendMode: "overlay", pointerEvents: "none" }} />;
};

// ---------- chrome: progress bar + brand chip ----------
export const Chrome: React.FC<{ total: number; index?: string }> = ({ total, index }) => {
  const f = useCurrentFrame();
  const p = f / (total * 30);
  return (
    <>
      <div style={{ position: "absolute", top: 0, left: 0, height: 8, width: `${p * 100}%`, background: AURORA }} />
      <div style={{ position: "absolute", top: 120, left: 72, display: "flex", alignItems: "center", gap: 16, opacity: 0.9 }}>
        <Img src={staticFile("logo.webp")} style={{ width: 54, height: 54 }} />
        <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 32, color: C.ink, letterSpacing: -0.5 }}>Spotlight Adz</span>
      </div>
      {index && <div style={{ position: "absolute", top: 128, right: 72, fontFamily: SG, fontWeight: 500, fontSize: 30, color: C.muted, letterSpacing: 2 }}>{index}</div>}
    </>
  );
};

// ---------- gradient text ----------
export const Grad: React.FC<{ g?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ g = HOT, children, style }) => (
  <span style={{ backgroundImage: g, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", ...style }}>{children}</span>
);

// ---------- kinetic line: words rise through a mask, one by one ----------
export const Kinetic: React.FC<{ words: string[]; start: number; step?: number; size?: number; weight?: number; color?: string; grad?: string; hiIdx?: number[]; y: number; instant?: boolean }> =
  ({ words, start, step = 4, size = 120, weight = 700, color = C.ink, grad, hiIdx = [], y, instant }) => {
    const f = useCurrentFrame();
    return (
      <div dir="rtl" style={{ position: "absolute", top: y, left: 70, right: 70, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: `0 ${size * 0.26}px`, fontFamily: AR, fontWeight: weight, fontSize: size, lineHeight: 1.25, color }}>
        {words.map((w, i) => {
          const p = instant ? 1 : at(f, start + i * step, 14);
          const hi = hiIdx.includes(i);
          return (
            <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: size * 0.12 }}>
              <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 110}%)`, opacity: p }}>
                {hi || grad ? <Grad g={grad || HOT}>{w}</Grad> : w}
              </span>
            </span>
          );
        })}
      </div>
    );
  };

// ---------- synced captions: phrase on screen, active word lit ----------
export type Word = { t: string; s: number; e: number };
export const Captions: React.FC<{ lines: Word[][]; y?: number; hide?: (t: number) => boolean; dark?: (t: number) => boolean; band?: boolean }> = ({ lines, y = 1300, hide, dark, band }) => {
  const f = useCurrentFrame(); const t = f / 30;
  const li = lines.findIndex((l, i) => t >= l[0].s - 0.05 && (i === lines.length - 1 || t < lines[i + 1][0].s - 0.05));
  if (li < 0 || (hide && hide(t))) return null;
  const line = lines[li];
  const dk = band || (dark ? dark(t) : false);
  const pop = at(f, line[0].s * 30 - 2, 8);
  return (
    <div dir="rtl" style={{ position: "absolute", top: y, left: 60, right: 60, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "6px 16px",
      ...(band ? { left: "50%", right: "auto", translate: "-50% 0", flexWrap: "nowrap", padding: "10px 14px", borderRadius: 30, background: "rgba(26,18,34,.86)", boxShadow: "0 18px 40px rgba(0,0,0,.25)" } : {}),
      transform: `translateY(${(1 - pop) * 24}px) scale(${0.96 + 0.04 * pop})`, opacity: pop }}>
      {line.map((w, i) => {
        const active = t >= w.s && t < (line[i + 1]?.s ?? w.e + 0.4);
        const said = t >= w.s;
        return (
          <span key={i} style={{ fontFamily: AR, fontWeight: 700, fontSize: 62, lineHeight: 1.3, padding: "2px 18px 10px", borderRadius: 18,
            color: active ? "#fff" : dk ? (said ? "#fff" : "rgba(255,255,255,.4)") : said ? C.ink : "rgba(26,18,34,.32)", background: active ? AURORA : "transparent",
            boxShadow: active ? "0 10px 30px rgba(255,45,122,.30)" : "none", textShadow: active ? "0 1px 2px rgba(0,0,0,.18)" : dk ? "0 2px 18px rgba(0,0,0,.6)" : "0 2px 18px rgba(255,248,240,.9)" }}>{w.t}</span>
        );
      })}
    </div>
  );
};

// ---------- whip transition: blur + push on the way out, flash at the cut ----------
export const Whip: React.FC<{ cuts: number[]; children: React.ReactNode }> = ({ cuts, children }) => {
  const f = useCurrentFrame(); const t = f / 30;
  let k = 0, dir = 0;
  for (const c of cuts) {
    const d = t - c;
    if (d > -0.2 && d < 0) { k = Math.max(k, 1 + d / 0.2); dir = -1; }
    if (d >= 0 && d < 0.3) { const v = 1 - d / 0.3; if (v > k) { k = v; dir = 1; } }
  }
  const e = inOut(Math.max(0, Math.min(1, k)));
  return (
    <AbsoluteFill style={{ transform: `translateY(${dir * -e * 120}px) scale(${1 + e * 0.08})`, filter: `blur(${e * 18}px)`, opacity: 1 - e * 0.35 }}>
      {children}
    </AbsoluteFill>
  );
};
export const Flash: React.FC<{ cuts: number[] }> = ({ cuts }) => {
  const f = useCurrentFrame(); const t = f / 30;
  let o = 0;
  for (const c of cuts) { const d = Math.abs(t - c); if (d < 0.18) o = Math.max(o, 1 - d / 0.18); }
  return <AbsoluteFill style={{ background: "radial-gradient(60% 40% at 50% 45%, rgba(255,250,240,.95), rgba(255,214,170,.35) 50%, transparent 80%)", opacity: o * 0.7 }} />;
};

// ---------- UI pieces ----------
export const Tag: React.FC<{ children: React.ReactNode; p?: number; style?: React.CSSProperties }> = ({ children, p = 1, style }) => (
  <div dir="rtl" style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "12px 28px", borderRadius: 999, border: `2px solid rgba(255,255,255,.9)`, background: "rgba(255,255,255,.62)", boxShadow: "0 10px 30px rgba(90,50,40,.10)",
    fontFamily: AR, fontWeight: 600, fontSize: 36, color: C.ink, opacity: p, transform: `translateY(${(1 - p) * 20}px)`, ...style }}>{children}</div>
);

export const Phone: React.FC<{ x: number; y: number; w?: number; p?: number; tilt?: number; children: React.ReactNode }> = ({ x, y, w = 560, p = 1, tilt = 0, children }) => {
  const h = w * 2.05;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: h, borderRadius: w * 0.13, padding: 14, background: "linear-gradient(160deg,#2a2833,#0d0c12)",
      boxShadow: "0 50px 100px rgba(80,40,30,.30), 0 12px 24px rgba(80,40,30,.18), inset 0 0 0 2px rgba(255,255,255,.12)", opacity: p,
      transform: `perspective(1600px) translateY(${(1 - p) * 140}px) rotateX(${(1 - p) * 18}deg) rotateY(${tilt}deg) scale(${0.9 + 0.1 * p})` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: w * 0.11, overflow: "hidden", background: "#0b0b10" }}>
        {children}
        <div style={{ position: "absolute", top: 14, left: "50%", width: w * 0.3, height: 34, marginLeft: -w * 0.15, borderRadius: 20, background: "#000" }} />
      </div>
    </div>
  );
};

export const Glass: React.FC<{ style?: React.CSSProperties; children?: React.ReactNode }> = ({ style, children }) => (
  <div style={{ borderRadius: 36, background: "linear-gradient(160deg, rgba(255,255,255,.88), rgba(255,255,255,.62))", border: "1.5px solid rgba(255,255,255,.95)",
    boxShadow: "0 30px 70px rgba(90,50,40,.16), 0 6px 16px rgba(90,50,40,.08)", ...style }}>{children}</div>
);

export const WaButton: React.FC<{ p: number; label: string; y: number }> = ({ p, label, y }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
    <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 20, padding: "30px 64px", borderRadius: 999, background: AURORA, boxShadow: "0 30px 80px rgba(255,45,122,.45)",
      fontFamily: AR, fontWeight: 700, fontSize: 52, color: "#fff" }}>
      <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z" /></svg>
      {label}
    </div>
    <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 60, color: C.ink, letterSpacing: 1 }}>+212 701 177 915</div>
    <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 38, color: C.muted, letterSpacing: 1 }}>spotlightadz.ma</div>
  </div>
);

// =====================================================================
// v2 kit (Nov 2026): reel shell, headers, counters, icons, chat, CTA.
// =====================================================================
import { Audio, Sequence } from "remotion";

export type ReelData = { total: number; cuts: number[]; beats?: number[]; lines: Word[][] };
export const sec = (s: number) => Math.round(s * 30);

// Whole-reel shell: stage, VO mix, whip cuts between scenes, flash, synced captions, chrome.
// scenes[i] plays from edge i to edge i+1 (edges = [0, ...cuts, total]).
export const ReelShell: React.FC<{ data: ReelData; audio: string; scenes: React.FC[]; capHide?: (t: number, scene: number) => boolean; index?: (scene: number) => string | undefined; capY?: number;
  leaks?: boolean; loop?: boolean }> =
  ({ data, audio, scenes, capHide, index, capY = 1420, leaks = true, loop = true }) => {
    useFonts();
    const f = useCurrentFrame();
    const edges = [0, ...data.cuts, data.total];
    const sceneAt = (t: number) => Math.max(0, edges.findIndex((e, i) => t >= e && t < edges[i + 1]));
    const cur = sceneAt(f / 30);
    return (
      <Stage hue={cur * 0.7}>
        <Audio src={staticFile(audio)} />
        <Whip cuts={data.cuts}>
          {scenes.map((Sc, i) => (
            <Sequence key={i} from={sec(edges[i])} durationInFrames={sec(edges[i + 1] - edges[i]) + 1}><Sc /></Sequence>
          ))}
        </Whip>
        <Flash cuts={data.cuts} />
        {leaks && <LeakCuts cuts={data.cuts} />}
        {loop && <LoopBack total={data.total} Hook={scenes[0]} />}
        <Captions lines={data.lines} y={capY} hide={(t) => (capHide ? capHide(t, sceneAt(t)) : false)} />
        <Chrome total={data.total} index={index ? index(cur) : undefined} />
      </Stage>
    );
  };

// Kicker chip + kinetic headline used at the top of explainer scenes.
export const SceneHead: React.FC<{ kicker: React.ReactNode; words: string[]; hi?: number[]; size?: number; y?: number }> = ({ kicker, words, hi = [], size = 108, y = 230 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}>{kicker}</Tag></div>
      <Kinetic words={words} start={3} step={4} y={y + 90} size={size} hiIdx={hi} />
    </>
  );
};
export const Num: React.FC<{ n: string; label: string }> = ({ n, label }) => (
  <><span style={{ fontFamily: SG, fontWeight: 700 }}>{n}</span><span style={{ width: 2, height: 30, background: C.line }} />{label}</>
);

// Count-up number (Space Grotesk, gradient, glow). fmt receives the eased value.
export const Counter: React.FC<{ to: number; from?: number; start?: number; dur?: number; fmt?: (v: number) => string; size?: number; y: number; g?: string }> =
  ({ to, from = 0, start = 0, dur = 50, fmt = (v) => Math.round(v).toString(), size = 300, y, g = HOT }) => {
    const f = useCurrentFrame();
    const v = interpolate(f, [start, start + dur], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 4) });
    return (
      <div dir="ltr" style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", fontFamily: SG, fontWeight: 700, fontSize: size, letterSpacing: -size * 0.04, lineHeight: 1,
        filter: "drop-shadow(0 30px 80px rgba(255,45,122,.5))", fontVariantNumeric: "tabular-nums" }}><Grad g={g}>{fmt(v)}</Grad></div>
    );
  };

// Line icons (24px grid, stroke). Add new paths here, not inline in reels.
export const ICON: Record<string, string[]> = {
  heart: ["M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"],
  chat: ["M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.5A8.4 8.4 0 1 1 21 11.5z"],
  send: ["M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"],
  save: ["M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"],
  camera: ["M3 8h3l2-3h8l2 3h3v12H3z", "M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
  sun: ["M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"],
  list: ["M9 6h12M9 12h12M9 18h12", "M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"],
  cut: ["M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"],
  mic: ["M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3z", "M19 11a7 7 0 0 1-14 0M12 18v4"],
  type: ["M4 7V4h16v3M9 20h6M12 4v16"],
  pin: ["M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z", "M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  tag: ["M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z", "M7.5 7.5h.01"],
  bolt: ["M13 2 3 14h9l-1 8 10-12h-9z"],
  users: ["M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"],
  grid: ["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"],
  sparkle: ["M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z", "M19 17l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  moon: ["M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"],
  gift: ["M20 12v10H4V12M2 7h20v5H2zM12 22V7", "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"],
  target: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"],
  clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M12 6v6l4 2"],
  star: ["M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2 1.2-6.8-5-4.9 6.9-1z"],
  bulb: ["M9 18h6M10 22h4", "M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"],
  window: ["M3 3h18v18H3zM12 3v18M3 12h18"],
  globe: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"],
  film: ["M3 4h18v16H3z", "M7 4v16M17 4v16M3 8h4M3 12h4M3 16h4M17 8h4M17 12h4M17 16h4"],
  palette: ["M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1-.8-1.4-.8-2.4 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4c0-4.7-4-8.4-9-8.4z", "M7.5 11.5h.01M10 7.5h.01M15 7.5h.01"],
  chart: ["M3 21h18", "M6 17v-5M11 17V7M16 17v-8M21 17V4"],
  eye: ["M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  phone: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M11 18h2"],
  layers: ["M12 2 2 7l10 5 10-5-10-5z", "M2 17l10 5 10-5M2 12l10 5 10-5"],
  store: ["M3 9l1.5-5h15L21 9", "M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z", "M5 13v8h14v-8M10 21v-5h4v5"],
  card: ["M2 5h20v14H2z", "M2 10h20M6 15h4"],
  box: ["M21 8l-9-5-9 5 9 5 9-5z", "M3 8v8l9 5 9-5V8M12 13v8"],
  bell: ["M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9", "M13.7 21a2 2 0 0 1-3.4 0"],
  calendar: ["M3 5h18v16H3z", "M3 10h18M8 3v4M16 3v4"],
  repeat: ["M17 1l4 4-4 4", "M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4", "M21 13v2a4 4 0 0 1-4 4H3"],
  flame: ["M12 22c4 0 7-2.7 7-7 0-4-3-6-4-9-1 2-2 3-3.5 3.5C11 7 11 4 9 2 8 6 5 8.5 5 13.5 5 18.5 8 22 12 22z"],
  crown: ["M3 18h18M4 8l4 4 4-7 4 7 4-4-2 10H6z"],
  brush: ["M9.1 14.9 20 4l-1-1L8 13.9", "M7 14a3 3 0 0 0-3 3c0 1.5-1 2.5-2 3 1 .5 3 1 5 0a3 3 0 0 0 0-6z"],
  megaphone: ["M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z", "M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"],
};
export const LineIcon: React.FC<{ name: string; size?: number; color?: string; sw?: number; fill?: string }> = ({ name, size = 44, color = C.ink, sw = 2, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">{ICON[name].map((d, i) => <path key={i} d={d} />)}</svg>
);

// Chat bubble that pops in at frame `at0` (local). side "in" = customer (left, grey), "out" = business (right, green).
export const Bubble: React.FC<{ at0: number; side?: "in" | "out"; children: React.ReactNode; time?: string; size?: number; maxW?: number }> =
  ({ at0, side = "in", children, time, size = 26, maxW = 340 }) => {
    const p = useSpring(at0, 12);
    const out = side === "out";
    return (
      <div dir="rtl" style={{ alignSelf: out ? "flex-end" : "flex-start", maxWidth: maxW, padding: "14px 20px", borderRadius: out ? "22px 22px 6px 22px" : "22px 22px 22px 6px",
        background: out ? "#1f6f4a" : "#26252e", color: "#fff", fontFamily: AR, fontWeight: 500, fontSize: size, lineHeight: 1.4,
        opacity: Math.min(1, p * 1.4), transform: `scale(${0.75 + 0.25 * p})`, transformOrigin: out ? "right bottom" : "left bottom" }}>
        {children}
        {time && <div dir="ltr" style={{ fontFamily: SG, fontSize: 15, color: "rgba(255,255,255,.55)", marginTop: 4, textAlign: out ? "right" : "left" }}>{time}</div>}
      </div>
    );
  };

// Comment-keyword CTA: "كتب KEYWORD فالكومونتير" pill + WhatsApp line.
export const CommentCta: React.FC<{ p: number; keyword: string; y: number; wa?: boolean }> = ({ p, keyword, y, wa = true }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 28, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
    <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 18, padding: "28px 60px", borderRadius: 999, background: AURORA, boxShadow: "0 30px 80px rgba(255,45,122,.45)", fontFamily: AR, fontWeight: 700, fontSize: 54, color: "#fff" }}>
      <LineIcon name="chat" size={52} sw={2.2} color="#fff" />كتب <span style={{ fontFamily: SG, letterSpacing: 2 }}>{keyword}</span> فالكومونتير
    </div>
    {wa && <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 50, color: C.ink, letterSpacing: 1 }}>+212 701 177 915</div>}
    <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 36, color: C.muted, letterSpacing: 1 }}>spotlightadz.ma</div>
  </div>
);

// Small "مثال توضيحي" label for illustrative UI data.
export const Illustrative: React.FC<{ x?: number; y: number; o?: number }> = ({ x, y, o = 1 }) => (
  <div dir="rtl" style={{ position: "absolute", top: y, ...(x !== undefined ? { left: x } : { left: 0, right: 0, textAlign: "center" as const }), fontFamily: AR, fontWeight: 500, fontSize: 24, color: C.muted, opacity: o * 0.85 }}>مثال توضيحي</div>
);

// =====================================================================
// v3 kit (Nov 2026): light leaks, loop-back ending, fitted headlines, send CTA.
// Needs WebGL2 → renders use --gl=angle-egl (set in remotion.config.ts and stills.mjs).
// =====================================================================
import { Solid } from "remotion";
import { lightLeak } from "@remotion/effects/light-leak";
import { fitText } from "@remotion/layout-utils";

// Warm film light leak that blooms over each cut (0.8 s, peaks on the cut). Hue 0 = amber, 60 = brand pink.
export const LeakCuts: React.FC<{ cuts: number[]; strength?: number }> = ({ cuts, strength = 0.35 }) => {
  const f = useCurrentFrame(); const t = f / 30; const { width, height } = useVideoConfig();
  const i = cuts.findIndex((c) => Math.abs(t - c) < 0.3);
  if (i < 0) return null;
  const p = interpolate(t, [cuts[i] - 0.3, cuts[i] + 0.3], [0.1, 0.75], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity: strength, pointerEvents: "none" }}>
      <Solid width={width} height={height} color="#000000" effects={[lightLeak({ seed: i * 7 + 3, hueShift: i % 2 ? 60 : 0, progress: p })]} />
    </AbsoluteFill>
  );
};

// Seamless loop: the last 0.45 s cross-fades into the hook's first frame, so the replay feels continuous
// (rewatches add watch time, the #1 ranking signal).
export const LoopBack: React.FC<{ total: number; Hook: React.FC; dur?: number }> = ({ total, Hook, dur = 0.45 }) => {
  const f = useCurrentFrame(); const t = f / 30;
  if (t < total - dur) return null;
  const o = interpolate(t, [total - dur, total - 1 / 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  return (
    <AbsoluteFill style={{ opacity: o }}>
      <Stage><FrozenAt0><Hook /></FrozenAt0></Stage>
    </AbsoluteFill>
  );
};
// Renders children as they look at local frame 0.
const FrozenAt0: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <Sequence from={f} layout="none">{children}</Sequence>;
};

// One headline line auto-sized to fit a width (no more surprise wraps). Arabic: word-level, dir rtl.
export const FitLine: React.FC<{ text: string; y: number; max?: number; width?: number; weight?: number; family?: string; color?: string; grad?: string; p?: number }> =
  ({ text, y, max = 140, width = 920, weight = 700, family = "Readex", color = C.ink, grad, p = 1 }) => {
    const { fontSize } = fitText({ text, withinWidth: width, fontFamily: family, fontWeight: weight });
    const size = Math.min(max, fontSize * 0.97);
    return (
      <div dir="rtl" lang="ar" style={{ position: "absolute", top: y, left: 0, right: 0, textAlign: "center", fontFamily: family, fontWeight: weight, fontSize: size, lineHeight: 1.2, color,
        opacity: p, transform: `translateY(${(1 - p) * 40}px)`, whiteSpace: "nowrap" }}>
        {grad ? <Grad g={grad}>{text}</Grad> : text}
      </div>
    );
  };

// "Send this to…" CTA. Sends are the strongest signal for reaching NON-followers, so most reels end on a send ask.
export const SendCta: React.FC<{ p: number; to: string; y: number; wa?: boolean }> = ({ p, to, y, wa = true }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
    <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 18, padding: "28px 56px", borderRadius: 999, background: AURORA, boxShadow: "0 30px 80px rgba(255,45,122,.45)", fontFamily: AR, fontWeight: 700, fontSize: 52, color: "#fff" }}>
      <LineIcon name="send" size={50} sw={2.2} color="#fff" />صيفطها {to}
    </div>
    {wa && <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 46, color: C.ink, letterSpacing: 1 }}>+212 701 177 915</div>}
  </div>
);

// =====================================================================
// v5 kit (19 Nov 2026): stamp, browser mockup, save CTA, result card.
// =====================================================================

// Rubber stamp that slams in (scale 2 → 1, slight rotation). p = spring 0..1.
export const Stamp: React.FC<{ p: number; children: React.ReactNode; color?: string; x?: number; y: number; rot?: number; size?: number }> = ({ p, children, color = C.red, x, y, rot = -10, size = 120 }) => (
  <div style={{ position: "absolute", top: y, ...(x !== undefined ? { left: x } : { left: 0, right: 0 }), display: "flex", justifyContent: "center", opacity: Math.min(1, p * 2), transform: `rotate(${rot}deg) scale(${2.1 - 1.1 * p})` }}>
    <div dir="rtl" style={{ padding: `${size * 0.06}px ${size * 0.4}px ${size * 0.16}px`, border: `${Math.max(6, size * 0.07)}px solid ${color}`, borderRadius: size * 0.22, fontFamily: AR, fontWeight: 700, fontSize: size, lineHeight: 1.15, color,
      background: "rgba(255,248,240,.92)", boxShadow: `0 18px 50px ${color}44` }}>{children}</div>
  </div>
);

// Browser window mockup (light UI) with a URL bar; children = page content. Use for website/web-product scenes.
export const Browser: React.FC<{ x: number; y: number; w: number; h: number; url?: string; p?: number; tilt?: number; children?: React.ReactNode }> = ({ x, y, w, h, url = "yourshop.ma", p = 1, tilt = 0, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 30, overflow: "hidden", background: "#fff", opacity: p,
    boxShadow: "0 50px 110px rgba(90,50,40,.28), 0 10px 24px rgba(90,50,40,.14), inset 0 0 0 1.5px rgba(26,18,34,.08)",
    transform: `perspective(1800px) translateY(${(1 - p) * 120}px) rotateX(${(1 - p) * 14}deg) rotateY(${tilt}deg)` }}>
    <div style={{ height: 74, background: "#F4EFEA", display: "flex", alignItems: "center", gap: 12, padding: "0 26px", borderBottom: "1.5px solid rgba(26,18,34,.08)" }}>
      {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
      <div dir="ltr" style={{ marginLeft: 22, flex: 1, height: 42, borderRadius: 21, background: "#fff", display: "flex", alignItems: "center", gap: 10, padding: "0 20px", fontFamily: SG, fontWeight: 500, fontSize: 24, color: C.muted }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.muted} strokeWidth="2.4"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>{url}
      </div>
    </div>
    <div style={{ position: "relative", height: h - 74 }}>{children}</div>
  </div>
);

// "Save this" CTA (bookmark icon pill). Use when the reel is a how-to people come back to.
export const SaveCta: React.FC<{ p: number; label: string; y: number; sub?: string }> = ({ p, label, y, sub }) => (
  <div style={{ position: "absolute", top: y, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 26, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
    <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 18, padding: "28px 60px", borderRadius: 999, background: AURORA, boxShadow: "0 30px 80px rgba(255,45,122,.45)", fontFamily: AR, fontWeight: 700, fontSize: 54, color: "#fff" }}>
      <LineIcon name="save" size={50} sw={2.2} color="#fff" />{label}
    </div>
    {sub && <div dir="rtl" style={{ fontFamily: AR, fontWeight: 600, fontSize: 40, color: C.muted }}>{sub}</div>}
  </div>
);

// Client result card: brand line (Latin) + handle, giant count-up number, Darija label. Proof scenes in result reels.
export const ResultCard: React.FC<{ name: string; handle?: string; to: number; fmt: (v: number) => string; label: string; y?: number; g?: string; start?: number }> =
  ({ name, handle, to, fmt, label, y = 430, g = HOT, start = 6 }) => {
    const f = useCurrentFrame();
    const p = useSpring(0, 15);
    return (
      <div style={{ position: "absolute", top: y, left: 90, right: 90, opacity: p, transform: `translateY(${(1 - p) * 70}px) scale(${0.94 + 0.06 * p})` }}>
        <Glass style={{ padding: "44px 40px 50px", textAlign: "center", position: "relative", height: 600 }}>
          <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 58, color: C.ink, letterSpacing: -1 }}>{name}</div>
          {handle && <div style={{ fontFamily: SG, fontWeight: 500, fontSize: 30, color: C.muted, marginTop: 6 }}>{handle}</div>}
          <div style={{ height: 2, background: C.line, margin: "28px 60px 0" }} />
          <Counter to={to} fmt={fmt} start={start} dur={40} size={210} y={210} g={g} />
          <div dir="rtl" style={{ position: "absolute", left: 0, right: 0, top: 470, fontFamily: AR, fontWeight: 600, fontSize: 50, color: C.ink, opacity: at(f, start + 24, 14) }}>{label}</div>
        </Glass>
      </div>
    );
  };

// =====================================================================
// v6 kit (26 Nov 2026): story bars, before/after wipe, animated bars, waveform, fader, poll sticker.
// =====================================================================

// Instagram-story progress bars (n segments, `active` index fills by `p` 0..1). Put inside a Phone screen or full-frame.
export const StoryBars: React.FC<{ n: number; active: number; p: number; top?: number; inset?: number; dark?: boolean }> = ({ n, active, p, top = 60, inset = 24, dark = true }) => (
  <div style={{ position: "absolute", top, left: inset, right: inset, display: "flex", gap: 6 }}>
    {[...Array(n)].map((_, i) => (
      <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: dark ? "rgba(255,255,255,.3)" : "rgba(26,18,34,.15)", overflow: "hidden" }}>
        <div style={{ width: `${i < active ? 100 : i === active ? p * 100 : 0}%`, height: "100%", background: dark ? "#fff" : C.ink }} />
      </div>
    ))}
  </div>
);

// Before/after wipe: renders `children` twice, the left part through `before` CSS filter, a handle at `p` (0..1 from right to left in RTL feel).
export const BeforeAfter: React.FC<{ x: number; y: number; w: number; h: number; p: number; before?: string; labels?: [string, string]; children: React.ReactNode }> =
  ({ x, y, w, h, p, before = "saturate(.15) brightness(.82) contrast(.85)", labels = ["قبل", "من بعد"], children }) => {
    const cut = w * (1 - p);
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 34, overflow: "hidden", boxShadow: "0 40px 90px rgba(90,50,40,.25)" }}>
        <div style={{ position: "absolute", inset: 0 }}>{children}</div>
        <div style={{ position: "absolute", inset: 0, filter: before, clipPath: `inset(0 ${w - cut}px 0 0)` }}>{children}</div>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: cut - 3, width: 6, background: "#fff", boxShadow: "0 0 20px rgba(0,0,0,.25)" }}>
          <div style={{ position: "absolute", top: h / 2 - 36, left: -33, width: 72, height: 72, borderRadius: 36, background: "#fff", boxShadow: "0 10px 30px rgba(0,0,0,.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SG, fontWeight: 700, fontSize: 30, color: C.ink }}>‹›</div>
        </div>
        {[0, 1].map((k) => (
          <div key={k} dir="rtl" style={{ position: "absolute", top: 24, [k ? "right" : "left"]: 24, padding: "8px 22px", borderRadius: 99, background: k ? AURORA : "rgba(26,18,34,.7)", color: "#fff", fontFamily: AR, fontWeight: 700, fontSize: 30 } as React.CSSProperties}>{labels[k]}</div>
        ))}
      </div>
    );
  };

// Vertical bar chart that grows from the base. values 0..1, labels under each bar, `hi` index gets the gradient.
export const Bars: React.FC<{ values: number[]; labels?: string[]; p: number; h?: number; hi?: number; w?: number; color?: string }> = ({ values, labels, p, h = 360, hi = -1, w = 64, color = "rgba(26,18,34,.18)" }) => (
  <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: h + 50 }}>
    {values.map((v, i) => {
      const q = interpolate(p, [i * 0.08, i * 0.08 + 0.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
      return (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ width: w, height: h * v * q, borderRadius: 14, background: i === hi ? AURORA : color, boxShadow: i === hi ? "0 16px 40px rgba(255,45,122,.35)" : "none" }} />
          {labels && <div style={{ fontFamily: SG, fontWeight: 500, fontSize: 24, color: C.muted }}>{labels[i]}</div>}
        </div>
      );
    })}
  </div>
);

// Audio waveform strip (deterministic), height scaled by `level` 0..1, scrolls with the frame.
export const Waveform: React.FC<{ w: number; h: number; level: number; color?: string; bars?: number; seed?: number }> = ({ w, h, level, color = C.pink, bars = 48, seed = 1 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {[...Array(bars)].map((_, i) => {
        const a = 0.2 + Math.abs(Math.sin(i * 1.3 + seed + f * 0.18) * Math.cos(i * 0.37 + f * 0.07)) * 0.8;
        const bh = Math.max(6, a * h * level);
        return <rect key={i} x={(i * w) / bars + 2} y={(h - bh) / 2} width={w / bars - 4} height={bh} rx={(w / bars - 4) / 2} fill={color} />;
      })}
    </svg>
  );
};

// Mixer fader (vertical): label, track, knob at `v` 0..1.
export const Fader: React.FC<{ v: number; label: string; color?: string; h?: number }> = ({ v, label, color = C.pink, h = 420 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
    <div style={{ position: "relative", width: 90, height: h }}>
      <div style={{ position: "absolute", left: 38, top: 0, bottom: 0, width: 14, borderRadius: 7, background: "rgba(26,18,34,.12)" }} />
      <div style={{ position: "absolute", left: 38, bottom: 0, height: h * v, width: 14, borderRadius: 7, background: color }} />
      <div style={{ position: "absolute", left: 0, bottom: h * v - 26, width: 90, height: 52, borderRadius: 14, background: "#fff", border: `5px solid ${C.ink}`, boxShadow: "0 10px 24px rgba(0,0,0,.18)" }} />
    </div>
    <div dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 38, color: C.ink }}>{label}</div>
  </div>
);

// Story poll sticker (white card, question + two options with %). p = entrance, vote = 0..1 fills the results.
export const PollSticker: React.FC<{ q: string; a: string; b: string; p: number; vote?: number; pa?: number; w?: number }> = ({ q, a, b, p, vote = 0, pa = 0.7, w = 380 }) => (
  <div dir="rtl" style={{ width: w, padding: "22px 20px", borderRadius: 26, background: "#fff", boxShadow: "0 18px 40px rgba(0,0,0,.25)", opacity: p, transform: `scale(${0.7 + 0.3 * p}) rotate(-3deg)` }}>
    <div style={{ fontFamily: AR, fontWeight: 700, fontSize: 30, color: C.ink, textAlign: "center", marginBottom: 14 }}>{q}</div>
    {[[a, pa], [b, 1 - pa]].map(([t, v], i) => (
      <div key={i} style={{ position: "relative", height: 58, borderRadius: 16, background: "#F1ECE8", marginTop: i ? 10 : 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${(v as number) * 100 * vote}%`, background: i ? "rgba(123,60,242,.25)" : "rgba(255,45,122,.3)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 18px", fontFamily: AR, fontWeight: 600, fontSize: 28, color: C.ink }}>
          <span>{t as string}</span><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, opacity: vote }}>{Math.round((v as number) * 100 * vote)}%</span>
        </div>
      </div>
    ))}
  </div>
);

// =====================================================================
// v7 kit (3 Dec 2026): notification banner, toggle, star rating, month grid, colour swatches, embers, pass card.
// =====================================================================

// iOS-style notification banner (dark glass, for phone lock screens). p = entrance 0..1 (slides down + fades).
export const Notif: React.FC<{ p: number; title: string; body: string; time?: string; icon?: string; color?: string; w?: number }> = ({ p, title, body, time = "now", icon = "bell", color = C.cya, w = 400 }) => (
  <div dir="rtl" style={{ width: w, padding: "16px 18px", borderRadius: 26, background: "rgba(40,38,52,.82)", border: "1px solid rgba(255,255,255,.14)", boxShadow: "0 14px 30px rgba(0,0,0,.35)",
    display: "flex", gap: 14, alignItems: "flex-start", opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * -40}px) scale(${0.94 + 0.06 * p})` }}>
    <div style={{ width: 52, height: 52, borderRadius: 14, background: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name={icon} size={30} color="#fff" sw={2.4} /></div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 24, color: "#fff" }}>{title}</span>
        <span dir="ltr" style={{ fontFamily: SG, fontWeight: 500, fontSize: 18, color: "rgba(255,255,255,.5)" }}>{time}</span>
      </div>
      <div style={{ fontFamily: AR, fontWeight: 500, fontSize: 22, lineHeight: 1.4, color: "rgba(255,255,255,.85)", marginTop: 4 }}>{body}</div>
    </div>
  </div>
);

// Settings toggle (on = aurora track, knob slides). v 0..1.
export const Toggle: React.FC<{ v: number; size?: number }> = ({ v, size = 1 }) => (
  <div style={{ position: "relative", width: 110 * size, height: 62 * size, borderRadius: 31 * size, background: v > 0.5 ? AURORA : "rgba(26,18,34,.18)", transition: "none", flexShrink: 0 }}>
    <div style={{ position: "absolute", top: 5 * size, left: (5 + 48 * v) * size, width: 52 * size, height: 52 * size, borderRadius: 26 * size, background: "#fff", boxShadow: "0 4px 10px rgba(0,0,0,.2)" }} />
  </div>
);

// Five stars that fill one by one. p 0..1 over the whole row.
export const StarRow: React.FC<{ p: number; size?: number; color?: string }> = ({ p, size = 70, color = C.yel }) => (
  <div dir="ltr" style={{ display: "flex", gap: size * 0.18, justifyContent: "center" }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const q = interpolate(p, [i * 0.16, i * 0.16 + 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return <div key={i} style={{ transform: `scale(${0.7 + 0.3 * q + Math.sin(q * Math.PI) * 0.25})` }}><LineIcon name="star" size={size} color={q > 0.5 ? color : "rgba(26,18,34,.25)"} fill={q > 0.5 ? color : "none"} sw={1.6} /></div>;
    })}
  </div>
);

// Month calendar (7 cols, RTL week starting Monday). cells: label per day (or ""), colours by label. p reveals cells in order.
export const MonthGrid: React.FC<{ cells: string[]; colors: Record<string, string>; p: number; w?: number; days?: string[] }> = ({ cells, colors, p, w = 900, days = ["ن", "ث", "ر", "خ", "ج", "س", "ح"] }) => {
  const cw = (w - 6 * 12) / 7;
  return (
    <div dir="rtl" style={{ width: w }}>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(7, ${cw}px)`, gap: 12, marginBottom: 12 }}>
        {days.map((d) => <div key={d} style={{ textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 26, color: C.muted }}>{d}</div>)}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(7, ${cw}px)`, gap: 12 }}>
        {cells.map((c, i) => {
          const q = interpolate(p, [i / cells.length * 0.8, i / cells.length * 0.8 + 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ height: cw * 0.95, borderRadius: 18, background: "rgba(255,255,255,.7)", border: "1.5px solid rgba(255,255,255,.95)", position: "relative", overflow: "hidden" }}>
              <div dir="ltr" style={{ position: "absolute", top: 8, left: 10, fontFamily: SG, fontWeight: 700, fontSize: 20, color: C.muted }}>{i + 1}</div>
              {c && <div style={{ position: "absolute", left: 8, right: 8, bottom: 10, height: cw * 0.36, borderRadius: 10, background: colors[c] || C.pink, opacity: q, transform: `scaleX(${q})`, transformOrigin: "right",
                display: "flex", alignItems: "center", justifyContent: "center", fontFamily: AR, fontWeight: 700, fontSize: Math.min(20, cw * 0.18), color: "#fff", whiteSpace: "nowrap" }}>{c}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Brand colour swatches with hex codes (branding scenes). p staggers them in.
export const SwatchRow: React.FC<{ colors: string[]; p: number; size?: number; names?: string[] }> = ({ colors, p, size = 170, names }) => (
  <div dir="ltr" style={{ display: "flex", gap: 22, justifyContent: "center" }}>
    {colors.map((c, i) => {
      const q = interpolate(p, [i * 0.15, i * 0.15 + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
      return (
        <div key={i} style={{ width: size, opacity: q, transform: `translateY(${(1 - q) * 40}px)` }}>
          <div style={{ height: size, borderRadius: 26, background: c, boxShadow: `0 18px 40px ${c}55`, border: "2px solid rgba(255,255,255,.7)" }} />
          <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 24, color: C.ink, marginTop: 12, textAlign: "center", letterSpacing: 1 }}>{c.toUpperCase()}</div>
          {names && <div dir="rtl" style={{ fontFamily: AR, fontWeight: 600, fontSize: 24, color: C.muted, textAlign: "center" }}>{names[i]}</div>}
        </div>
      );
    })}
  </div>
);

// Warm embers rising (deterministic particles): grills, fire, heat. Full-frame layer.
export const Embers: React.FC<{ n?: number; o?: number; top?: number }> = ({ n = 28, o = 1, top = 1500 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
      {[...Array(n)].map((_, i) => {
        const sp = 2.2 + (i % 5) * 0.7, life = 900;
        const yy = top - ((f * sp + i * 137) % life);
        const xx = 80 + ((i * 211) % 920) + Math.sin(f / 14 + i) * 26;
        const r = 4 + (i % 4) * 2.5;
        const fade = Math.min(1, (top - yy) / 120) * Math.max(0, (yy - (top - life)) / life);
        return <div key={i} style={{ position: "absolute", left: xx, top: yy, width: r * 2, height: r * 2, borderRadius: r, background: i % 3 ? C.yel : C.red, boxShadow: `0 0 ${r * 4}px ${i % 3 ? C.yel : C.ora}`, opacity: fade * 0.85 }} />;
      })}
    </AbsoluteFill>
  );
};

// Membership pass card (credit-card ratio) with aurora rim and a moving sheen. p = entrance; tilt in degrees.
export const PassCard: React.FC<{ p: number; title: string; sub?: string; tilt?: number; w?: number }> = ({ p, title, sub, tilt = 0, w = 760 }) => {
  const f = useCurrentFrame();
  const sheen = ((f * 2.2) % 260) - 80;
  return (
    <div style={{ width: w, height: w * 0.63, borderRadius: 44, padding: 5, background: AURORA, boxShadow: "0 60px 120px rgba(123,60,242,.35), 0 20px 40px rgba(90,50,40,.2)", opacity: p,
      transform: `perspective(1800px) rotateY(${tilt + (1 - p) * -40}deg) rotateX(${(1 - p) * 20}deg) translateY(${(1 - p) * 120}px)` }}>
      <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: 40, overflow: "hidden", background: "linear-gradient(150deg,#221A2C,#0E0B14)" }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(115deg, transparent ${sheen}%, rgba(255,255,255,.16) ${sheen + 10}%, transparent ${sheen + 22}%)` }} />
        <div style={{ position: "absolute", top: 44, left: 50, display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={staticFile("logo.webp")} style={{ width: 54, height: 54 }} />
          <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 32, color: "#fff" }}>Spotlight Adz</span>
        </div>
        <div style={{ position: "absolute", top: 50, right: 50 }}><LineIcon name="crown" size={56} color={C.yel} sw={2.2} /></div>
        <div style={{ position: "absolute", left: 50, bottom: 46, fontFamily: SG, fontWeight: 700, fontSize: w * 0.2, lineHeight: 1, letterSpacing: -4 }}><Grad g={AURORA}>{title}</Grad></div>
        {sub && <div dir="rtl" style={{ position: "absolute", right: 50, bottom: 56, fontFamily: AR, fontWeight: 600, fontSize: 34, color: "rgba(255,255,255,.7)" }}>{sub}</div>}
      </div>
    </div>
  );
};

// =====================================================================
// v8 kit (10 Dec 2026): loading states, reel insights, comment rows, route map, question card.
// =====================================================================

// Loading ring (web/app "still loading" beats). spin in turns per second.
export const Spinner: React.FC<{ size?: number; color?: string; sw?: number; spin?: number }> = ({ size = 120, color = C.pink, sw = 10, spin = 1.2 }) => {
  const f = useCurrentFrame();
  const r = (size - sw) / 2; const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: `rotate(${(f / 30) * spin * 360}deg)` }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(26,18,34,.1)" strokeWidth={sw} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${c * 0.28} ${c}`} />
    </svg>
  );
};

// Thin progress bar that crawls and stalls (p 0..1 = fill). Use under a browser URL bar.
export const LoadBar: React.FC<{ p: number; w: number; color?: string }> = ({ p, w, color = C.pink }) => (
  <div style={{ width: w, height: 8, borderRadius: 4, background: "rgba(26,18,34,.08)", overflow: "hidden" }}>
    <div style={{ width: `${Math.max(0, Math.min(1, p)) * 100}%`, height: "100%", borderRadius: 4, background: color }} />
  </div>
);

// Reel insights row (views / likes / comments / sends) as on an Instagram reel. values are display strings.
export const InsightRow: React.FC<{ values: [string, string, string, string]; dark?: boolean; size?: number; hi?: number }> = ({ values, dark = true, size = 40, hi = -1 }) => {
  const icons = ["eye", "heart", "chat", "send"];
  const ink = dark ? "#fff" : C.ink;
  return (
    <div dir="ltr" style={{ display: "flex", justifyContent: "space-around", alignItems: "center", gap: size * 0.6 }}>
      {icons.map((ic, i) => (
        <div key={ic} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.2 }}>
          <LineIcon name={ic} size={size * 1.1} color={i === hi ? C.pink : ink} sw={2} />
          <span style={{ fontFamily: SG, fontWeight: 700, fontSize: size * 0.8, color: i === hi ? C.pink : ink, fontVariantNumeric: "tabular-nums" }}>{values[i]}</span>
        </div>
      ))}
    </div>
  );
};

// One Instagram-style comment line (avatar dot, handle, Darija text, optional "reply" state).
export const CommentRow: React.FC<{ p: number; handle: string; text: string; replied?: number; dark?: boolean; size?: number; color?: string }> = ({ p, handle, text, replied = 0, dark = true, size = 28, color = C.pink }) => (
  <div style={{ display: "flex", gap: 16, alignItems: "flex-start", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
    <div style={{ width: size * 1.6, height: size * 1.6, borderRadius: size, background: color, flexShrink: 0 }} />
    <div style={{ flex: 1 }}>
      <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: size * 0.8, color: dark ? "rgba(255,255,255,.7)" : C.muted }}>{handle}</div>
      <div dir="rtl" style={{ fontFamily: AR, fontWeight: 500, fontSize: size, lineHeight: 1.35, color: dark ? "#fff" : C.ink, textAlign: "right" }}>{text}</div>
      {replied > 0 && <div dir="rtl" style={{ marginTop: 6, fontFamily: AR, fontWeight: 600, fontSize: size * 0.75, color: C.green, opacity: replied, textAlign: "right" }}>تجاوب ✓</div>}
    </div>
  </div>
);

// Flat illustrated town map with two pins and a dashed route that draws itself (p 0..1). Local businesses, "second shop", delivery.
export const RouteMap: React.FC<{ w?: number; h?: number; p: number; pinB?: number; a?: [number, number]; b?: [number, number]; labels?: [string, string] }> =
  ({ w = 900, h = 760, p, pinB = 1, a = [0.24, 0.72], b = [0.76, 0.26], labels }) => {
    const f = useCurrentFrame();
    const ax = a[0] * w, ay = a[1] * h, bx = b[0] * w, by = b[1] * h;
    const d = `M${ax} ${ay} C ${ax} ${ay - h * 0.32}, ${bx - w * 0.3} ${by + h * 0.05}, ${bx} ${by}`;
    const blocks = [...Array(12)].map((_, i) => ({ x: (i % 4) * (w / 4) + 26, y: Math.floor(i / 4) * (h / 3) + 26, ww: w / 4 - 52, hh: h / 3 - 52 }));
    const Pin: React.FC<{ x: number; y: number; s: number; color: string; label?: string }> = ({ x, y, s, color, label }) => (
      <g transform={`translate(${x} ${y - (1 - s) * 60}) scale(${s})`} opacity={Math.min(1, s * 1.5)}>
        <ellipse cx={0} cy={6} rx={26} ry={9} fill="rgba(26,18,34,.18)" />
        <path d="M0 0 C -40 -50 -40 -100 0 -100 C 40 -100 40 -50 0 0Z" fill={color} stroke={C.ink} strokeWidth={5} />
        <circle cx={0} cy={-66} r={15} fill="#fff" />
        {label && <text x={0} y={-118} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={56} fill={C.ink}>{label}</text>}
      </g>
    );
    return (
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
        <rect x={0} y={0} width={w} height={h} rx={40} fill="#FFF8F0" stroke={C.ink} strokeWidth={5} />
        {blocks.map((k, i) => <rect key={i} x={k.x} y={k.y} width={k.ww} height={k.hh} rx={18} fill={i % 5 === 2 ? "#D9EED8" : "#F1E4D4"} />)}
        <path d={d} fill="none" stroke="rgba(26,18,34,.12)" strokeWidth={14} strokeLinecap="round" />
        <path d={d} fill="none" stroke={C.pink} strokeWidth={10} strokeLinecap="round" strokeDasharray="1 0" pathLength={1} style={{ strokeDasharray: `${p} 1` }} />
        <circle cx={ax} cy={ay} r={10 + Math.sin(f / 8) * 2} fill={C.pink} opacity={0.3} />
        <Pin x={ax} y={ay} s={1} color={C.yel} label={labels?.[0]} />
        <Pin x={bx} y={by} s={pinB} color={C.pink} label={labels?.[1]} />
      </svg>
    );
  };

// Index card with a big number and a question (brief / onboarding / FAQ beats). Paper look, slight rotation.
export const QCard: React.FC<{ n: string; q: string; p: number; rot?: number; w?: number; accent?: string }> = ({ n, q, p, rot = -2, w = 820, accent = C.pink }) => (
  <div style={{ width: w, padding: "40px 48px 46px", borderRadius: 26, background: "#FFFDF8", border: `4px solid ${C.ink}`, boxShadow: "10px 12px 0 rgba(26,18,34,.14)",
    opacity: Math.min(1, p * 1.5), transform: `rotate(${rot * p}deg) translateY(${(1 - p) * 90}px) scale(${0.92 + 0.08 * p})`,
    backgroundImage: "repeating-linear-gradient(0deg, transparent 0 62px, rgba(34,211,238,.18) 62px 64px)" }}>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 64, color: accent }}>{n}</span>
      <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 90, color: C.ink, opacity: 0.12 }}>؟</span>
    </div>
    <div dir="rtl" style={{ marginTop: 10, fontFamily: AR, fontWeight: 700, fontSize: 64, lineHeight: 1.3, color: C.ink, textAlign: "right" }}>{q}</div>
  </div>
);
