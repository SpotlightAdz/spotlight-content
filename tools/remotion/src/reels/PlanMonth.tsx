// Dec W2 Thu: behind the scenes (social media strategy). How we plan a whole month of content in one afternoon.
// Mixed media: glass month calendar hook (REC chip) → bar chart of last month (illustrative) → paper sticky notes with hooks → editorial week with a role per day → character filming + shot list → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Tag, Glass, Grad, at, useSpring, ReelShell, LineIcon, SendCta, Illustrative, FitLine, Kinetic, sec, ReelData, SceneHead, Num, MonthGrid, Bars, Stamp } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, PAPERS, useStep, jitter } from "../mixed/paper";
import data from "./U3.json";
const D = data as ReelData;

const ROLE: Record<string, string> = { "نصيحة": C.pur, "نتيجة": C.ora, "كواليس": C.pink, "ترند": C.cya, "عرض": C.red };
const WEEK = ["نصيحة", "نصيحة", "نتيجة", "كواليس", "ترند", "نتيجة", "عرض"];
const MONTH = [...WEEK, ...WEEK, ...WEEK, ...WEEK];

const Rec: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <div dir="ltr" style={{ position: "absolute", top: 128, right: 72, display: "flex", alignItems: "center", gap: 10, fontFamily: SG, fontWeight: 700, fontSize: 28, color: C.red, letterSpacing: 2 }}>
      <span style={{ width: 18, height: 18, borderRadius: 9, background: C.red, opacity: Math.floor(f / 12) % 2 ? 0.3 : 1 }} />BTS
    </div>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Rec />
      <div dir="rtl" style={{ position: "absolute", top: 230, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 80, lineHeight: 1.25, color: C.ink }}>
        شهر كامل ديال الكونتنو<br /><Grad g={HOT}>فعشية وحدة</Grad>
      </div>
      <div style={{ position: "absolute", top: 560, left: 70, right: 70 }}>
        <Glass style={{ padding: "34px 30px" }}>
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: C.muted }}>CONTENT PLAN</span>
            <LineIcon name="calendar" size={40} color={C.pink} />
          </div>
          <MonthGrid cells={MONTH} colors={ROLE} p={Math.max(0.65, at(f, 0, 60))} w={880} />
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

const Numbers: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(2, 15);
  return (
    <AbsoluteFill>
      <SceneHead kicker={<Num n="01" label="الأرقام" />} words={["شنو", "خدم؟"]} hi={[1]} size={116} />
      <div style={{ position: "absolute", top: 560, left: 110, right: 110, opacity: p, transform: `translateY(${(1 - p) * 70}px)` }}>
        <Glass style={{ padding: "30px 30px 20px", position: "relative" }}>
          <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 24, color: C.muted, letterSpacing: 3, marginBottom: 8 }}>LAST MONTH · VIEWS PER REEL</div>
          <Bars values={[0.32, 0.5, 0.92, 0.4, 0.22, 0.58, 0.45]} labels={["01", "02", "03", "04", "05", "06", "07"]} p={interpolate(f, [8, 55], [0, 1], { extrapolateRight: "clamp" })} h={330} hi={2} w={70} />
        </Glass>
      </div>
      <Stamp p={useSpring(sec(1.6), 10)} x={380} y={640} rot={-8} size={56} color={C.waDeep}>نعاودو</Stamp>
      <Stamp p={useSpring(sec(2.2), 10)} x={600} y={880} rot={8} size={56} color={C.red}>نحيدو</Stamp>
      <Illustrative y={1330} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const HOOKS = ["3 غلطات كيخسروك الكليان", "الميساج رقم 47… بشحال؟", "شحال كيخلص البراند؟"];
const Hooks: React.FC = () => {
  const step = useStep(3);
  return (
    <PaperDesk>
      <CutoutWords words={["الهوك", "قبل", "السكريبت"]} y={250} size={96} start={0} gap={3} />
      {HOOKS.map((h, i) => {
        const j = jitter(step, 10 + i, 0.8);
        const show = step > 4 + i * 9;
        return (
          <Scrap key={i} x={[150, 330, 190][i] + j.dx} y={[560, 790, 1020][i] + j.dy} w={[680, 600, 640][i]} h={190} color={PAPERS[[3, 2, 4][i]]} seed={50 + i} rot={[-4, 3, -2][i] + j.rot} tape style={{ opacity: show ? 1 : 0 }}>
            <div dir="rtl" style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 30px", fontFamily: AR, fontWeight: 700, fontSize: 50, color: INK, textAlign: "center" }}>{h}</div>
          </Scrap>
        );
      })}
    </PaperDesk>
  );
};

const DAYS = ["الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت", "الأحد"];
const Roles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F3EEE7" }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 250, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">SPOTLIGHT ADZ</span><span dir="ltr">WEEK PLAN</span></div>
      <Kinetic words={["كل", "نهار", "عندو"]} start={2} step={4} y={320} size={104} />
      <Kinetic words={["دور"]} start={12} step={4} y={460} size={150} grad={HOT} />
      <div dir="rtl" style={{ position: "absolute", top: 680, left: 130, right: 130, display: "flex", flexDirection: "column", gap: 12 }}>
        {DAYS.map((d, i) => {
          const q = at(f, sec(0.8) + i * 5, 10);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", opacity: q, transform: `translateX(${(1 - q) * -40}px)`, borderBottom: `2px solid rgba(26,18,34,.1)`, paddingBottom: 10 }}>
              <span style={{ fontFamily: AR, fontWeight: 600, fontSize: 42, color: INK }}>{d}</span>
              <span style={{ padding: "6px 26px", borderRadius: 99, background: ROLE[WEEK[i]], fontFamily: AR, fontWeight: 700, fontSize: 36, color: "#fff" }}>{WEEK[i]}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const SHOTS = ["الهوكات", "لقطات قريبة", "الوجوه", "قبل و من بعد"];
const Shoot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Rec />
      <FitLine text="نهار واحد ديال التصوير" y={240} max={100} width={900} p={at(f, 2, 12)} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={300} y={1110} scale={0.7} mood="happy" pose="phone" shirt={C.pink} hairStyle="cap" seed={9} phoneGlow />
      </svg>
      <div style={{ position: "absolute", top: 480, right: 90, width: 470 }}>
        <Glass style={{ padding: "28px 32px" }}>
          <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: C.muted, marginBottom: 12 }}>SHOT LIST</div>
          {SHOTS.map((s, i) => {
            const done = at(f, sec(0.6) + i * 18, 8);
            return (
              <div key={i} dir="rtl" style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 0" }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, border: `3px solid ${done > 0.5 ? C.pink : "rgba(26,18,34,.25)"}`, background: done > 0.5 ? C.pink : "transparent", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {done > 0.5 && <LineIcon name="check" size={32} color="#fff" sw={3} />}
                </div>
                <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 40, color: C.ink, opacity: 0.5 + 0.5 * done }}>{s}</span>
              </div>
            );
          })}
        </Glass>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفطها", "لصاحبك"]} start={2} step={4} y={260} size={110} />
      <FitLine text="اللي كينشر غير ملي يتفكر" y={420} max={92} width={840} grad={HOT} p={at(f, 10, 12)} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.72} mood="happy" pose="wave" shirt={C.pink} hairStyle="cap" seed={9} />
      </svg>
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={620} />
    </AbsoluteFill>
  );
};

export const PlanMonth: React.FC = () => (
  <ReelShell data={D} audio="vo/U3_mix.wav" scenes={[Hook, Numbers, Hooks, Roles, Shoot, Cta]} capHide={(t, s) => s === 0 || s === 5} />
);
