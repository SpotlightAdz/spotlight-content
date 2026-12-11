// Dec W3 Mon (remake, 11 Dec 2026, motionmaxxing rules): "Visitors land on your site… and leave in 3 seconds?"
//
// ONE IDEA: we watch one shop's website fail a visitor three times, then the same page gets fixed and the visitor messages on WhatsApp.
// ONE WORLD: the page itself, magnified (≥ 0.9 W), one camera group (R6.1); a touch dot (the visitor's thumb) is the carrier across every cut.
// Ground flips by act (T15): problem act = dusk charcoal with cold light, the page desaturated; answer act = sunlit cream, full colour.
// No chrome, no kicker chips, no 3D blobs. Words land at speech rhythm and the key word acts out its meaning ("تقيل" falls and bends the bar).
//
// Beats (what each buys):
//  0 hook   0.00–3.75  buys: "3 seconds is all I give a site" (the thumb's 3-second ring runs out, it swipes the page away)
//  1 slow   3.75–7.95  buys: "a heavy site loses me" (camera snaps onto the stalled bar, "تقيل" drops on it)
//  2 no WA  7.95–12.33 buys: "I wanted to ask and couldn't" (camera scrolls, the thumb taps an empty slot, nothing answers)
//  3 vague 12.33–18.75 buys: "the first line must say what & for whom" (the vague headline is replaced word by word)
//  4 fixed 18.75–23.85 buys: "this is what a selling site feels like" (light, clear, WhatsApp lands in the empty slot; tap → chat)  ← hero moment
//  5 cta   23.85–28.71 buys: "send this to that friend" (the page steps back, the send pill is tapped)
// The shop "حلويات نور" is fictional; page content is illustrative (label shown).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Grad, Grain, Captions, LineIcon, useFonts, ReelData } from "../brand";
import { E, mv, track, arrive, press, drift, lerpColor, sec, Key } from "../film/motion";
import data from "./V1F.json";
const D = data as ReelData;
const WORDS = D.lines.flat();
const wt = (txt: string, nth = 0) => WORDS.filter((w) => w.t.startsWith(txt))[nth]?.s ?? 0;
const F = (s: number) => Math.round(s * 30);
const CUT = D.cuts.map(F); // [112, 238, 370, 563, 715]
const END = Math.round(D.total * 30);
const INK = "#1A1222";

