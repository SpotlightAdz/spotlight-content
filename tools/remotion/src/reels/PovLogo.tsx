// Dec W2 Fri: relatable POV (branding). "Your nephew made your logo in 10 minutes." Looks fine on his phone, breaks everywhere else. A logo is a system.
// The shop "NOUR" is fictional. Mixed media: character + clip-art logo hook → phone (looks nice) → paper: story / sign / card, each fails with a stamp → editorial brand sheet (versions, colours, type) → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Tag, Glass, Grad, at, useSpring, ReelShell, LineIcon, SendCta, FitLine, Kinetic, sec, ReelData, Phone, Stamp, SwatchRow } from "../brand";
import { Character } from "../mixed/Character";
import { Scrap, PaperDesk, INK, CutoutWords, useStep, jitter } from "../mixed/paper";
import data from "./U4.json";
const D = data as ReelData;

// The "nephew" logo: rainbow word-art, drop shadow, clip-art star. Deliberately busy.
const BadLogo: React.FC<{ s?: number; shift?: number }> = ({ s = 1, shift = 0 }) => (
  <div style={{ position: "relative", width: 480 * s, height: 220 * s, filter: `hue-rotate(${shift}deg)` }}>
    <svg width={480 * s} height={220 * s} viewBox="0 0 480 220" style={{ position: "absolute", inset: 0 }}>
      <defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stopColor="#FF0040" /><stop offset=".3" stopColor="#FFD000" /><stop offset=".6" stopColor="#00C853" /><stop offset="1" stopColor="#2962FF" /></linearGradient></defs>
      <path d="M60 20l14 40 42 2-33 26 12 41-35-24-35 24 12-41L4 62l42-2z" fill="#FFD000" stroke="#FF0040" strokeWidth={5} />
      <text x={130} y={130} fontFamily="Space Grotesk" fontWeight={700} fontSize={104} fill="url(#rb)" stroke="#5B2C83" strokeWidth={4} transform="skewX(-12)">NOUR</text>
      <text x={150} y={190} fontFamily="Inter Tight" fontWeight={500} fontSize={30} fill="#2962FF" letterSpacing={6}>BEST SHOP!!</text>
    </svg>
  </div>
);
// The system version: clean mark + wordmark.
const GoodMark: React.FC<{ s?: number; ink?: string; bg?: string; word?: boolean }> = ({ s = 1, ink = INK, bg = C.pink, word = true }) => (
  <div dir="ltr" style={{ display: "flex", alignItems: "center", gap: 18 * s }}>
    <div style={{ width: 110 * s, height: 110 * s, borderRadius: 32 * s, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SG, fontWeight: 700, fontSize: 70 * s, color: bg === "transparent" ? ink : "#fff", border: bg === "transparent" ? `${5 * s}px solid ${ink}` : "none" }}>N</div>
    {word && <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 76 * s, letterSpacing: -2 * s, color: ink }}>nour</span>}
  </div>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, letterSpacing: 2 }}>POV</span></Tag></div>
      <div dir="rtl" style={{ position: "absolute", top: 320, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 84, lineHeight: 1.25, color: C.ink }}>
        اللوغو ديالك دارو ليك<br /><Grad g={HOT}>ولد خوك فعشر دقايق</Grad>
      </div>
      <div style={{ position: "absolute", top: 620, left: 290, transform: `rotate(${-6 + Math.sin(f / 10) * 2}deg)` }}>
        <div style={{ padding: 20, borderRadius: 24, background: "#fff", border: `4px solid ${INK}`, boxShadow: "8px 10px 0 rgba(26,18,34,.15)" }}><BadLogo s={0.9} /></div>
      </div>
      <div style={{ position: "absolute", top: 900, left: 110, transform: `rotate(8deg)` }}>
        <Tag style={{ background: "#fff", border: `4px solid ${INK}`, fontSize: 40 }}><LineIcon name="clock" size={36} color={C.red} sw={2.6} /><span dir="ltr" style={{ fontFamily: SG, fontWeight: 700 }}>10:00</span></Tag>
      </div>
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={700} y={1340} scale={0.78} mood="happy" pose="phone" shirt={C.yel} hairStyle="cap" seed={14} phoneGlow />
      </svg>
    </AbsoluteFill>
  );
};

