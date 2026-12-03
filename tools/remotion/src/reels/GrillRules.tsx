// Dec W2 Wed: result (content & film). Grillade Khay Ahmed: one grill reel, 35.6K views. Then the 3 rules we follow for every restaurant reel.
// Mixed media: 3D number + embers hook → glass result card → paper skewers + sizzle waveform → two characters (griller + happy eater) → dark editor timeline (best shot moves to second 1) → CTA with embers.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Tag, Glass, Grad, at, useSpring, ReelShell, LineIcon, SendCta, FitLine, Kinetic, sec, ReelData, SceneHead, Num, ResultCard, Waveform, Embers, inOut } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import { Hero3DText } from "../three/kit3d";
import data from "./U2.json";
const D = data as ReelData;

const Hook: React.FC = () => {
  const s = useSpring(0, 12);
  return (
    <AbsoluteFill>
      <Embers n={26} o={0.9} />
      <FitLine text="ريل وحدة ديال الشوا…" y={240} max={96} width={900} />
      <div style={{ position: "absolute", left: 0, right: 0, top: -330, height: 1920 }}><Hero3DText text="35.6K" color="#FF7A1A" y={0.2} size={0.92} enter={Math.max(0.85, s)} /></div>
      <div dir="rtl" style={{ position: "absolute", top: 960, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 110, color: C.ink }}><Grad g={HOT}>مشاهدة</Grad></div>
      <div style={{ position: "absolute", top: 1140, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Tag><LineIcon name="flame" size={36} color={C.ora} sw={2.4} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>Grillade Khay Ahmed</span></Tag>
      </div>
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 240, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><LineIcon name="star" size={34} color={C.yel} sw={2.4} />النتيجة</Tag></div>
      <ResultCard name="Grillade Khay Ahmed" handle="@restokhayahmed" to={35.6} fmt={(v) => `${v.toFixed(1)}K`} label="مشاهدة فريل وحدة" y={360} start={4} />
    </AbsoluteFill>
  );
};

const Skewer: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => {
  const f = useCurrentFrame();
  const cols = ["#8B3A1E", "#E0533A", "#7A9A3A", "#8B3A1E", "#F2B134", "#8B3A1E"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-8 + seed * 5})`}>
      <line x1={-260} y1={0} x2={260} y2={0} stroke="#C9A27A" strokeWidth={10} strokeLinecap="round" />
      {cols.map((c, i) => <rect key={i} x={-210 + i * 72} y={-34 + Math.sin(f / 7 + i + seed) * 1.5} width={62} height={68} rx={16} fill={c} stroke={INK} strokeWidth={6} />)}
    </g>
  );
};
const Hero: React.FC = () => {
  const step = useStep(3);
  const j = jitter(step, 7, 0.8);
  const f = useCurrentFrame();
  return (
    <PaperDesk>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag style={{ background: "#fff", border: `3px solid ${INK}` }}><Num n="01" label="القاعدة" /></Tag></div>
      <CutoutWords words={["الماكلة", "هي", "البطلة"]} y={330} size={96} start={0} gap={3} />
      <Scrap x={150 + j.dx} y={580 + j.dy} w={780} h={560} color="#FFE7A8" seed={44} rot={-1.5 + j.rot} tape>
        <svg width="780" height="560" style={{ position: "absolute", inset: 0 }}>
          {[0, 1, 2].map((k) => (
            <g key={k}>{[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const h = 40 + Math.abs(Math.sin(f / 4 + i * 1.7 + k)) * 50;
              return <path key={i} d={`M${120 + i * 90} 470 q 18 ${-h / 2} 0 ${-h} q -14 ${-h / 3} 6 ${-h * 0.75}`} fill="none" stroke={[C.red, C.ora, C.yel][k]} strokeWidth={8} strokeLinecap="round" opacity={0.75} />;
            })}</g>
          ))}
          <Skewer x={390} y={250} s={1.05} seed={0} />
          <Skewer x={390} y={370} s={1.05} seed={1} />
          <rect x={60} y={460} width={660} height={30} rx={12} fill={INK} />
        </svg>
      </Scrap>
      <div style={{ position: "absolute", top: 1170, left: 170, right: 170, display: "flex", alignItems: "center", gap: 22, opacity: at(f, sec(1.6), 12) }}>
        <div style={{ padding: "10px 22px", borderRadius: 99, background: "#fff", border: `3px solid ${INK}`, display: "flex", alignItems: "center", gap: 10, fontFamily: AR, fontWeight: 700, fontSize: 34, color: INK }}><LineIcon name="mic" size={30} color={C.red} sw={2.6} />الصوت</div>
        <Waveform w={480} h={80} level={0.9} color={C.red} bars={36} seed={3} />
      </div>
    </PaperDesk>
  );
};

const Faces: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <SceneHead kicker={<Num n="02" label="القاعدة" />} words={["الوجوه"]} hi={[0]} size={130} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={330} y={1090} scale={0.68} mood="happy" pose="wave" shirt={C.ora} hairStyle="cap" seed={11} />
        <Character x={760} y={1090} scale={0.68} mood="happy" pose="coffee" shirt={C.pur} seed={12} flip />
      </svg>
      <div style={{ position: "absolute", top: 560, left: 130, opacity: at(f, sec(0.5), 12) }}><Tag style={{ background: "#fff" }}><LineIcon name="flame" size={32} color={C.ora} sw={2.4} />اللي كيشوي</Tag></div>
      <div style={{ position: "absolute", top: 560, right: 110, opacity: at(f, sec(1.9), 12) }}><Tag style={{ background: "#fff" }}><LineIcon name="heart" size={32} color={C.pink} sw={2.4} />اللي كياكل</Tag></div>
    </AbsoluteFill>
  );
};

const First: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 15);
  const mv = interpolate(f, [sec(1.4), sec(2.4)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: inOut });
  const W = 760;
  const clipX = (1 - mv) * (W - 170);
  return (
    <AbsoluteFill>
      <SceneHead kicker={<Num n="03" label="القاعدة" />} words={["أحسن", "لقطة", "فالثانية", "اللولة"]} hi={[3]} size={96} />
      <div style={{ position: "absolute", top: 640, left: 110, right: 110, opacity: p, transform: `translateY(${(1 - p) * 70}px)` }}>
        <div style={{ borderRadius: 36, padding: "30px 34px 40px", background: "linear-gradient(160deg,#1E1C28,#0F0E16)", boxShadow: "0 40px 90px rgba(40,20,30,.35)" }}>
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,.5)", letterSpacing: 3 }}><span>TIMELINE</span><span>00:00 → 00:20</span></div>
          <div dir="ltr" style={{ position: "relative", height: 130, marginTop: 26 }}>
            {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", top: 0, left: 180 + i * 145, width: 135, height: 130, borderRadius: 14, background: "rgba(255,255,255,.10)" }} />)}
            <div style={{ position: "absolute", top: -8, left: clipX, width: 170, height: 146, borderRadius: 16, background: HOT, boxShadow: "0 16px 40px rgba(255,61,46,.45)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LineIcon name="flame" size={60} color="#fff" sw={2.4} />
            </div>
            <div style={{ position: "absolute", top: -24, left: 4, width: 4, height: 178, background: "#fff", borderRadius: 2 }} />
          </div>
          <div dir="ltr" style={{ display: "flex", justifyContent: "space-between", marginTop: 18, fontFamily: SG, fontWeight: 700, fontSize: 30, color: "#fff" }}><span style={{ color: C.yel }}>0:01</span><span style={{ opacity: 0.4 }}>0:20</span></div>
        </div>
      </div>
      <FitLine text="ماشي فالأخير" y={1120} max={84} width={700} color={C.muted} p={at(f, sec(2.2), 12)} />
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Embers n={18} o={0.6} />
      <Kinetic words={["صيفطها", "لمول"]} start={2} step={4} y={300} size={120} />
      <FitLine text="الريسطو اللي كتعرف" y={470} max={116} width={840} grad={HOT} p={at(f, 10, 12)} />
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={800} />
    </AbsoluteFill>
  );
};

export const GrillRules: React.FC = () => (
  <ReelShell data={D} audio="vo/U2_mix.wav" scenes={[Hook, Result, Hero, Faces, First, Cta]} capHide={(t, s) => s === 0 || s === 5} index={(s) => (s >= 2 && s <= 4 ? `0${s - 1} / 03` : undefined)} />
);