// ---------- the page (page coords: 1000 wide) ----------
const Cookie: React.FC<{ x: number; y: number; r: number; c: string; seed: number }> = ({ x, y, r, c, seed }) => (
  <g transform={`translate(${x} ${y}) rotate(${seed * 37})`}>
    <circle r={r} fill={c} />
    <circle r={r} fill="url(#ck)" />
    <circle r={r} fill="none" stroke="rgba(110,50,20,.35)" strokeWidth={r * 0.06} />
    {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={Math.cos(k * 1.1 + seed) * r * 0.45} cy={Math.sin(k * 1.1 + seed) * r * 0.45} r={r * 0.045} fill="#FFF4DC" />)}
    <circle r={r * 0.62} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth={r * 0.08} strokeDasharray={`${r * 0.25} ${r * 0.18}`} />
    <circle r={r * 0.18} fill="rgba(120,60,30,.35)" />
  </g>
);
const Page: React.FC<{ f: number; loaded: number; color: number; oldOut: number; newIn: number[]; slot: number; wa: { s: number; o: number }; waPress: number; barP: number; barSquash: number }> =
  ({ f, loaded, color, oldOut, newIn, slot, wa, waPress, barP, barSquash }) => {
    const shimmer = ((f * 14) % 1400) - 200;
    const sk = (x: number, y: number, w: number, h: number, r = 18) => (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, overflow: "hidden", background: "#3A3340" }}>
        <div style={{ position: "absolute", top: 0, bottom: 0, left: shimmer - x, width: 220, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent)" }} />
      </div>
    );
    const newWords = ["حلويات بلدية", "للأعراس", "فتطوان"];
    return (
      <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 1900, borderRadius: 44, overflow: "hidden", background: "#FFFBF5",
        filter: `saturate(${0.55 + 0.45 * color}) brightness(${0.84 + 0.16 * color}) hue-rotate(${(1 - color) * -12}deg)`, boxShadow: `0 80px 160px rgba(0,0,0,${0.55 - 0.35 * color})` }}>
        {/* top bar + load bar */}
        <div dir="rtl" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 110, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 50px", borderBottom: "2px solid #EFE6DA" }}>
          <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 40, color: INK }}>حلويات نور</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{[0, 1, 2].map((i) => <div key={i} style={{ width: 40, height: 5, borderRadius: 3, background: INK }} />)}</div>
        </div>
        <div style={{ position: "absolute", top: 110, left: 0, right: 0, height: 12, background: "#EFE6DA", opacity: 1 - loaded, transform: `scaleY(${barSquash})`, transformOrigin: "50% 0" }}>
          <div style={{ width: `${barP * 100}%`, height: "100%", background: C.pink, marginLeft: "auto" }} />
        </div>
        <div dir="rtl" style={{ position: "absolute", top: 132, right: 150, fontFamily: AR, fontWeight: 500, fontSize: 24, color: "#9A8E98", opacity: loaded }}>مثال توضيحي · محل خيالي</div>
        {/* skeleton while loading */}
        <div style={{ position: "absolute", inset: 0, background: "#2B2530", opacity: 1 - loaded, top: 122 }}>
          {sk(560, 70, 390, 56)}{sk(300, 150, 650, 56)}{sk(420, 230, 530, 36)}{sk(50, 340, 900, 500, 32)}{sk(50, 880, 420, 50)}{sk(50, 980, 430, 420, 26)}{sk(520, 980, 430, 420, 26)}<svg width="1000" height="420" style={{ position: "absolute", left: 0, top: 0 }}><circle cx={500} cy={210} r={80} fill="none" stroke="#4A4250" strokeWidth={16} /><circle cx={500} cy={210} r={80} fill="none" stroke={C.pink} strokeWidth={16} strokeLinecap="round" strokeDasharray="130 503" transform={`rotate(${f * 12} 500 210)`} /></svg>
        </div>
        {/* loaded content */}
        <div dir="rtl" style={{ position: "absolute", inset: 0, opacity: loaded }}>
          {/* headline: old vague one leaves, the clear one arrives word by word */}
          <div style={{ position: "absolute", top: 170, left: 150, right: 150, height: 260 }}>
            <div style={{ position: "absolute", inset: 0 }}>
              {["مرحبا بكم", "فالموقع ديالنا"].map((w, i) => {
                const p = Math.min(1, Math.max(0, oldOut * 1.3 - i * 0.3));
                return <div key={w} style={{ fontFamily: AR, fontWeight: 700, fontSize: 66, lineHeight: 1.2, color: INK, opacity: 1 - p, transform: `translateY(${E.accelExit(p) * 160}px)`, filter: `blur(${p * 6}px)` }}>{w}</div>;
              })}
              <div style={{ fontFamily: AR, fontWeight: 500, fontSize: 36, color: "#8A7E88", marginTop: 14, opacity: 1 - oldOut }}>أحسن جودة · أحسن ثمن</div>
            </div>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexWrap: "wrap", alignContent: "flex-start", gap: "0 22px" }}>
              {newWords.map((w, i) => (
                <span key={w} style={{ fontFamily: AR, fontWeight: 700, fontSize: 66, lineHeight: 1.25, color: INK, opacity: Math.min(1, newIn[i] * 3), display: "inline-block",
                  transform: `scale(${1.5 - 0.5 * E.snapSettle(newIn[i])})`, transformOrigin: "100% 60%",
                  boxShadow: i > 0 ? `inset 0 -${Math.round(26 * Math.min(1, Math.max(0, newIn[2] * 1.4 - 0.4)))}px 0 ${C.yel}88` : "none" }}>{w}</span>
              ))}
              <div style={{ width: "100%", fontFamily: AR, fontWeight: 500, fontSize: 32, color: "#8A7E88", marginTop: 6, opacity: newIn[2] }}>الطلب قبل 3 أيام · التوصيل فتطوان</div>
            </div>
          </div>
          {/* hero image */}
          <div style={{ position: "absolute", top: 460, left: 50, width: 900, height: 500, borderRadius: 36, overflow: "hidden", background: "linear-gradient(160deg,#F6D9B8,#EFC9A4)" }}>
            <svg width="900" height="500"><defs><radialGradient id="ck" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff" stopOpacity=".35" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#5a2a10" stopOpacity=".25" /></radialGradient></defs>
              <ellipse cx={450} cy={300} rx={360} ry={150} fill="#FFF6EA" />
              {[[300, 270, 70, "#E8A85C"], [440, 300, 82, "#D9864B"], [590, 265, 66, "#F2C27A"], [370, 350, 58, "#C9733F"], [520, 360, 60, "#E8A85C"], [660, 340, 52, "#D9864B"]].map(([x, y, r, c], i) =>
                <Cookie key={i} x={(x as number) + Math.sin(f / 40 + i) * 3} y={y as number} r={r as number} c={c as string} seed={i} />)}
            </svg>
          </div>
          {/* price row + the slot where the WhatsApp button belongs */}
          <div style={{ position: "absolute", top: 1000, right: 150, fontFamily: AR, fontWeight: 600, fontSize: 40, color: INK }}>علبة 1 كيلو</div>
          <div dir="ltr" style={{ position: "absolute", top: 1048, right: 150, fontFamily: AR, fontWeight: 700, fontSize: 52, color: INK }}>180 DH</div>
          <div style={{ position: "absolute", top: 980, left: 170, width: 150, height: 150, borderRadius: 75, border: `6px dashed ${C.red}`, opacity: slot * (0.55 + 0.45 * Math.abs(Math.sin(f / 7))) }} />
          <div style={{ position: "absolute", top: 980, left: 170, width: 150, height: 150, borderRadius: 75, background: C.green, display: "flex", alignItems: "center", justifyContent: "center",
            opacity: wa.o, transform: `scale(${wa.s * waPress})`, boxShadow: "0 24px 60px rgba(37,211,102,.55)" }}>
            <LineIcon name="chat" size={84} color="#fff" sw={2.3} />
          </div>
          {/* products */}
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", top: 1180 + Math.floor(i / 2) * 360, left: i % 2 ? 50 : 520, width: 430, height: 330, borderRadius: 28, background: ["#F3C9C9", "#E8DCC9", "#F6D9B8", "#F3E1C9"][i] }}>
              <svg width="430" height="250"><Cookie x={215} y={135} r={78} c={["#D9864B", "#C9733F", "#E8A85C", "#F2C27A"][i]} seed={i + 3} /></svg>
              <div style={{ position: "absolute", bottom: 22, right: 26, fontFamily: AR, fontWeight: 600, fontSize: 32, color: INK }}>{["غريبة", "فقاص", "كعب الغزال", "شباكية"][i]}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