const Nice: React.FC = () => {
  const f = useCurrentFrame();
  const p = useSpring(0, 14);
  return (
    <AbsoluteFill>
      <FitLine text="فالتيليفون ديالو… زوين" y={240} max={100} width={900} p={at(f, 2, 12)} />
      <Phone x={540} y={420} w={440} p={p} tilt={-6}>
        <div style={{ position: "absolute", inset: 0, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <BadLogo s={0.95} />
        </div>
        {[[60, 180], [330, 260], [90, 700], [340, 640]].map(([x, y], i) => (
          <div key={i} style={{ position: "absolute", left: x, top: y, opacity: 0.4 + 0.6 * Math.abs(Math.sin(f / 6 + i)), transform: `scale(${0.6 + 0.4 * Math.abs(Math.sin(f / 6 + i))})` }}><LineIcon name="sparkle" size={44} color={C.yel} fill={C.yel} sw={1} /></div>
        ))}
      </Phone>
    </AbsoluteFill>
  );
};

const Fails: React.FC = () => {
  const step = useStep(3);
  const f = useCurrentFrame();
  const T = [sec(0.15), sec(2.35), sec(3.75)];
  const j = (k: number) => jitter(step, 20 + k, 0.8);
  return (
    <PaperDesk>
      <CutoutWords words={["و", "فبلايص", "أخرين؟"]} y={230} size={84} start={0} gap={3} />
      {/* story: logo lost on a busy photo */}
      <Scrap x={90 + j(0).dx} y={430 + j(0).dy} w={420} h={560} color="#2A2233" seed={71} rot={-3 + j(0).rot} tape style={{ opacity: f >= T[0] ? 1 : 0 }}>
        <div style={{ position: "absolute", inset: 18, borderRadius: 14, background: "repeating-linear-gradient(45deg,#FF6B6B 0 30px,#FFD166 30px 60px,#06D6A0 60px 90px,#118AB2 90px 120px)", opacity: 0.9 }} />
        <div style={{ position: "absolute", top: 230, left: 140, opacity: 0.85 }}><BadLogo s={0.32} /></div>
        <div dir="rtl" style={{ position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 44, color: "#fff" }}>ستوري</div>
      </Scrap>
      {/* shop sign: logo too wide, cut off */}
      <Scrap x={540 + j(1).dx} y={470 + j(1).dy} w={460} h={300} color="#FFF8F0" seed={72} rot={4 + j(1).rot} tape style={{ opacity: f >= T[1] ? 1 : 0 }}>
        <div style={{ position: "absolute", left: 24, right: 24, top: 30, height: 170, background: INK, overflow: "hidden", display: "flex", alignItems: "center" }}>
          <div style={{ marginLeft: 60 }}><BadLogo s={1.15} /></div>
        </div>
        <div dir="rtl" style={{ position: "absolute", bottom: 22, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 44, color: INK }}>البانو</div>
      </Scrap>
      {/* business card: colours shift in print */}
      <Scrap x={560 + j(2).dx} y={830 + j(2).dy} w={440} h={300} color="#F3E6D6" seed={73} rot={-5 + j(2).rot} tape style={{ opacity: f >= T[2] ? 1 : 0 }}>
        <div style={{ position: "absolute", left: 40, top: 40, opacity: 0.9 }}><BadLogo s={0.75} shift={140} /></div>
        <div dir="rtl" style={{ position: "absolute", bottom: 22, left: 0, right: 0, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 44, color: INK }}>الكارطة</div>
      </Scrap>
      <Stamp p={useSpring(T[0] + sec(0.9), 10)} x={130} y={770} rot={-12} size={58}>ما كيبانش</Stamp>
      <Stamp p={useSpring(T[1] + sec(0.6), 10)} x={600} y={640} rot={6} size={58}>تقطع</Stamp>
      <Stamp p={useSpring(T[2] + sec(0.6), 10)} x={610} y={1010} rot={-6} size={58}>تبدل اللون</Stamp>
    </PaperDesk>
  );
};

const System: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#F3EEE7" }}>
      <div style={{ position: "absolute", top: 220, left: 90, right: 90, height: 3, background: INK, opacity: at(f, 0, 12) }} />
      <div dir="rtl" style={{ position: "absolute", top: 250, left: 90, right: 90, display: "flex", justifyContent: "space-between", fontFamily: SG, fontWeight: 700, fontSize: 26, color: INK, letterSpacing: 3 }}><span dir="ltr">SPOTLIGHT ADZ</span><span dir="ltr">BRAND SYSTEM</span></div>
      <Kinetic words={["ماشي", "رسمة،"]} start={2} step={4} y={310} size={96} color={C.muted} />
      <Kinetic words={["سيستام"]} start={10} step={4} y={430} size={160} grad={HOT} />
      <div style={{ position: "absolute", top: 690, left: 90, right: 90, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: at(f, sec(1.3), 14) }}>
        {[["#fff", C.pink, true], [INK, C.pink, false], ["#fff", "transparent", false]].map(([bg, mark, word], i) => (
          <div key={i} style={{ height: 190, padding: "0 30px", borderRadius: 28, background: bg as string, border: `3px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "6px 8px 0 rgba(26,18,34,.12)" }}>
            <GoodMark s={i === 0 ? 0.9 : 1} bg={mark as string} ink={i === 1 ? "#fff" : INK} word={word as boolean} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", top: 960, left: 0, right: 0 }}><SwatchRow colors={["#FF2D7A", "#1A1222", "#FFE7A8"]} p={at(f, sec(2.3), 30)} size={150} /></div>
      <div dir="ltr" style={{ position: "absolute", top: 1220, left: 90, right: 90, display: "flex", justifyContent: "center", gap: 50, alignItems: "baseline", opacity: at(f, sec(3.2), 12) }}>
        <span style={{ fontFamily: SG, fontWeight: 700, fontSize: 96, color: INK }}>Aa</span>
        <span style={{ fontFamily: AR, fontWeight: 700, fontSize: 80, color: INK }}>أب</span>
        <span dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 34, color: C.muted }}>خطوط</span>
      </div>
    </AbsoluteFill>
  );
};

const Cta: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kinetic words={["صيفطها", "لشي", "واحد"]} start={2} step={4} y={250} size={100} />
      <FitLine text="اللوغو ديالو دارو شي قريب" y={400} max={96} width={920} grad={HOT} p={at(f, 10, 12)} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={540} y={1330} scale={0.72} mood="happy" pose="coffee" shirt={C.yel} hairStyle="cap" seed={14} />
      </svg>
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={620} />
    </AbsoluteFill>
  );
};

export const PovLogo: React.FC = () => (
  <ReelShell data={D} audio="vo/U4_mix.wav" scenes={[Hook, Nice, Fails, System, Cta]} capHide={(t, s) => s === 0 || s === 4} />
);
