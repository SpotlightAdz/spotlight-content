// Dec W3 Fri: relatable POV (social media). "You posted a reel… and you check the views every 5 minutes."
// Direction brief: one message = "the first hour isn't for watching numbers, it's for replying to every comment and message"; receiver = a friend who refreshes views and never replies.
// Tone cell: kinetic-sharp, pink signature accent. Chapters: problem in grey (stuck number, ignored comments), the answer in cream + green checks.
// Mixed media: character with phone (hook) → phone insights frozen at 3 → paper desk, phone face-down, comments piling → editorial "first hour" clock + replies → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, Tag, Grad, at, useSpring, ReelShell, LineIcon, SendCta, FitLine, Kinetic, sec, ReelData, Phone, Stamp, Illustrative, InsightRow, CommentRow } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import data from "./V4.json";
const D = data as ReelData;

const COMMENTS: [string, string][] = [["@salma.tetouan", "بشحال هادي؟"], ["@yassine_m", "واش كاين التوصيل لطنجة؟"], ["@nour.shop", "فين كاينين بالضبط؟"], ["@hamza.k", "عندكم المقاسات الكبار؟"]];

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, letterSpacing: 2 }}>POV</span></Tag></div>
      <div dir="rtl" style={{ position: "absolute", top: 320, left: 60, right: 60, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 84, lineHeight: 1.25, color: C.ink }}>
        نشرتي ريل… و كتشيكي<br /><Grad g={HOT}>الفيوز كل 5 دقايق</Grad>
      </div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1260} scale={0.8} mood="shocked" pose="phone" shirt={C.pink} seed={5} phoneGlow />
      </svg>
      <div style={{ position: "absolute", top: 700, left: 120, transform: `rotate(-8deg) translateY(${Math.sin(f / 7) * 8}px)` }}>
        <Tag style={{ background: C.ink, color: "#fff", border: "none", fontSize: 44 }}><LineIcon name="eye" size={42} color="#fff" sw={2.2} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>3</span></Tag>
      </div>
      <div style={{ position: "absolute", top: 760, left: 740, transform: `rotate(7deg) translateY(${Math.cos(f / 8) * 8}px)` }}>
        <Tag style={{ background: "#fff", fontSize: 40 }}><LineIcon name="repeat" size={38} color={C.pink} sw={2.4} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>refresh</span></Tag>
      </div>
    </AbsoluteFill>
  );
};