// ---------- the thumb (carrier) ----------
const Thumb: React.FC<{ x: number; y: number; s: number; ring?: number; ringN?: number; o?: number; dark?: boolean }> = ({ x, y, s, ring = -1, ringN, o = 1, dark }) => {
  const R = 74, c = 2 * Math.PI * R;
  return (
    <div style={{ position: "absolute", left: x - 100, top: y - 100, width: 200, height: 200, opacity: o, transform: `scale(${s})` }}>
      {ring >= 0 && <svg width={200} height={200} style={{ position: "absolute", inset: 0 }}>
        <circle cx={100} cy={100} r={R} fill="none" stroke="rgba(255,255,255,.18)" strokeWidth={10} />
        <circle cx={100} cy={100} r={R} fill="none" stroke={C.pink} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${c * ring} ${c}`} transform="rotate(-90 100 100)" />
      </svg>}
      <div style={{ position: "absolute", left: 54, top: 54, width: 92, height: 92, borderRadius: 46, background: dark ? "rgba(26,18,34,.85)" : "rgba(255,255,255,.88)", border: dark ? `4px solid ${C.pink}` : "4px solid rgba(26,18,34,.18)", boxShadow: "0 14px 34px rgba(0,0,0,.28)",
        display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SG, fontWeight: 700, fontSize: 44, color: INK }}>{ringN ?? ""}</div>
    </div>
  );
};

export const WebLeaveFilm: React.FC = () => {
  useFonts();
  const f = useCurrentFrame(); const t = f / 30;
  const [c1, c2, c3, c4, c5] = CUT;
  const act2 = mv(f, c4, 6, "softInOut"); // ground + colour flip on the cut into the answer

  // camera: focus point (page coords) placed at screen (540, sy), scale s. Page edges stay off-frame (s >= 1.3) until the CTA.
  const s = track(f, [[0, 1.3], [c1 - 14, 1.5, "cruise"], [c1 + 16, 1.45, "cruise"], [c1 + 17, 1.62, "cruise"], [c1 + 30, 1.8, "softLand"], [c2 - 2, 1.86, "cruise"], [c2 + 8, 1.5, "whip"],
    [c3 - 30, 1.25, "glide"], [c3 - 2, 1.27, "cruise"], [c3 + 10, 1.4, "whip"], [c3 + 50, 1.65, "glide"], [F(14.5), 1.66, "cruise"], [F(15.6), 1.3, "softLand"], [c4 - 2, 1.31, "cruise"], [c4 + 1, 1.16, "cruise"], [c4 + 13, 1.28, "softLand"],
    [c5 - 4, 1.32, "cruise"], [c5 + 16, 0.95, "accelExit"], [END, 0.92, "cruise"]] as Key[], true);
  const fy = track(f, [[0, 470], [c1 + 16, 470], [c1 + 17, 236, "cruise"], [c1 + 30, 230, "softLand"], [c2 - 2, 232], [c2 + 8, 900, "whip"], [c2 + 60, 930, "cruise"], [c3 - 30, 1050, "glide"], [c3 - 6, 1055, "cruise"],
    [c3 + 4, 380, "whip"], [c3 + 18, 300, "softLand"], [c4, 300, "cruise"], [c4 + 1, 760, "cruise"], [c4 + 13, 820, "softLand"], [c5 - 4, 830, "cruise"], [c5 + 16, 640, "accelExit"], [END, 590, "cruise"]] as Key[]);
  const fx = track(f, [[0, 500], [c2 + 60, 500], [c3 - 30, 500, "glide"], [c3 - 6, 500], [c3 + 10, 560, "whip"], [c3 + 50, 640, "glide"], [F(14.5), 640], [F(15.6), 500, "softLand"], [c4, 500], [c4 + 1, 540, "cruise"], [c4 + 13, 525, "softLand"], [c5 - 4, 525], [c5 + 16, 500, "accelExit"]] as Key[]);
  const sy = track(f, [[0, 1210], [c1 + 16, 1210], [c1 + 17, 900, "cruise"], [c2 - 2, 900], [c2 + 8, 960, "whip"], [c3 - 6, 960], [c3 + 10, 880, "whip"], [c4, 880], [c4 + 1, 960, "cruise"], [c5 - 4, 960], [c5 + 16, 1250, "accelExit"]] as Key[]);
  // page slides: swiped away at the end of the hook, the next visitor's page whips in
  const swipeOut = mv(f, c1 - 13, 13, "accelExit");
  const swipeIn = mv(f, c1, 8, "whip");
  const offX = f < c1 ? -1500 * swipeOut : 1500 * (1 - swipeIn);
  const dr = drift(f, 1, 6);
  // six punches (R6.3): one-frame snap to ~1.1x, 12 f decelerating tail; each has its sound
  const heavyLand = F(wt("تقيل")) + 6;
  const PUNCH = [30, 60, heavyLand, c3 - 24, F(wt("الواتساب")) + 8, F(26.6)];
  const punch = PUNCH.reduce((m, k) => (f >= k && f < k + 12 ? m * (1 + 0.1 * (1 - E.softLand((f - k) / 12))) : m), 1);
  const shake = f >= heavyLand && f < heavyLand + 12 ? Math.sin((f - heavyLand) * 2.4) * 18 * (1 - (f - heavyLand) / 12) : 0;
  const sweep = mv(f, c4, 14, "glide"); // light sweep carries the colour across the page on the flip

  // page state
  const loaded = mv(f, c2 - 1, 3, "cruise");
  const barP = track(f, [[0, 0.08], [c1, 0.22, "cruise"], [c1 + 60, 0.34, "softLand"], [c2 - 2, 0.37, "cruise"], [c2, 1, "whip"]] as Key[]);
  const barSquash = f < heavyLand ? 1 : (1 - 0.55 * (1 - E.popOver(Math.min(1, (f - heavyLand) / 12)))) * (1 - 0.35 * mv(f, heavyLand + 12, c2 - heavyLand - 22, "cruise"));
  const sink = mv(f, heavyLand + 12, c2 - heavyLand - 22, "cruise") * 40;
  const oldOut = mv(f, F(wt("شنو")), 12, "accelExit");
  const newIn = [F(wt("شنو")) + 15, F(wt("كدير")), F(wt("لمن"))].map((k) => mv(f, k - 3, 11, "cruise"));
  const slot = f < c2 ? 0 : f < c4 ? 1 : 1 - mv(f, F(wt("الواتساب")) - 2, 4, "cruise");
  const wa = f < F(wt("الواتساب")) - 2 ? { s: 1, o: 0 } : arrive(f, F(wt("الواتساب")) - 2, 11, 3, "snapSettle");
  const tapWA = F(22.65);
  const waPress = press(f, tapWA);

  // thumb path (screen coords)
  const page2screen = (px: number, py: number) => ({ x: 540 + (px - fx) * s + offX, y: sy + (py - fy) * s });
  const slotS = page2screen(245, 1055);
  const sendX = 540, sendY = 590;
  const tx = track(f, [[0, 540], [c1 - 14, 550, "cruise"], [c1 - 1, -100, "accelExit"], [c1, 1000], [c1 + 10, 780, "whip"], [c2 - 2, 740, "cruise"],
    [c2 + 10, 760, "glide"], [c2 + 50, 600, "softInOut"], [c3 - 34, slotS.x, "glide"], [c3 - 8, slotS.x, "cruise"], [c3 + 2, 640, "accelExit"], [c3 + 16, 820, "softLand"], [c4, 840, "cruise"],
    [tapWA - 14, 760], [tapWA - 4, slotS.x, "softLand"], [c5 + 6, slotS.x, "cruise"], [F(26.6) - 10, sendX, "glide"], [F(26.6) - 4, sendX, "softLand"], [END, sendX, "cruise"]] as Key[]);
  const ty = track(f, [[0, 1100], [c1 - 14, 1090, "cruise"], [c1 - 1, 1060, "accelExit"], [c1, 1240], [c1 + 10, 1210, "whip"], [c2 - 2, 1200, "cruise"],
    [c2 + 10, 1150, "glide"], [c2 + 50, 1240, "softInOut"], [c3 - 34, slotS.y, "glide"], [c3 - 8, slotS.y, "cruise"], [c3 + 2, 700, "accelExit"], [c3 + 16, 1230, "softLand"], [c4, 1240, "cruise"],
    [tapWA - 14, 1180], [tapWA - 4, slotS.y, "softLand"], [c5 + 6, slotS.y, "cruise"], [F(26.6) - 10, sendY, "glide"], [F(26.6) - 4, sendY, "softLand"], [END, sendY, "cruise"]] as Key[]);
  const taps = [c1 + 63, c1 + 83, c3 - 24, tapWA, F(26.6)];
  const ts = taps.reduce((a, k) => a * press(f, k), 1);
  const ring = f < c1 - 13 ? Math.max(0, 1 - f / (c1 - 16)) : -1;
  const ringN = f < c1 - 13 ? Math.max(1, 3 - Math.floor(f / 30)) : undefined;
  const nope = f >= c3 - 24 && f < c3 - 4 ? Math.sin((f - (c3 - 24)) * 1.6) * 10 * (1 - (f - (c3 - 24)) / 20) : 0;

  // ground
  const ground = act2 > 0 ? lerpColor("#18131D", "#F6EADF", act2) : "#18131D";
  const lightA = 0.5 + 0.1 * Math.sin(t * 0.7);

  // overlays
  const hookOut = mv(f, c1 - 12, 12, "accelExit");
  const hook2 = 1 + 0.08 * (1 - E.snapSettle(Math.min(1, f / 10)));
  const heavy = arrive(f, F(wt("تقيل")) - 4, 10, 1, "crashIn");
  const heavyY = f < F(wt("تقيل")) - 4 ? -400 : -400 + 400 * E.crashIn(Math.min(1, (f - (F(wt("تقيل")) - 4)) / 10));
  const fin = arrive(f, F(wt("يسول")) - 2, 10, 1.6);
  const q1 = arrive(f, F(wt("كتبيع")) - 3, 11, 1.5);
  const q2 = arrive(f, F(wt("لمن")) - 3, 11, 1.5);
  const qOut = mv(f, c4 - 10, 10, "accelExit");
  const good = [wt("خفيف"), wt("واضح"), wt("الواتساب")].map((k) => arrive(f, F(k) - 2, 11, 1.5));
  const goodOut = mv(f, c5 - 8, 8, "accelExit");
  const sheet = mv(f, tapWA + 1, 12, "softLand") * (1 - mv(f, c5, 12, "accelExit"));
  const ctaA = arrive(f, c5 + 3, 12, 1.35);
  const ctaB = arrive(f, c5 + 12, 12, 1.25);
  const pill = arrive(f, F(26.0), 11, 1.4);
  const pillPress = press(f, F(26.6));
  const flyP = mv(f, F(26.6) + 3, 12, "accelExit");

  return (
    <AbsoluteFill style={{ background: ground, overflow: "hidden" }}>
      <Audio src={staticFile("vo/V1F_mix.wav")} />
      {/* light: cold slit in the problem act, warm sun in the answer act */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - act2, background: `radial-gradient(55% 35% at ${46 + Math.sin(t * 0.4) * 6}% 38%, rgba(120,140,200,${0.16 * lightA}), transparent 70%), radial-gradient(40% 30% at 80% 90%, rgba(255,61,46,.10), transparent 70%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: act2, background: `radial-gradient(70% 45% at ${55 + Math.sin(t * 0.3) * 8}% 25%, rgba(255,214,150,.55), transparent 70%), radial-gradient(50% 35% at 15% 85%, rgba(255,45,122,.14), transparent 70%)` }} />

      {/* camera group */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1000, height: 1900, transformOrigin: "0 0",
        transform: `translate(540px, ${sy}px) scale(${punch}) translate(-540px, ${-sy}px) translate(${540 - fx * s + offX + dr.x}px, ${sy - fy * s + dr.y + shake}px) scale(${s})` }}>
        <Page f={f} loaded={loaded} color={act2} oldOut={oldOut} newIn={newIn} slot={slot} wa={wa} waPress={waPress} barP={barP} barSquash={barSquash} />
        {sweep > 0 && sweep < 1 && <div style={{ position: "absolute", top: 0, height: 1900, left: -700 + sweep * 2400, width: 600, background: "linear-gradient(100deg,transparent,rgba(255,236,200,.75),transparent)", mixBlendMode: "screen" }} />}
      </div>

      {/* chat sheet (the proof: the visitor finally writes) */}
      {sheet > 0 && <div dir="rtl" style={{ position: "absolute", left: 40, right: 40, top: 900 + (1 - sheet) * 1100, height: 600, borderRadius: "44px 44px 0 0", background: "#fff", boxShadow: "0 -30px 80px rgba(90,50,40,.25)", padding: "34px 44px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, paddingBottom: 22, borderBottom: "2px solid #EFE6DA" }}>
          <div style={{ width: 70, height: 70, borderRadius: 35, background: C.green, display: "flex", alignItems: "center", justifyContent: "center" }}><LineIcon name="chat" size={40} color="#fff" sw={2.4} /></div>
          <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 42, color: INK }}>حلويات نور</span>
        </div>
        <div style={{ marginTop: 30, maxWidth: 760, padding: "22px 30px", borderRadius: "28px 28px 28px 8px", background: "#DCF8C6", fontFamily: AR, fontWeight: 500, fontSize: 52, lineHeight: 1.4, color: INK,
          transform: `scale(${0.85 + 0.15 * mv(f, tapWA + 3, 9, "snapSettle")})`, transformOrigin: "100% 100%", opacity: Math.min(1, Math.max(0, (f - tapWA - 3) / 3)) }}>سلام، بغيت علبة ديال 1 كيلو للعرس</div>
      </div>}

      {/* hook headline: on screen at frame 0 */}
      {f < c1 && <div dir="rtl" style={{ position: "absolute", top: 240, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, color: "#fff", transform: `translateY(${-hookOut * 260}px)`, opacity: 1 - hookOut }}>
        <div style={{ fontSize: 72, lineHeight: 1.25, whiteSpace: "nowrap" }}>الكليان كيدخلو للسيت ديالك…</div>
        <div style={{ fontSize: 100, lineHeight: 1.2, transform: `scale(${hook2})` }}><Grad g={HOT}>و كيخرجو ف3 ثواني؟</Grad></div>
      </div>}

      {/* "تقيل" falls on the bar (the word acts out its meaning) */}
      {f >= c1 && f < c2 && <div dir="rtl" style={{ position: "absolute", top: 450 + heavyY, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 220, lineHeight: 1, color: "#fff",
        opacity: heavy.o * (1 - mv(f, c2 - 10, 10, "accelExit")), transform: `translateY(${mv(f, c2 - 10, 10, "accelExit") * 400 + sink}px) scaleY(${f >= heavyLand && f < heavyLand + 4 ? 0.9 : 1})`, transformOrigin: "50% 100%", textShadow: "0 30px 80px rgba(0,0,0,.5)" }}>تقيل</div>}

      {/* "فين؟" at the thumb */}
      {f >= F(wt("يسول")) - 2 && f < c3 + 2 && <div dir="rtl" style={{ position: "absolute", left: tx + 40, top: ty - 230, width: 300, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 110, color: "#fff",
        opacity: fin.o, transform: `scale(${fin.s}) translateX(${nope}px)`, textShadow: "0 20px 60px rgba(0,0,0,.6)" }}>فين؟</div>}

      {/* what & for whom */}
      {f >= F(wt("كتبيع")) - 3 && f < c4 && <div dir="rtl" style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26, fontFamily: AR, fontWeight: 700, fontSize: 96, color: "#fff", opacity: 1 - qOut, transform: `translateY(${-qOut * 200}px)` }}>
        <span style={{ display: "inline-block", opacity: q1.o, transform: `scale(${q1.s})` }}>شنو كتبيع؟</span>
        {f >= F(wt("لمن")) - 3 && <span style={{ display: "inline-block", opacity: q2.o, transform: `scale(${q2.s})` }}><Grad g={HOT}>و لمن؟</Grad></span>}
      </div>}

      {/* CTA: smaller than the hook; the thumb presses send */}
      {f >= c5 && <div dir="rtl" style={{ position: "absolute", top: 220, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, color: INK }}>
        <div style={{ fontSize: 84, lineHeight: 1.2, opacity: ctaA.o, transform: `scale(${ctaA.s})` }}>صيفطها لشي واحد</div>
        <div style={{ fontSize: 52, lineHeight: 1.3, whiteSpace: "nowrap", opacity: ctaB.o, transform: `scale(${ctaB.s})` }}><Grad g={HOT}>عندو سيت… و ما كيجيه حتى ميساج</Grad></div>
        <div style={{ position: "absolute", top: sendY - 220 - 60, left: sendX - 60, width: 120, height: 120, borderRadius: 60, background: INK, display: "flex", alignItems: "center", justifyContent: "center",
          opacity: pill.o, transform: `scale(${pill.s * pillPress})`, boxShadow: "0 20px 50px rgba(26,18,34,.3)" }}>
          <span style={{ display: "inline-block", transform: `translate(${flyP * 600}px, ${-flyP * 700}px) rotate(${flyP * 15}deg)` }}><LineIcon name="send" size={58} sw={2.2} color="#fff" /></span>
        </div>
      </div>}

      {/* the thumb (carrier, top layer) */}
      <Thumb x={tx + mv(f, F(27.3), 14, "accelExit") * 300} y={ty + mv(f, F(27.3), 14, "accelExit") * 700} s={ts} ring={ring} ringN={ringN} dark={act2 > 0.5} />

      <Captions lines={D.lines} y={1370} band hide={(tt) => tt < D.cuts[0] || (tt >= wt("تقيل") - 0.2 && tt < D.cuts[1]) || (tt >= wt("يسول") - 0.1 && tt < D.cuts[3]) || tt >= 22.6} />
      <Grain o={0.05} />
    </AbsoluteFill>
  );
};
