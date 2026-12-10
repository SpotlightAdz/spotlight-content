// Dec W3 Mon: value / mistakes explainer (web product). "Visitors land on your site… and leave in 3 seconds?"
// Direction brief: one message = "a site that sells is light, clear, and WhatsApp is always in front of the customer"; receiver = a shop owner with a site and no messages.
// Tone cell: kinetic-sharp. Chapters: problem scenes on warm grey paper with red stamps, the answer in cream + WhatsApp green.
// Mixed media: browser + timer hook → phone stuck loading (UI) → character lost on a page with no button (paper) → editorial "what do you sell, to whom" → clean site (light UI) → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, Tag, Grad, at, useSpring, ReelShell, LineIcon, SendCta, FitLine, Kinetic, sec, ReelData, Phone, Stamp, Browser, Num, Illustrative, Spinner, LoadBar } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import data from "./V1.json";
const D = data as ReelData;

const Timer: React.FC<{ t: number }> = ({ t }) => (
  <Tag style={{ background: C.ink, color: "#fff", border: "none", fontSize: 44, padding: "14px 30px" }}>
    <LineIcon name="clock" size={40} color={C.yel} sw={2.4} />
    <span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>00:0{Math.min(3, Math.floor(t))}</span>
  </Tag>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const leave = interpolate(f, [sec(2.4), sec(3.2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <div dir="rtl" style={{ position: "absolute", top: 240, left: 60, right: 60, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 76, lineHeight: 1.25, color: C.ink, whiteSpace: "nowrap" }}>
        الكليان كيدخلو للسيت ديالك…<br /><Grad g={HOT}>و كيخرجو ف3 ثواني؟</Grad>
      </div>
      <Browser x={110} y={560} w={860} h={640} tilt={-4} url="yourshop.ma">
        <div style={{ position: "absolute", inset: 0, background: "#FAF6F1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 40 }}>
          <Spinner size={150} />
          <LoadBar p={interpolate(f, [0, 60], [0.12, 0.3], { extrapolateRight: "clamp" })} w={520} />
        </div>
        {/* visitor's cursor heading for the back button */}
        <svg width="70" height="70" viewBox="0 0 24 24" style={{ position: "absolute", left: interpolate(leave, [0, 1], [520, 40]), top: interpolate(leave, [0, 1], [380, -60]), filter: "drop-shadow(0 6px 10px rgba(0,0,0,.25))" }}>
          <path d="M4 2l16 9-7 2-3 7z" fill={C.ink} stroke="#fff" strokeWidth={1.5} />
        </svg>
      </Browser>
      <div style={{ position: "absolute", top: 1250, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Timer t={1 + f / 30} /></div>
    </AbsoluteFill>
  );
};

const Slow: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 14);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><Num n="01" label="السيت تقيل" /></Tag></div>
      <Phone x={540} y={360} w={440} p={p} tilt={6}>
        <div style={{ position: "absolute", inset: 0, background: "#fff" }}>
          <div style={{ position: "absolute", top: 90, left: 30, right: 30 }}><LoadBar p={interpolate(f, [0, 40, 120], [0.05, 0.34, 0.38], { extrapolateRight: "clamp" })} w={320} /></div>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: "absolute", top: 160 + i * 170, left: 30, right: 30, height: 140, borderRadius: 20, background: `linear-gradient(90deg,#EEE8E2 ${((f * 3 + i * 20) % 200) - 60}%,#F8F4F0 ${((f * 3 + i * 20) % 200) - 30}%,#EEE8E2 ${((f * 3 + i * 20) % 200)}%)` }} />
          ))}
          <div style={{ position: "absolute", top: 330, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Spinner size={110} /></div>
        </div>
      </Phone>
      <Stamp p={useSpring(sec(1.6), 10)} x={560} y={1040} rot={-9} size={92}>كيتسنى…</Stamp>
    </AbsoluteFill>
  );
};

const NoWa: React.FC = () => {
  const step = useStep(3);
  const j = jitter(step, 5, 0.8);
  const f = useCurrentFrame();
  return (
    <PaperDesk tint="#E9E1D8">
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag style={{ background: "#fff", border: `3px solid ${INK}` }}><Num n="02" label="ما كاينش واتساب" /></Tag></div>
      <CutoutWords words={["بغا", "يسول…", "فين؟"]} y={330} size={92} start={0} gap={4} />
      <Scrap x={110 + j.dx} y={560 + j.dy} w={520} h={560} color="#FFF8F0" seed={31} rot={-2 + j.rot} tape>
        <div style={{ position: "absolute", inset: 26, display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ height: 160, borderRadius: 14, background: "#E4D6C6" }} />
          <div style={{ height: 22, width: "80%", borderRadius: 11, background: "#D9CBBB", alignSelf: "flex-end" }} />
          <div style={{ height: 22, width: "60%", borderRadius: 11, background: "#D9CBBB", alignSelf: "flex-end" }} />
          <div style={{ display: "flex", gap: 14 }}>{[0, 1].map((i) => <div key={i} style={{ flex: 1, height: 150, borderRadius: 14, background: "#EADFD2" }} />)}</div>
          <div style={{ height: 22, width: "70%", borderRadius: 11, background: "#D9CBBB", alignSelf: "flex-end" }} />
        </div>
        {/* the empty spot where the WhatsApp button should be */}
        <div style={{ position: "absolute", right: 26, bottom: 26, width: 96, height: 96, borderRadius: 48, border: `5px dashed ${C.red}`, opacity: 0.5 + 0.5 * Math.abs(Math.sin(f / 8)) }} />
      </Scrap>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={800} y={1100} scale={0.7} mood="shocked" pose="phone" shirt={C.cya} seed={21} phoneGlow />
      </svg>
      <Stamp p={useSpring(sec(2.4), 10)} x={150} y={1150} rot={7} size={70}>مشا</Stamp>
    </PaperDesk>
  );
};

