// Dec W3 Sun: offer (social media). "Before 2027 starts… want us to look at your profile for free? Comment AUDIT."
// Direction brief: one message = "comment AUDIT and get 3 things to change before January"; receiver = any business owner on Instagram.
// Tone cell: calm-soft (Premium launch): 0.4 s unit, no overshoot. Aurora signature, light UI.
// Mixed media: 3D "2027" (the wow) → phone comment box typing AUDIT → phone profile with 3 zones circled → editorial checklist → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, AURORA, HOT, Tag, Grad, at, useSpring, ReelShell, LineIcon, FitLine, Kinetic, sec, ReelData, Phone, CommentCta, Illustrative } from "../brand";
import { INK } from "../mixed/paper";
import { Hero3DText } from "../three/kit3d";
import data from "./V5.json";
const D = data as ReelData;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const s = useSpring(0, 16);
  return (
    <AbsoluteFill>
      <FitLine text="قبل ما تبدا…" y={240} max={96} width={700} />
      <div style={{ position: "absolute", left: 0, right: 0, top: -260, height: 1920 }}><Hero3DText text="2027" color={C.pink} y={0.25} size={1.1} enter={Math.max(0.85, s)} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 1060, left: 60, right: 60, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 80, lineHeight: 1.25, color: C.ink }}>
        نشوفو البروفيل ديالك<br /><Grad g={AURORA}>فابور؟</Grad>
      </div>
      <div style={{ position: "absolute", top: 1290, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `translateY(${Math.sin(f / 10) * 5}px)` }}>
        <Tag style={{ fontSize: 48, padding: "16px 40px" }}><LineIcon name="gift" size={46} color={C.pink} sw={2.4} />أوديت فابور</Tag>
      </div>
    </AbsoluteFill>
  );
};

const Type: React.FC = () => {
  const f = useCurrentFrame();
  const word = "AUDIT";
  const n = Math.min(word.length, Math.max(0, Math.floor((f - 6) / 3)));
  const sent = at(f, 26, 10);
  return (
    <AbsoluteFill>
      <Kinetic words={["كتب", "AUDIT", "فالكومونتير"]} start={0} step={3} y={230} size={70} hiIdx={[1]} />
      <Phone x={540} y={400} w={420} p={useSpring(0, 14)} tilt={-4}>
        <div style={{ position: "absolute", inset: 0, background: "#0f0e14" }}>
          <div dir="rtl" style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 600, fontSize: 30, color: "#fff" }}>التعليقات</div>
          {[["@sara.beldi", C.pink], ["@atlas.cafe", C.cya]].map(([h, c], k) => (
            <div key={h} style={{ position: "absolute", top: 170 + k * 110, left: 30, right: 30, display: "flex", gap: 14, alignItems: "center", opacity: 0.85 }}>
              <div style={{ width: 52, height: 52, borderRadius: 26, background: c }} />
              <div><div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 22, color: "rgba(255,255,255,.6)" }}>{h}</div><div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 36, color: "#fff", letterSpacing: 2 }}>AUDIT</div></div>
            </div>
          ))}
          <div style={{ position: "absolute", top: 600 - sent * 210, left: 30, right: 30, opacity: sent, display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{ width: 52, height: 52, borderRadius: 26, background: C.yel }} />
            <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 40, color: "#fff", letterSpacing: 2 }}>AUDIT</div>
          </div>
          <div style={{ position: "absolute", bottom: 40, left: 24, right: 24, height: 86, borderRadius: 43, border: "2px solid rgba(255,255,255,.25)", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 26px" }}>
            <span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 40, color: "#fff", letterSpacing: 2 }}>{sent > 0.5 ? "" : word.slice(0, n)}<span style={{ opacity: f % 16 < 8 ? 1 : 0, color: C.pink }}>|</span></span>
            <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 32, color: n === word.length ? C.cya : "rgba(255,255,255,.3)" }}>Post</span>
          </div>
        </div>
      </Phone>
    </AbsoluteFill>
  );
};

const Zone: React.FC<{ x: number; y: number; w: number; h: number; p: number; label: string; side: "l" | "r" }> = ({ x, y, w, h, p, label, side }) => (
  <>
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 24, border: `5px solid ${C.pink}`, opacity: p, transform: `scale(${1.15 - 0.15 * p})`, boxShadow: `0 0 0 9999px rgba(26,18,34,${0.0})` }} />
    <div style={{ position: "absolute", top: y + h / 2 - 34, ...(side === "l" ? { right: 1080 - x + 20 } : { left: x + w + 20 }), opacity: p, transform: `translateX(${(1 - p) * (side === "l" ? -30 : 30)}px)` }}>
      <Tag style={{ background: C.ink, color: "#fff", border: "none", fontSize: 38 }}>{label}</Tag>
    </div>
  </>
);