const Stuck: React.FC = () => {
  const f = useCurrentFrame();
  const later = f >= sec(1.7);
  const pull = later ? interpolate(f, [sec(1.7), sec(2.1)], [60, 0], { extrapolateRight: "clamp" }) : interpolate(f, [0, 12], [60, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Tag style={{ background: C.ink, color: "#fff", border: "none", fontSize: 44 }}><LineIcon name="clock" size={40} color={C.yel} sw={2.4} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>{later ? "+ 5 min" : "+ 1 min"}</span></Tag>
      </div>
      <Phone x={540} y={350} w={440} p={useSpring(0, 14)} tilt={5}>
        <div style={{ position: "absolute", inset: 0, background: "#0f0e14" }}>
          <div style={{ position: "absolute", top: 70 + pull, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: pull / 60 }}><LineIcon name="repeat" size={44} color="rgba(255,255,255,.6)" sw={2} /></div>
          <div style={{ position: "absolute", top: 150, left: 40, right: 40, height: 360, borderRadius: 20, background: `linear-gradient(160deg,${C.pink},${C.pur})`, opacity: 0.85 }} />
          <div dir="rtl" style={{ position: "absolute", top: 540, left: 40, right: 40, fontFamily: AR, fontWeight: 600, fontSize: 30, color: "rgba(255,255,255,.7)" }}>الإحصائيات ديال الريل</div>
          <div style={{ position: "absolute", top: 610, left: 20, right: 20 }}><InsightRow values={["3", "1", "0", "0"]} hi={0} size={38} /></div>
        </div>
      </Phone>
      <div dir="ltr" style={{ position: "absolute", top: 760, left: 640, display: "flex", alignItems: "center", gap: 14, padding: "18px 34px", borderRadius: 40, background: "#fff", boxShadow: "0 30px 70px rgba(90,50,40,.22)", transform: `rotate(6deg) scale(${useSpring(4, 12)})` }}>
        <LineIcon name="eye" size={90} color={C.pink} sw={2} /><span style={{ fontFamily: SG, fontWeight: 700, fontSize: 170, lineHeight: 1, color: C.ink }}>3</span>
      </div>
      <Stamp p={useSpring(sec(2.0), 10)} x={110} y={1080} rot={-8} size={90}>باقي 3</Stamp>
      <Illustrative y={1330} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const Ignored: React.FC = () => {
  const step = useStep(3);
  const j = jitter(step, 9, 0.8);
  const f = useCurrentFrame();
  return (
    <PaperDesk tint="#E6DFD8">
      <CutoutWords words={["و", "ما", "جاوبتي", "حتى", "واحد"]} y={240} size={80} start={0} gap={3} />
      {/* phone face down */}
      <div style={{ position: "absolute", top: 470, left: 120, width: 230, height: 460, borderRadius: 40, background: "linear-gradient(160deg,#3a3642,#16141b)", transform: `rotate(${-14 + j.rot}deg)`, boxShadow: "14px 18px 0 rgba(26,18,34,.15)" }}>
        <div style={{ position: "absolute", top: 30, left: 30, width: 70, height: 70, borderRadius: 20, background: "#2a2730", border: "3px solid #4a4652" }} />
      </div>
      <Scrap x={420 + j.dx} y={450 + j.dy} w={560} h={680} color="#FFF8F0" seed={61} rot={2 + j.rot} tape>
        <div style={{ position: "absolute", inset: "30px 34px", display: "flex", flexDirection: "column", gap: 30 }}>
          {COMMENTS.map(([h, t], i) => <CommentRow key={h} p={at(f, sec(0.4) + i * 14, 8)} handle={h} text={t} dark={false} size={30} color={[C.yel, C.cya, C.pink, C.pur][i]} />)}
        </div>
      </Scrap>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={230} y={1190} scale={0.55} mood="tired" pose="coffee" shirt={C.pink} seed={5} />
      </svg>
      <Illustrative y={1150} x={640} o={at(f, 20, 12)} />
    </PaperDesk>
  );
};

const FirstHour: React.FC = () => {
  const f = useCurrentFrame();
  const ring = at(f, 4, 60);
  const r = 150; const c = 2 * Math.PI * r;
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 248, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">THE FIRST HOUR</span><span dir="ltr">60:00</span></div>
      <div style={{ position: "absolute", top: 330, left: 90, display: "flex", alignItems: "center", gap: 40 }}>
        <svg width={340} height={340}>
          <circle cx={170} cy={170} r={r} fill="none" stroke="rgba(26,18,34,.1)" strokeWidth={22} />
          <circle cx={170} cy={170} r={r} fill="none" stroke={C.pink} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${c * ring} ${c}`} transform="rotate(-90 170 170)" />
          <text x={170} y={195} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={84} fill={INK}>1h</text>
        </svg>
        <div dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 92, lineHeight: 1.2, color: INK }}>الساعة<br />اللولة</div>
      </div>
      <div dir="rtl" style={{ position: "absolute", top: 710, left: 90, right: 90, textAlign: "right", fontFamily: AR, fontWeight: 700, fontSize: 70, lineHeight: 1.3, opacity: at(f, sec(1.0), 14) }}>
        <span style={{ color: C.muted }}>ماشي للأرقام…</span> <Grad g={HOT}>للجواب</Grad>
      </div>
      <div style={{ position: "absolute", top: 870, left: 110, right: 110, display: "flex", flexDirection: "column", gap: 26 }}>
        {COMMENTS.slice(0, 3).map(([h, t], i) => <CommentRow key={h} p={at(f, sec(1.6) + i * 6, 10)} handle={h} text={t} dark={false} size={30} replied={at(f, sec(2.4) + i * 10, 8)} color={[C.yel, C.cya, C.pink][i]} />)}
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفطها", "لشي", "واحد"]} start={2} step={4} y={250} size={100} />
      <div dir="rtl" style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 64, lineHeight: 1.2, whiteSpace: "nowrap", opacity: at(f, 10, 12) }}><Grad g={HOT}>كيشيكي الفيوز… و ما كيجاوبش</Grad></div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.72} mood="happy" pose="phone" shirt={C.pink} seed={5} phoneGlow />
      </svg>
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={600} />
    </AbsoluteFill>
  );
};

export const PovViews: React.FC = () => (
  <ReelShell data={D} audio="vo/V4_mix.wav" scenes={[Hook, Stuck, Ignored, FirstHour, Cta]} capHide={(t, s) => s === 0 || s === 4} />
);
