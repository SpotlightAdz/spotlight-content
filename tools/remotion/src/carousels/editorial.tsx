// Shared editorial carousel kit (1080x1350): dark cover/CTA, paper inner slides, header with series + page, footer handle.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { C, AR, SG, HOT, AURORA, Grad, Grain, LineIcon } from "../brand";

// keep a lone "و" glued to the next word so it never ends a line
export const nbsp = (t: string) => t.replace(/(^|\s)و\s/g, "$1و\u00A0");

export const PAPER = "#F3EEE7", INK = "#121018", SOFT = "#6E6A75";

export const Header: React.FC<{ series: string; i: number; n: number; dark?: boolean }> = ({ series, i, n, dark }) => (
  <div style={{ position: "absolute", top: 72, left: 90, right: 90, display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: SG, fontWeight: 500, fontSize: 26, letterSpacing: 3, color: dark ? C.muted : SOFT }}>
    <span>{series}</span><span>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
  </div>
);
export const Footer: React.FC<{ dark?: boolean; swipe?: boolean }> = ({ dark, swipe }) => (
  <div style={{ position: "absolute", bottom: 70, left: 90, right: 90, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <Img src={staticFile("logo.webp")} style={{ width: 44, height: 44 }} />
      <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 28, color: dark ? C.ink : INK }}>@spotlightadzagency</span>
    </div>
    {swipe && <svg width="70" height="30" viewBox="0 0 70 30"><path d="M68 15H4M16 3 4 15l12 12" stroke={dark ? C.ink : INK} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
  </div>
);

// Dark slide with aurora light. glow: "cover" (corners) or "center".
export const Dark: React.FC<{ series: string; i: number; n: number; glow?: "cover" | "center"; swipe?: boolean; children: React.ReactNode }> = ({ series, i, n, glow = "cover", swipe, children }) => (
  <AbsoluteFill style={{ background: C.bg }}>
    <div style={{ position: "absolute", inset: 0, background: glow === "cover"
      ? "radial-gradient(50% 40% at 85% 15%, rgba(255,61,46,.45), transparent 70%), radial-gradient(50% 40% at 10% 95%, rgba(123,60,242,.5), transparent 70%)"
      : "radial-gradient(60% 45% at 50% 40%, rgba(255,45,122,.35), transparent 70%)" }} />
    <Header series={series} i={i} n={n} dark />
    {children}
    <Footer dark swipe={swipe} /><Grain o={0.08} />
  </AbsoluteFill>
);

// Paper editorial slide: ghost number, kicker, headline, gradient sub, rule, body, line icon.
export const PaperStep: React.FC<{ series: string; i: number; n: number; kicker: string; title: string; sub: string; body: string; icon: string; note?: string; ghost?: string }> =
  ({ series, i, n, kicker, title, sub, body, icon, note = "سيف البوست · صيفطو لشي صاحب عندو بيزنس", ghost }) => (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={series} i={i} n={n} />
      <div style={{ position: "absolute", top: 120, left: 60, fontFamily: SG, fontWeight: 700, fontSize: 420, lineHeight: 1, WebkitTextStroke: `3px ${INK}`, color: "transparent", opacity: 0.12 }}>{ghost ?? String(i).padStart(2, "0")}</div>
      <div style={{ position: "absolute", top: 190, right: 90 }}><LineIcon name={icon} size={230} color={INK} sw={0.9} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 520, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>{kicker}</Grad></div>
        <div style={{ fontWeight: 700, fontSize: title.length > 17 ? 78 : title.length > 12 ? 90 : 112, lineHeight: 1.15, marginTop: 14, whiteSpace: "nowrap" }}>{title}</div>
        <div style={{ fontWeight: 600, fontSize: 50, lineHeight: 1.3, marginTop: 10 }}><Grad g={HOT}>{sub}</Grad></div>
        <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "40px 0 32px" }} />
        <div style={{ fontWeight: 500, fontSize: 44, lineHeight: 1.6, color: "#3b3742" }}>{nbsp(body)}</div>
      </div>
      <div dir="rtl" style={{ position: "absolute", bottom: 150, left: 90, right: 90, display: "flex", alignItems: "center", gap: 16, fontFamily: AR, fontWeight: 600, fontSize: 32, color: SOFT }}>
        <span style={{ width: 14, height: 14, borderRadius: 99, background: AURORA }} />{note}
      </div>
      <Footer swipe /><Grain o={0.05} />
    </AbsoluteFill>
  );

export const CtaPill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div dir="rtl" style={{ display: "inline-block", padding: "30px 64px", borderRadius: 999, background: AURORA, fontFamily: AR, fontWeight: 700, fontSize: 54, color: "#fff", boxShadow: "0 30px 80px rgba(255,45,122,.4)" }}>{children}</div>
);

// Second-cover slide (slide 2): kicker, 2-line headline (2nd line gradient), rule, short paragraph. Must make sense alone (Instagram re-serves it).
export const SecondCover: React.FC<{ series: string; i: number; n: number; kicker?: string; l1: string; l2: string; body: string; size?: number }> = ({ series, i, n, kicker = "WHY IT MATTERS", l1, l2, body, size = 96 }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    <Header series={series} i={i} n={n} />
    <div dir="rtl" style={{ position: "absolute", top: 210, left: 90, right: 90, fontFamily: AR, color: INK }}>
      <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>{kicker}</Grad></div>
      <div style={{ fontWeight: 700, fontSize: size, lineHeight: 1.2, marginTop: 16 }}>{l1}</div>
      <div style={{ fontWeight: 700, fontSize: size, lineHeight: 1.2 }}><Grad g={HOT}>{l2}</Grad></div>
      <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "44px 0 34px" }} />
      <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.6, color: "#3b3742" }}>{nbsp(body)}</div>
    </div>
    <Footer swipe /><Grain o={0.05} />
  </AbsoluteFill>
);

// Checklist slide (save cue): title + rows of empty boxes with an icon each + a pink save line.
export const ChecklistSlide: React.FC<{ series: string; i: number; n: number; title: string; rows: { t: string; ic: string }[]; save: string; kicker?: string }> = ({ series, i, n, title, rows, save, kicker = "CHECKLIST" }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    <Header series={series} i={i} n={n} />
    <div dir="rtl" style={{ position: "absolute", top: 200, left: 90, right: 90, fontFamily: AR, color: INK }}>
      <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>{kicker}</Grad></div>
      <div style={{ fontWeight: 700, fontSize: 80, lineHeight: 1.2, marginTop: 14 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 40 }}>
        {rows.map((s, k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 22, paddingBottom: 16, borderBottom: "2px solid rgba(18,16,24,.1)" }}>
            <div style={{ width: 54, height: 54, borderRadius: 14, border: `4px solid ${INK}`, flexShrink: 0 }} />
            <span style={{ fontWeight: 700, fontSize: rows.length > 6 ? 42 : 48 }}>{s.t}</span>
            <span style={{ marginRight: "auto" }}><LineIcon name={s.ic} size={40} color={SOFT} /></span>
          </div>
        ))}
      </div>
    </div>
    <div dir="rtl" style={{ position: "absolute", bottom: 150, left: 90, right: 90, display: "flex", alignItems: "center", gap: 12, fontFamily: AR, fontWeight: 700, fontSize: 36, color: C.pink }}><LineIcon name="save" size={36} color={C.pink} />{save}</div>
    <Footer /><Grain o={0.05} />
  </AbsoluteFill>
);
