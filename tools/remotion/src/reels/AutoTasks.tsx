// Dec W2 Mon: value (AI automation). 3 jobs you do by hand every day that a system can do for you: appointment reminder, order confirmation, review request.
// Mixed media: character + floating task chips hook → phone lock screen with reminder notifications → paper order ticket + stamp → glass review card + stars → editorial page with toggles → character CTA.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Tag, Glass, Grad, at, useSpring, ReelShell, LineIcon, SendCta, Illustrative, FitLine, Kinetic, Stamp, sec, ReelData, Phone, SceneHead, Num, Notif, Toggle, StarRow, Bubble } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import data from "./U1.json";
const D = data as ReelData;
const CY = `linear-gradient(100deg, ${C.cya}, ${C.pur} 60%, ${C.pink})`; // signature accent: cyan = tech/AI

const TASKS: [string, string, number, number][] = [["تذكير بالموعد", "clock", 90, 690], ["تأكيد الكوموند", "check", 600, 800], ["طلب تقييم", "star", 110, 960]];
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag><Num n="3" label="خدمات" /></Tag></div>
      <div dir="rtl" style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 96, lineHeight: 1.22, color: C.ink }}>كدير بيدك كل نهار…</div>
      <div dir="rtl" style={{ position: "absolute", top: 445, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 82, lineHeight: 1.22 }}><Grad g={CY}>السيستام يديرهم بلاصتك</Grad></div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.86} mood="tired" pose="phone" shirt={C.cya} seed={4} phoneGlow />
      </svg>
      {TASKS.map(([t, ic, x, y], i) => (
        <div key={i} style={{ position: "absolute", left: x, top: y + Math.sin(f / 9 + i * 2) * 9 }}>
          <Tag style={{ fontSize: 38, background: "#fff", border: `4px solid ${INK}`, boxShadow: "6px 8px 0 rgba(26,18,34,.15)" }}><LineIcon name={ic} size={34} color={[C.cya, C.pur, C.yel][i]} sw={2.6} />{t}</Tag>
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Reminder: React.FC = () => {
  const f = useCurrentFrame();
  const ph = useSpring(4, 15);
  return (
    <AbsoluteFill>
      <SceneHead kicker={<Num n="01" label="الموعد" />} words={["تذكير", "بالموعد"]} hi={[1]} size={104} />
      <Phone x={540} y={500} w={430} p={ph}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 60% at 50% 20%, #3B2A52, #12101A 70%)" }} />
        <div dir="ltr" style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", fontFamily: SG, fontWeight: 500, fontSize: 110, color: "#fff", letterSpacing: -3 }}>18:30</div>
        <div dir="rtl" style={{ position: "absolute", top: 222, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 500, fontSize: 24, color: "rgba(255,255,255,.7)" }}>نهار قبل الموعد</div>
        <div style={{ position: "absolute", top: 300, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <Notif p={useSpring(sec(0.9), 13)} w={380} title="تذكير" body="الموعد ديالك غدا مع 10:00. نتسناوك!" time="18:30" icon="clock" color={C.cya} />
          <Notif p={useSpring(sec(2.6), 13)} w={380} title="الكليان" body="شكرا، غادي نكون فالوقت" time="18:32" icon="chat" color={C.waDeep} />
        </div>
        <div style={{ position: "absolute", bottom: 46, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: at(f, sec(3.4), 12) }}>
          <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 22px", borderRadius: 99, background: "rgba(37,211,102,.18)", fontFamily: AR, fontWeight: 700, fontSize: 24, color: C.green }}><LineIcon name="check" size={26} color={C.green} sw={3} />ما نساش</div>
        </div>
      </Phone>
      <Illustrative y={1385} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const LINES: [string, string][] = [["المنتوج", "× 2"], ["التوصيل", "غدا"], ["الخلاص", "عند التوصيل"]];
const Order: React.FC = () => {
  const step = useStep(3);
  const j = jitter(step, 3, 0.8);
  const f = useCurrentFrame();
  return (
    <PaperDesk>
      <CutoutWords words={["تأكيد", "الكوموند"]} y={250} size={100} start={0} gap={3} />
      <Scrap x={190 + j.dx} y={520 + j.dy} w={700} h={720} color="#FFF8F0" seed={33} rot={-2 + j.rot} tape>
        <div dir="rtl" style={{ position: "absolute", inset: "50px 56px", fontFamily: AR, color: INK }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontWeight: 700, fontSize: 56 }}>كوموند جديدة</span>
            <span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 40, color: C.muted }}>#1042</span>
          </div>
          <div style={{ borderTop: `4px dashed ${INK}`, margin: "26px 0", opacity: 0.4 }} />
          {LINES.map(([a, b], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 44, fontWeight: 600, padding: "14px 0", opacity: step > 6 + i * 6 ? 1 : 0 }}>
              <span>{a}</span><span style={{ fontWeight: 700 }}>{b}</span>
            </div>
          ))}
          <div style={{ borderTop: `4px dashed ${INK}`, margin: "26px 0", opacity: 0.4 }} />
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40, fontWeight: 700, color: C.waDeep, opacity: step > 27 ? 1 : 0 }}>
            <LineIcon name="bolt" size={42} color={C.waDeep} sw={2.6} />الجواب وصل فالبلاصة
          </div>
        </div>
      </Scrap>
      <Stamp p={useSpring(sec(2.6), 10)} x={130} y={1150} rot={-10} size={80} color={C.waDeep}>تأكدات</Stamp>
      <Illustrative y={1330} o={at(f, 20, 12)} />
    </PaperDesk>
  );
};

