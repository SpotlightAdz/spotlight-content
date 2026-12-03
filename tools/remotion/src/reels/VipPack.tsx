// Dec W2 Sun: offer (VIP pack 9,000 DH/month: 24 reels + ads on all platforms + full strategy + everything in Advanced).
// Mixed media: 3D "24" hook → VIP pass card (3D tilt, sheen) → paper strategy board (who / what we say) → glass ads dashboard (campaigns live, illustrative) → editorial price page → WhatsApp CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Tag, Glass, Grad, at, useSpring, ReelShell, LineIcon, WaButton, Illustrative, FitLine, Kinetic, sec, ReelData, PassCard, Toggle, Bars } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import { Hero3DText } from "../three/kit3d";
import data from "./U5.json";
const D = data as ReelData;
const VI = `linear-gradient(100deg, ${C.pur}, ${C.pink} 70%, ${C.red})`; // signature accent: violet = premium

const Hook: React.FC = () => {
  const s = useSpring(0, 12);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag><LineIcon name="crown" size={34} color={C.yel} sw={2.4} /><span style={{ fontFamily: SG, fontWeight: 700, letterSpacing: 2 }}>VIP</span></Tag></div>
      <div style={{ position: "absolute", left: 0, right: 0, top: -420, height: 1920 }}><Hero3DText text="24" color="#7B3CF2" y={0.2} size={1.6} enter={Math.max(0.85, s)} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 720, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 70, color: C.ink }}>ريل فالشهر…</div>
      <div dir="rtl" style={{ position: "absolute", top: 880, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 104, lineHeight: 1.2, color: C.ink }}>
        و الإعلانات<br /><Grad g={VI}>حتى هي علينا</Grad>
      </div>
    </AbsoluteFill>
  );
};

const Pass: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 13);
  return (
    <AbsoluteFill>
      <FitLine text="هادا هو الباك" y={250} max={100} width={800} p={at(f, 2, 12)} />
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <PassCard p={p} title="VIP" sub="الباك" tilt={Math.sin(f / 22) * 8} w={840} />
      </div>
    </AbsoluteFill>
  );
};

const Strategy: React.FC = () => {
  const step = useStep(3);
  const j = jitter(step, 31, 0.8);
  const f = useCurrentFrame();
  return (
    <PaperDesk>
      <CutoutWords words={["ستراتيجية", "كاملة"]} y={240} size={100} start={0} gap={3} />
      <Scrap x={90 + j.dx} y={520 + j.dy} w={430} h={640} color="#E4DAFF" seed={81} rot={-3 + j.rot} tape>
        <div dir="rtl" style={{ position: "absolute", top: 30, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 64, color: INK }}>شكون؟</div>
        <svg width="430" height="640" style={{ position: "absolute", inset: 0 }}>
          <Character x={215} y={610} scale={0.55} mood="happy" pose="phone" shirt={C.pink} seed={21} phoneGlow />
        </svg>
      </Scrap>
      <Scrap x={560 + j.dx} y={600 - j.dy} w={430} h={560} color="#FFE7A8" seed={82} rot={3 - j.rot} tape style={{ opacity: f > sec(2.0) ? 1 : 0 }}>
        <div dir="rtl" style={{ position: "absolute", top: 30, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 56, color: INK }}>شنو نقولو؟</div>
        <div dir="rtl" style={{ position: "absolute", top: 150, left: 40, right: 40, display: "flex", flexDirection: "column", gap: 18 }}>
          {["المشكل ديالو", "الحل ديالك", "طلب واحد"].map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: AR, fontWeight: 700, fontSize: 40, color: INK, opacity: step > sec(2.4) + i * 9 ? 1 : 0 }}>
              <span style={{ width: 48, height: 48, borderRadius: 24, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SG, fontSize: 28 }}>{i + 1}</span>{t}
            </div>
          ))}
        </div>
      </Scrap>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <path d="M470 560 C 560 470, 640 480, 700 580" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeDasharray="420" strokeDashoffset={420 - Math.min(420, Math.max(0, step - sec(1.6)) * 14)} />
      </svg>
    </PaperDesk>
  );
};

