// Dec W3 Wed: client result story. Aboujoud: +400% customers, then a second shop. "From one shop to two."
// Direction brief: one message = "good social media isn't likes, it's people walking into the shop"; receiver = a shop owner.
// Tone cell: calm-soft (Premium): 0.4 s base unit, no overshoot, crossfade feel, amber signature accent (results).
// Mixed media: illustrated town map with 2 pins (hook) → 3D "+400%" (the one wow) → paper storefronts → editorial likes vs people → CTA SPOT.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, Tag, Grad, at, useSpring, ReelShell, LineIcon, Kinetic, sec, ReelData, CommentCta, RouteMap, FitLine } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import { Hero3DText } from "../three/kit3d";
import data from "./V2.json";
const D = data as ReelData;
const GOLD = `linear-gradient(100deg, ${C.yel}, ${C.ora} 60%, ${C.red})`;

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div dir="rtl" style={{ position: "absolute", top: 240, left: 60, right: 60, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 92, lineHeight: 1.22, color: C.ink }}>
        من حانوت واحد…<br /><Grad g={GOLD}>لجوج حوانت</Grad>
      </div>
      <div style={{ position: "absolute", top: 560, left: 90, transform: `perspective(1600px) rotateX(${14 - f * 0.08}deg) scale(${1 + f * 0.0015})`, transformOrigin: "50% 60%" }}>
        <RouteMap w={900} h={720} p={interpolate(f, [8, 52], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} pinB={1} labels={["1", "2"]} />
      </div>
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  const s = useSpring(0, 16);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Tag p={at(f, 0, 12)}><LineIcon name="store" size={36} color={C.ora} sw={2.4} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>Aboujoud</span></Tag>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: -330, height: 1920 }}><Hero3DText text="+400%" color={C.ora} y={0.2} size={0.8} enter={Math.max(0.85, s)} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 1000, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 96, color: C.ink, opacity: at(f, 8, 14) }}>
        ف<Grad g={GOLD}>الكليان</Grad>
      </div>
    </AbsoluteFill>
  );
};

const Shop: React.FC<{ x: number; y: number; label: string; color: string; seed: number; p: number; isNew?: boolean }> = ({ x, y, label, color, seed, p, isNew }) => {
  const step = useStep(3);
  const j = jitter(step, seed, 0.7);
  return (
    <Scrap x={x + j.dx} y={y + j.dy + (1 - p) * 120} w={400} h={470} color="#FFF8F0" seed={seed} rot={(seed % 2 ? 2 : -2) + j.rot} tape style={{ opacity: Math.min(1, p * 1.6) }}>
      {/* awning */}
      <svg width="400" height="120" style={{ position: "absolute", top: 20, left: 0 }}>
        {[...Array(6)].map((_, i) => <path key={i} d={`M${20 + i * 60} 10 h60 v60 q-30 30 -60 0z`} fill={i % 2 ? "#fff" : color} stroke={INK} strokeWidth={4} />)}
      </svg>
      <div style={{ position: "absolute", top: 150, left: 40, right: 40, height: 160, borderRadius: 12, background: "#CFE6EE", border: `4px solid ${INK}` }} />
      <div style={{ position: "absolute", top: 330, left: 150, width: 100, height: 120, borderRadius: "12px 12px 0 0", background: color, border: `4px solid ${INK}` }} />
      <div style={{ position: "absolute", top: 160, left: 0, right: 0, textAlign: "center", fontFamily: SG, fontWeight: 700, fontSize: 92, color: INK }}>{label}</div>
      {isNew && <div dir="rtl" style={{ position: "absolute", top: -30, right: -20, padding: "8px 22px", borderRadius: 999, background: C.pink, color: "#fff", fontFamily: AR, fontWeight: 700, fontSize: 34, transform: "rotate(8deg)" }}>جديدة</div>}
    </Scrap>
  );
};

const Second: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <PaperDesk>
      <CutoutWords words={["و", "حل", "حانوت", "تانية"]} y={250} size={92} start={0} gap={3} />
      <Shop x={90} y={560} label="1" color={C.yel} seed={41} p={1} />
      <Shop x={590} y={520} label="2" color={C.pink} seed={42} p={useSpring(sec(0.5), 16)} isNew />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={interpolate(f, [0, 60], [380, 540], { extrapolateRight: "clamp" })} y={1180} scale={0.6} mood="happy" pose="walk" shirt={C.ora} seed={9} />
      </svg>
    </PaperDesk>
  );
};

const People: React.FC = () => {
  const f = useCurrentFrame();
  const strike = at(f, sec(1.1), 14);
  const people = at(f, sec(2.0), 20);
  return (
    <AbsoluteFill style={{ background: C.paper }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 248, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">ABOUJOUD</span><span dir="ltr">THE LESSON</span></div>
      <div style={{ position: "absolute", top: 340, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 30, opacity: at(f, 2, 12) }}>
        <div style={{ position: "relative" }}>
          <div dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 104, color: C.muted }}>ماشي غير لايكات</div>
          <div style={{ position: "absolute", top: "54%", right: 0, height: 10, borderRadius: 5, background: C.red, width: `${strike * 100}%` }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26, opacity: 1 - strike * 0.6 }}>
        {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ transform: `translateY(${Math.sin(f / 9 + i) * 6}px)` }}><LineIcon name="heart" size={70} color={C.pink} fill={`${C.pink}33`} sw={2} /></div>)}
      </div>
      <Kinetic words={["ناس", "كيدخلو", "للحانوت"]} start={sec(1.9)} step={5} y={760} size={118} grad={GOLD} hiIdx={[0, 1, 2]} />
      <div style={{ position: "absolute", top: 1060, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 34, opacity: people }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} style={{ opacity: at(f, sec(2.2) + i * 4, 10), transform: `translateY(${(1 - at(f, sec(2.2) + i * 4, 10)) * 30}px)` }}>
            <LineIcon name="users" size={84} color={INK} sw={2} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div dir="rtl" style={{ position: "absolute", top: 260, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 76, lineHeight: 1.25, color: C.ink, opacity: at(f, 0, 12) }}>بغيتي نفس الطريق<br />للبيزنس ديالك؟</div>
      <div dir="rtl" style={{ position: "absolute", top: 500, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 40, opacity: at(f, 4, 14) }}>
        <div style={{ padding: 30, borderRadius: 40, background: "#fff", boxShadow: "0 20px 50px rgba(90,50,40,.14)" }}><LineIcon name="store" size={130} color={C.ora} sw={1.8} /></div>
        <svg width="140" height="40" viewBox="0 0 140 40"><path d="M136 20H16M30 6 14 20l16 14" stroke={C.ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${at(f, 10, 20) * 160} 160`} /></svg>
        <div style={{ display: "flex", gap: 16 }}>{[0, 1].map((k) => <div key={k} style={{ padding: 30, borderRadius: 40, background: "#fff", boxShadow: "0 20px 50px rgba(90,50,40,.14)", opacity: at(f, 18 + k * 6, 12) }}><LineIcon name="store" size={130} color={k ? C.pink : C.ora} sw={1.8} /></div>)}</div>
      </div>
      <CommentCta p={at(f, sec(0.6), 16)} keyword="SPOT" y={850} />
    </AbsoluteFill>
  );
};

export const AboujoudTwo: React.FC = () => (
  <ReelShell data={D} audio="vo/V2_mix.wav" scenes={[Hook, Result, Second, People, Cta]} capHide={(t, s) => s === 0 || s === 4} />
);