const Unclear: React.FC = () => {
  const f = useCurrentFrame();
  const ex = at(f, sec(3.3), 16);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 248, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">03</span><span dir="ltr">THE FIRST LINE</span></div>
      <Kinetic words={["شنو", "كتبيع؟"]} start={2} step={5} y={320} size={150} />
      <Kinetic words={["و", "لمن؟"]} start={12} step={5} y={530} size={150} grad={HOT} hiIdx={[0, 1]} />
      <div style={{ position: "absolute", top: 860, left: 90, right: 90, opacity: ex, transform: `translateY(${(1 - ex) * 40}px)` }}>
        <div dir="rtl" style={{ fontFamily: AR, fontWeight: 600, fontSize: 34, color: C.muted, marginBottom: 18 }}>الجملة اللولة فالسيت:</div>
        <div dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 64, lineHeight: 1.3, color: INK }}>
          حلويات بلدية <span style={{ boxShadow: `inset 0 -22px 0 ${C.yel}88` }}>للأعراس</span> فتطوان
        </div>
        <div style={{ height: 3, background: INK, marginTop: 34, width: `${at(f, sec(3.8), 24) * 100}%`, marginLeft: "auto" }} />
      </div>
      <Illustrative y={1180} o={ex} />
    </AbsoluteFill>
  );
};

const Good: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 15);
  const pulse = 1 + 0.06 * Math.sin(f / 5);
  const checks = ["خفيف", "واضح", "واتساب"];
  return (
    <AbsoluteFill>
      <FitLine text="السيت اللي كيبيع" y={230} max={100} width={860} p={at(f, 0, 12)} />
      <Browser x={120} y={390} w={840} h={760} p={p} tilt={4} url="yourshop.ma">
        <div dir="rtl" style={{ position: "absolute", inset: 0, background: "#FFFDF9", padding: "46px 50px" }}>
          <div style={{ fontFamily: AR, fontWeight: 700, fontSize: 56, lineHeight: 1.25, color: INK }}>حلويات بلدية للأعراس فتطوان</div>
          <div style={{ fontFamily: AR, fontWeight: 500, fontSize: 32, color: C.muted, marginTop: 14 }}>الطلب قبل 3 أيام · التوصيل فالمدينة</div>
          <div style={{ display: "flex", gap: 22, marginTop: 40 }}>
            {[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 230, borderRadius: 22, background: ["#F6D9B8", "#F3C9C9", "#E8DCC9"][i] }} />)}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30, fontFamily: AR, fontWeight: 600, fontSize: 32, color: INK }}>
            <span>علبة 1 كيلو</span><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>180 DH</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 40, bottom: 40, width: 120, height: 120, borderRadius: 60, background: C.green, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pulse * at(f, sec(1.2), 12)})`, boxShadow: "0 20px 50px rgba(37,211,102,.5)" }}>
          <LineIcon name="chat" size={64} color="#fff" sw={2.4} />
        </div>
      </Browser>
      <div style={{ position: "absolute", top: 1190, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18 }}>
        {checks.map((c, i) => <Tag key={c} p={at(f, sec(0.6 + i * 0.7), 12)} style={{ fontSize: 44 }}><LineIcon name="check" size={40} color={C.waDeep} sw={3} />{c}</Tag>)}
      </div>
      <Illustrative y={1275} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفطها", "لشي", "واحد"]} start={2} step={4} y={250} size={100} />
      <div dir="rtl" style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 58, lineHeight: 1.2, whiteSpace: "nowrap", opacity: at(f, 10, 12) }}><Grad g={HOT}>عندو سيت… و ما كيجيه حتى ميساج</Grad></div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.72} mood="happy" pose="coffee" shirt={C.cya} seed={21} />
      </svg>
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={600} />
    </AbsoluteFill>
  );
};

export const WebLeave: React.FC = () => (
  <ReelShell data={D} audio="vo/V1_mix.wav" scenes={[Hook, Slow, NoWa, Unclear, Good, Cta]} capHide={(t, s) => s === 0 || s === 5} />
);