const Check: React.FC = () => {
  const f = useCurrentFrame();
  const ph = 1.0;
  return (
    <AbsoluteFill>
      <FitLine text="شنو كنشوفو؟" y={230} max={100} width={700} p={at(f, 0, 12)} />
      {/* phone: x 330..750 */}
      <Phone x={540} y={380} w={420} p={useSpring(0, 14)} tilt={0}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", padding: "80px 22px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 96, height: 96, borderRadius: 48, background: AURORA, padding: 4 }}><div style={{ width: "100%", height: "100%", borderRadius: 46, background: "#F3E6D6" }} /></div>
            <div style={{ flex: 1, display: "flex", justifyContent: "space-around", fontFamily: SG, fontWeight: 700, fontSize: 24, color: INK }}>{["12", "1.2K", "90"].map((v) => <span key={v}>{v}</span>)}</div>
          </div>
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
            {[90, 70, 55].map((w, i) => <div key={i} style={{ width: `${w}%`, height: 14, borderRadius: 7, background: "#E5DCD3" }} />)}
          </div>
          <div style={{ marginTop: 26, display: "flex", gap: 14 }}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 70, height: 70, borderRadius: 35, border: "3px solid #E0D5CB", background: "#F6EFE8" }} />)}
          </div>
          <div style={{ marginTop: 30, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 4 }}>
            {[...Array(9)].map((_, i) => <div key={i} style={{ height: 150, background: ["#F3C9C9", "#F6D9B8", "#D7E3EE", "#E8DCC9", "#F3C9C9", "#D9EED8", "#F6D9B8", "#E8DCC9", "#D7E3EE"][i] }} />)}
          </div>
        </div>
      </Phone>
      <Zone x={350} y={570} w={380} h={90} p={at(f, sec(0.3 * ph), 12)} label="البيو" side="l" />
      <Zone x={350} y={680} w={380} h={100} p={at(f, sec(0.9 * ph), 12)} label="الهايلايتس" side="r" />
      <Zone x={350} y={800} w={380} h={470} p={at(f, sec(1.6 * ph), 12)} label="الريلز" side="l" />
      <Illustrative y={1305} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const Three: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 248, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">FREE AUDIT</span><span dir="ltr">BEFORE JANUARY</span></div>
      <div style={{ position: "absolute", top: 300, left: 90, fontFamily: SG, fontWeight: 700, fontSize: 340, lineHeight: 1, letterSpacing: -12, opacity: at(f, 2, 14) }}><Grad g={HOT}>3</Grad></div>
      <div dir="rtl" style={{ position: "absolute", top: 340, right: 90, textAlign: "right", fontFamily: AR, fontWeight: 700, fontSize: 84, lineHeight: 1.25, color: INK, opacity: at(f, 6, 14) }}>حوايج<br />تبدلهم</div>
      <div style={{ position: "absolute", top: 720, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 34 }}>
        {[0, 1, 2].map((i) => {
          const p = at(f, sec(0.6 + i * 0.5), 12);
          return (
            <div key={i} dir="rtl" style={{ display: "flex", alignItems: "center", gap: 30, opacity: p, transform: `translateX(${(1 - p) * -40}px)` }}>
              <div style={{ width: 84, height: 84, borderRadius: 22, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", background: at(f, sec(1.9 + i * 0.3), 8) > 0.5 ? C.pink : "transparent" }}>
                {at(f, sec(1.9 + i * 0.3), 8) > 0.5 && <LineIcon name="check" size={56} color="#fff" sw={3} />}
              </div>
              <div style={{ flex: 1, fontFamily: AR, fontWeight: 700, fontSize: 64, color: INK }}>{["البيو", "الهايلايتس", "الريلز"][i]}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 1140, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: at(f, sec(1.2), 12) }}>
        <Tag style={{ background: "#fff", border: `3px solid ${INK}` }}><LineIcon name="calendar" size={36} color={C.pink} sw={2.4} />قبل يناير</Tag>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div dir="rtl" style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 70, whiteSpace: "nowrap", color: C.ink, opacity: at(f, 0, 12) }}>أوديت فابور للبروفيل ديالك</div>
      <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: SG, fontWeight: 700, fontSize: 210, letterSpacing: -6, lineHeight: 1, opacity: at(f, 4, 14) }}><Grad g={AURORA}>AUDIT</Grad></div>
      <CommentCta p={at(f, sec(0.5), 16)} keyword="AUDIT" y={720} />
    </AbsoluteFill>
  );
};

export const AuditOffer: React.FC = () => (
  <ReelShell data={D} audio="vo/V5_mix.wav" scenes={[Hook, Type, Check, Three, Cta]} capHide={(t, s) => s === 0 || s === 1 || s === 4} />
);