const Review: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(2, 15);
  return (
    <AbsoluteFill>
      <SceneHead kicker={<Num n="03" label="من بعد البيع" />} words={["طلب", "تقييم"]} hi={[1]} size={104} />
      <div style={{ position: "absolute", top: 520, left: 120, right: 120, opacity: p, transform: `perspective(1800px) rotateX(${(1 - p) * 18}deg) translateY(${(1 - p) * 90}px)` }}>
        <Glass style={{ padding: "40px 40px 46px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <Bubble at0={sec(0.5)} side="out" size={34} maxW={700} time="11:05">شكرا على الثقة! عطينا الرأي ديالك فغوغل، كيعاونا بزاف</Bubble>
          </div>
          <div style={{ height: 2, background: C.line, margin: "34px 0 30px" }} />
          <StarRow p={at(f, sec(1.6), 40)} size={92} />
          <div dir="rtl" style={{ textAlign: "center", marginTop: 26, fontFamily: AR, fontWeight: 700, fontSize: 46, color: C.ink, opacity: at(f, sec(2.9), 12) }}>تقييم جديد وصل</div>
        </Glass>
      </div>
      <Illustrative y={1330} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const SW = ["تذكير بالموعد", "تأكيد الكوموند", "طلب تقييم"];
const Focus: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F3EEE7" }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 250, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">SPOTLIGHT ADZ</span><span dir="ltr">AI AUTOMATION</span></div>
      <Kinetic words={["نتا", "ركز", "على"]} start={2} step={4} y={340} size={120} />
      <Kinetic words={["الخدمة"]} start={12} step={4} y={500} size={190} grad={CY} />
      <div style={{ position: "absolute", top: 820, left: 120, right: 120, display: "flex", flexDirection: "column", gap: 20 }}>
        {SW.map((t, i) => {
          const q = at(f, sec(1.3) + i * 8, 12);
          const v = at(f, sec(1.8) + i * 9, 8);
          return (
            <div key={i} dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 30px", borderRadius: 26, background: "#fff", border: `3px solid ${INK}`, boxShadow: "6px 8px 0 rgba(26,18,34,.12)", opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
              <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 46, color: INK }}>{t}</span>
              <Toggle v={v} size={0.9} />
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفطها", "لشي", "واحد"]} start={2} step={4} y={250} size={100} />
      <FitLine text="كيقضي نهارو فالتيليفون" y={400} max={104} width={900} grad={CY} p={at(f, 10, 12)} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.72} mood="happy" pose="coffee" shirt={C.cya} seed={4} />
      </svg>
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={620} />
    </AbsoluteFill>
  );
};

export const AutoTasks: React.FC = () => (
  <ReelShell data={D} audio="vo/U1_mix.wav" scenes={[Hook, Reminder, Order, Review, Focus, Cta]} capHide={(t, s) => s === 0 || s === 5} index={(s) => (s >= 1 && s <= 3 ? `0${s} / 03` : undefined)} />
);
