// Dec W3 Thu: behind the scenes (social media strategy). "Before we film a single reel, we ask 4 questions."
// Direction brief: one message = "content starts with 4 answers, not with a camera"; receiver = someone who wants to start content.
// Tone cell: kinetic-soft. Cyan signature accent (thinking/strategy), pink for the answers.
// Mixed media: fanned question cards + paused REC (hook) → audience dot field (data) → two characters, you vs the neighbour → phone chat → reel covers → glass choice panel → CTA.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, Tag, Grad, at, useSpring, ReelShell, LineIcon, SendCta, FitLine, Kinetic, sec, ReelData, Phone, Glass, Num, Bubble, Illustrative, QCard, Toggle } from "../brand";
import { Character } from "../mixed/Character";
import data from "./V3.json";
const D = data as ReelData;
const COOL = `linear-gradient(100deg, ${C.cya}, ${C.pur} 55%, ${C.pink})`;

const Rec: React.FC<{ paused?: boolean }> = ({ paused = true }) => (
  <Tag style={{ background: C.ink, color: "#fff", border: "none", fontSize: 34, padding: "10px 26px" }}>
    <div style={{ width: 22, height: 22, borderRadius: 11, background: C.red, opacity: paused ? 0.35 : 1 }} />
    <span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, letterSpacing: 2 }}>REC</span>
    <span dir="ltr" style={{ fontFamily: SG, fontWeight: 700, color: C.yel }}>II</span>
  </Tag>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 220, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Rec /></div>
      <div dir="rtl" style={{ position: "absolute", top: 320, left: 60, right: 60, textAlign: "center", fontFamily: AR, fontWeight: 700, fontSize: 84, lineHeight: 1.25, color: C.ink }}>
        قبل ما نصورو حتى ريل…<br /><Grad g={COOL}>كنسولو 4 أسئلة</Grad>
      </div>
      {[3, 2, 1, 0].map((i) => (
        <div key={i} style={{ position: "absolute", top: 640 + i * 70, left: 130 + i * 18, transform: `rotate(${(i - 1.5) * 4 + Math.sin(f / 20 + i) * 0.6}deg)` }}>
          <QCard n={`0${i + 1}`} q={i === 0 ? "شكون الكليان؟" : "…"} p={1} rot={0} w={780} accent={[C.cya, C.pur, C.pink, C.yel][i]} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Who: React.FC = () => {
  const f = useCurrentFrame();
  const focus = at(f, sec(1.3), 20);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><Num n="01" label="شكون الكليان؟" /></Tag></div>
      <FitLine text="ماشي كلشي" y={330} max={130} width={800} grad={COOL} p={at(f, sec(1.4), 12)} />
      <div style={{ position: "absolute", top: 560, left: 120, width: 840, height: 640, display: "flex", flexWrap: "wrap", gap: 26, justifyContent: "center", alignContent: "center" }}>
        {[...Array(70)].map((_, i) => {
          const hit = [17, 18, 27, 28, 29, 38].includes(i);
          const o = hit ? 1 : 1 - focus * 0.8;
          return <div key={i} style={{ width: 56, height: 56, borderRadius: 28, background: hit ? (focus > 0.3 ? C.pink : C.ink) : C.ink, opacity: o * (0.35 + 0.65 * at(f, (i % 10) * 1.5, 10)), transform: `scale(${hit ? 1 + focus * 0.35 : 1 - focus * 0.2})`, boxShadow: hit && focus > 0.3 ? `0 0 30px ${C.pink}88` : "none" }} />;
        })}
      </div>
      <div style={{ position: "absolute", top: 725, left: 745, opacity: focus, transform: `scale(${0.6 + 0.4 * focus})` }}><LineIcon name="target" size={150} color={C.cya} sw={1.6} /></div>
    </AbsoluteFill>
  );
};

const WhyYou: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><Num n="02" label="علاش نتا؟" /></Tag></div>
      <Kinetic words={["علاش", "يشري", "منك…"]} start={2} step={4} y={320} size={104} />
      <FitLine text="ماشي من الجار؟" y={470} max={104} width={800} grad={COOL} p={at(f, sec(1.5), 12)} />
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <Character x={330} y={1150} scale={0.66} mood="happy" pose="coffee" shirt={C.pink} seed={3} />
        <Character x={760} y={1150} scale={0.66} mood="neutral" pose="idle" shirt="#9A8F9C" seed={11} hairStyle="cap" flip />
      </svg>
      <div style={{ position: "absolute", top: 700, left: 250 }}><Tag style={{ background: C.ink, color: "#fff", border: "none" }}>نتا</Tag></div>
      <div style={{ position: "absolute", top: 700, left: 670 }}><Tag>الجار</Tag></div>
    </AbsoluteFill>
  );
};