const CAMPS: [string, string][] = [["megaphone", "حملة · الريلز"], ["store", "حملة · المبيعات"], ["pin", "حملة · المدينة"]];
const Ads: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 15);
  return (
    <AbsoluteFill>
      <FitLine text="الإعلانات على كاع المنصات" y={240} max={92} width={920} p={at(f, 2, 12)} />
      <div style={{ position: "absolute", top: 420, left: 100, right: 100, opacity: p, transform: `perspective(1800px) rotateX(${(1 - p) * 16}deg) translateY(${(1 - p) * 80}px)` }}>
        <Glass style={{ padding: "30px 34px" }}>
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: C.muted }}>ADS MANAGER</span>
            <span style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: SG, fontWeight: 700, fontSize: 24, color: C.waDeep }}><span style={{ width: 14, height: 14, borderRadius: 7, background: C.green, opacity: Math.floor(f / 10) % 2 ? 0.4 : 1 }} />LIVE</span>
          </div>
          {CAMPS.map(([ic, t], i) => (
            <div key={i} dir="rtl" style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 0", borderTop: i ? `2px solid ${C.line}` : "none", opacity: at(f, 8 + i * 8, 10) }}>
              <div style={{ width: 70, height: 70, borderRadius: 20, background: "rgba(123,60,242,.10)", display: "flex", alignItems: "center", justifyContent: "center" }}><LineIcon name={ic} size={40} color={C.pur} /></div>
              <span style={{ flex: 1, fontFamily: AR, fontWeight: 700, fontSize: 42, color: C.ink }}>{t}</span>
              <Toggle v={at(f, sec(0.9) + i * 7, 8)} size={0.8} />
            </div>
          ))}
          <div style={{ height: 2, background: C.line, margin: "10px 0 16px" }} />
          <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: AR, fontWeight: 700, fontSize: 34, color: C.muted }}><LineIcon name="chart" size={34} color={C.pink} />الريبورتينغ كل شهر</div>
          <Bars values={[0.3, 0.42, 0.5, 0.64, 0.78, 0.92]} p={interpolate(f, [sec(1.6), sec(3.0)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} h={170} hi={5} w={70} />
        </Glass>
      </div>
      <Illustrative y={1345} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const LIST = ["24 ريل فالشهر", "إعلانات على كاع المنصات", "ستراتيجية كاملة", "و كلشي اللي ف Advanced"];
const Price: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F3EEE7" }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 250, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">SPOTLIGHT ADZ</span><span dir="ltr">VIP PACK</span></div>
      <div dir="rtl" style={{ position: "absolute", top: 340, left: 110, right: 110, display: "flex", flexDirection: "column", gap: 20 }}>
        {LIST.map((t, i) => {
          const q = at(f, 4 + i * 6, 12);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: q, transform: `translateX(${(1 - q) * -40}px)` }}>
              <div style={{ width: 58, height: 58, borderRadius: 16, background: VI, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name="check" size={38} color="#fff" sw={3} /></div>
              <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 50, color: INK }}>{t}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", top: 760, left: 90, right: 90, height: 3, background: INK, opacity: at(f, sec(1.2), 12) }} />
      <div dir="ltr" style={{ position: "absolute", top: 800, left: 0, right: 0, textAlign: "center", fontFamily: SG, fontWeight: 700, fontSize: 210, letterSpacing: -8, lineHeight: 1, opacity: at(f, sec(1.3), 14), transform: `scale(${0.9 + 0.1 * at(f, sec(1.3), 14)})` }}><Grad g={VI}>9,000</Grad></div>
      <div dir="rtl" style={{ position: "absolute", top: 1030, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 60, color: INK, opacity: at(f, sec(1.6), 12) }}>درهم فالشهر</div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفط", "لينا"]} start={2} step={4} y={280} size={120} />
      <Kinetic words={["و", "نبداو"]} start={10} step={4} y={440} size={160} grad={VI} />
      <WaButton p={at(f, sec(0.8), 16)} label="صيفط لينا فواتساب" y={800} />
    </AbsoluteFill>
  );
};

export const VipPack: React.FC = () => (
  <ReelShell data={D} audio="vo/U5_mix.wav" scenes={[Hook, Pass, Strategy, Ads, Price, Cta]} capHide={(t, s) => s === 0 || s === 5} />
);