const Repeat: React.FC = () => {
  const f = useCurrentFrame();
  const flip = at(f, sec(2.6), 18);
  const qs = ["بشحال؟", "واش كاين التوصيل؟", "فين كاينين؟"];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><Num n="03" label="الأسئلة اللي كتعاود" /></Tag></div>
      <Phone x={540} y={340} w={440} p={useSpring(0, 14)} tilt={-5}>
        <div style={{ position: "absolute", inset: 0, background: "#0f0e14", padding: "110px 24px 24px", display: "flex", flexDirection: "column", gap: 18, opacity: 1 - flip }}>
          {[0, 1, 2, 3].map((i) => <Bubble key={i} at0={sec(0.3) + i * 9} size={40} maxW={360} time={`1${i}:0${i}`}>{qs[i % 3]}</Bubble>)}
        </div>
        <div style={{ position: "absolute", inset: 0, background: "#0f0e14", padding: "110px 22px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, opacity: flip }}>
          {qs.concat(["كيفاش نكومندي؟"]).map((q, i) => (
            <div key={i} style={{ height: 300, borderRadius: 16, background: [HOT, COOL, `linear-gradient(160deg,${C.yel},${C.ora})`, `linear-gradient(160deg,${C.pur},${C.pink})`][i], display: "flex", alignItems: "flex-end", padding: 16, transform: `scale(${0.85 + 0.15 * at(f, sec(2.6) + i * 4, 12)})` }}>
              <div dir="rtl" style={{ fontFamily: AR, fontWeight: 700, fontSize: 30, lineHeight: 1.25, color: "#fff" }}>{q}</div>
            </div>
          ))}
        </div>
      </Phone>
      <div style={{ position: "absolute", top: 1255, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Tag p={flip} style={{ fontSize: 40 }}><LineIcon name="film" size={36} color={C.pink} sw={2.4} />هادوك هوما الريلز</Tag>
      </div>
      <Illustrative y={1330} o={at(f, 20, 12)} />
    </AbsoluteFill>
  );
};

const Action: React.FC = () => {
  const f = useCurrentFrame();
  const opts: [string, string][] = [["chat", "ميساج"], ["pin", "زيارة"], ["box", "كوموند"]];
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 230, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Tag p={at(f, 0, 12)}><Num n="04" label="شنو يدير من بعد؟" /></Tag></div>
      <FitLine text="خطوة وحدة واضحة" y={330} max={110} width={880} grad={COOL} p={at(f, 4, 12)} />
      <div style={{ position: "absolute", top: 540, left: 130, right: 130 }}>
        <Glass style={{ padding: "26px 46px" }}>
          {opts.map(([ic, l], i) => {
            const on = at(f, sec(0.9 + i * 0.9), 10);
            return (
              <div key={l} dir="rtl" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "34px 0", borderBottom: i < 2 ? `2px solid ${C.line}` : "none", opacity: at(f, 6 + i * 4, 12) }}>
                <div style={{ display: "flex", alignItems: "center", gap: 26, fontFamily: AR, fontWeight: 700, fontSize: 62, color: C.ink }}><LineIcon name={ic} size={64} color={C.ink} sw={2} />{l}</div>
                <Toggle v={on} size={1.3} />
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
      <Kinetic words={["صيفطها", "لشي", "واحد"]} start={2} step={4} y={250} size={100} />
      <FitLine text="باغي يبدا الكونتنو" y={400} max={100} width={880} grad={COOL} p={at(f, 10, 12)} />
      {[0].map((i) => (
        <div key={i} style={{ position: "absolute", top: 900 + i * 40, left: 170 + i * 14, transform: `rotate(${(i - 1) * 5}deg) scale(0.9)`, opacity: at(f, 6, 14) }}>
          <QCard n={`0${4 - i}`} q={["شنو يدير من بعد؟", "شنو كيسولوك؟", "علاش نتا؟"][i]} p={1} rot={0} w={740} accent={[C.yel, C.pink, C.pur][i]} />
        </div>
      ))}
      <SendCta p={at(f, sec(0.7), 16)} to="ليه دابا" y={570} />
    </AbsoluteFill>
  );
};

export const BriefQs: React.FC = () => (
  <ReelShell data={D} audio="vo/V3_mix.wav" scenes={[Hook, Who, WhyYou, Repeat, Action, Cta]} capHide={(t, s) => s === 0 || s === 5} />
);
