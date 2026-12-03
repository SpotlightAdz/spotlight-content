// Dec W2 carousels: Tue "Brand kit: 6 pieces every business needs" (value, branding), Sat "3 businesses, 3 systems" (results, web product / custom systems).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Grad, Grain, LineIcon, useFonts } from "../brand";
import { Dark, PaperStep, Header, Footer, CtaPill, PAPER, INK, SOFT, nbsp } from "./editorial";

const L: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size }) => <span dir="ltr" style={{ display: "inline-block", fontFamily: SG, fontWeight: 700, fontSize: size }}>{children}</span>;

// ---------------- Brand kit: 6 pieces ----------------
const B = "SPOTLIGHT NOTES · N°08";
const KIT = [
  { k: "KIT 01", t: "اللوغو بتلاتة نسخ", s: "كامل · أيقونة · بلون واحد", b: "نسخة كاملة للبانو، نسخة صغيرة للبروفيل و الستوري، و نسخة بلون واحد للطباعة و الختم.", ic: "layers" },
  { k: "KIT 02", t: "الألوان", s: "جوج أساسيين و واحد للتأكيد", b: "كتب الكود ديال كل لون و خدم بيهم ديما. لون واحد قوي كيكفي باش يعرفوك من بعيد.", ic: "palette" },
  { k: "KIT 03", t: "الخطوط", s: "واحد للعناوين و واحد للنص", b: "خط فيه الشخصية للعناوين، و خط ساهل فالقراية للنص. و خاصهم يخدمو بالعربية و اللاتينية بجوج.", ic: "type" },
  { k: "KIT 04", t: "طريقة الهضرة", s: "3 كلمات كيوصفوك", b: "بالدارجة ولا بالفرنسية؟ بالجد ولا بالضحك؟ اختار و بقا عليه فالكابشن، الستوري و الواتساب.", ic: "chat" },
  { k: "KIT 05", t: "التامبليت", s: "بوست · ستوري · كوفر الريل", b: "تامبليت واجد كيربح ليك الوقت، و كيخلي الحساب يبان مرتب حتى ملي كتنشر بالزربة.", ic: "grid" },
  { k: "KIT 06", t: "ستيل التصاور", s: "الضو، الخلفية و الزوايا", b: "نفس الضو و نفس الخلفية فكل تصويرة، باش الفيد ديالك يبان بحال مجلة، ماشي ألبوم ديال العرس.", ic: "camera" },
];
export const BRANDKIT_SLIDES = KIT.length + 4;

export const BrandKit: React.FC = () => {
  useFonts();
  const i = useCurrentFrame(); const n = BRANDKIT_SLIDES;
  if (i === 0) return (
    <Dark series={B} i={i} n={n} swipe>
      <div dir="rtl" style={{ position: "absolute", top: 190, left: 90, right: 90, fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 330, lineHeight: 1, fontFamily: SG }}><Grad g={HOT}>6</Grad></div>
        <div style={{ fontSize: 92, lineHeight: 1.18, marginTop: 20 }}>حوايج خاص يكونو</div>
        <div style={{ fontSize: 92, lineHeight: 1.18 }}>فالبراند ديالك</div>
        <div style={{ fontSize: 104, lineHeight: 1.18 }}><Grad g={AURORA}>من النهار اللول</Grad></div>
        <div style={{ width: 180, height: 6, background: AURORA, marginTop: 46, borderRadius: 3 }} />
        <div style={{ fontSize: 44, fontWeight: 500, color: C.muted, marginTop: 28 }}>البراند كيت · سيفو و رجع ليه</div>
      </div>
      <div style={{ position: "absolute", top: 190, left: 90, display: "flex", gap: 16, alignItems: "flex-end", transform: "rotate(-5deg)" }}>
        {[C.pink, C.ink, C.yel].map((c) => <div key={c} style={{ width: 74, height: 150, borderRadius: 18, background: c, boxShadow: `0 16px 36px ${c}55`, border: "2px solid rgba(255,255,255,.8)" }} />)}
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 96, color: C.ink, lineHeight: 1, marginLeft: 10 }}>Aa</div>
      </div>
    </Dark>
  );
  if (i === 1) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={B} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 210, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>WHY IT MATTERS</Grad></div>
        <div style={{ fontWeight: 700, fontSize: 104, lineHeight: 1.2, marginTop: 16 }}>اللوغو بوحدو</div>
        <div style={{ fontWeight: 700, fontSize: 104, lineHeight: 1.2 }}><Grad g={HOT}>ماشي براند</Grad></div>
        <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "44px 0 34px" }} />
        <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.6, color: "#3b3742" }}>{nbsp("الناس كيعرفوك من الألوان، الخط و الطريقة باش كتهضر، قبل ما يقراو السمية. البراند كيت كيخلي كل بوست، بانو و كارطة يبانو من نفس البراند.")}</div>
      </div>
      <Footer swipe /><Grain o={0.05} />
    </AbsoluteFill>
  );
  if (i === n - 2) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={B} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 200, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>CHECKLIST</Grad></div>
        <div style={{ fontWeight: 700, fontSize: 80, lineHeight: 1.2, marginTop: 14 }}>شنو عندك منهم؟</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 40 }}>
          {KIT.map((s, k) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 22, paddingBottom: 16, borderBottom: "2px solid rgba(18,16,24,.1)" }}>
              <div style={{ width: 54, height: 54, borderRadius: 14, border: `4px solid ${INK}` }} />
              <span style={{ fontWeight: 700, fontSize: 48 }}>{s.t}</span>
              <span style={{ marginRight: "auto" }}><LineIcon name={s.ic} size={40} color={SOFT} /></span>
            </div>
          ))}
        </div>
      </div>
      <div dir="rtl" style={{ position: "absolute", bottom: 150, left: 90, right: 90, display: "flex", alignItems: "center", gap: 12, fontFamily: AR, fontWeight: 700, fontSize: 36, color: C.pink }}><LineIcon name="save" size={36} color={C.pink} />سيف البوست و شيك البراند ديالك</div>
      <Footer /><Grain o={0.05} />
    </AbsoluteFill>
  );
  if (i === n - 1) return (
    <Dark series={B} i={i} n={n} glow="center">
      <div dir="rtl" style={{ position: "absolute", top: 230, left: 90, right: 90, textAlign: "center", fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 92, lineHeight: 1.2 }}>بغيتي نعرفو شنو</div>
        <div style={{ fontSize: 92, lineHeight: 1.2 }}><Grad g={AURORA}>ناقص فالبراند ديالك؟</Grad></div>
        <div style={{ marginTop: 60 }}><CtaPill>كتب <span style={{ fontFamily: SG }}>AUDIT</span> فالكومونتير</CtaPill></div>
        <div dir="ltr" style={{ fontFamily: SG, fontSize: 56, marginTop: 44 }}>+212 701 177 915</div>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 34, color: C.muted, marginTop: 12 }}>spotlightadz.ma</div>
      </div>
    </Dark>
  );
  const s = KIT[i - 2];
  return <PaperStep series={B} i={i} n={n} kicker={s.k} title={s.t} sub={s.s} body={s.b} icon={s.ic} ghost={String(i - 1).padStart(2, "0")} note="سيف البوست · صيفطو لشي واحد باقي كيبدا" />;
};

// ---------------- 3 businesses, 3 systems ----------------
const S = "SPOTLIGHT CASE · N°09";
const CLIENTS = [
  { k: "CLIENT 01", name: "Happy Fitness", handle: "@happy_fitness_martil", big: "101.1K", label: "متابع فإنستغرام", sys: "سيستام كيسير الصالة", sys2: "و بوابة للأعضاء فيها الذكاء الاصطناعي", mods: ["الأعضاء", "الاشتراكات", "بوابة AI"] },
  { k: "CLIENT 02", name: "W Yoga Academy", handle: "", big: "11K+ €", label: "اشتراكات ف5 شهور", sys: "منصة يوغا وحدة فيها كلشي", sys2: "و 0 درهم ديال الإعلانات", mods: ["الدروس", "الاشتراكات", "الخلاص"] },
  { k: "CLIENT 03", name: "Caftan Zouhair", handle: "", big: "1", label: "سيستام واحد بلاصة الكناش", sys: "الإنتاج، الكاسة، المتجر", sys2: "و داشبورد الطلبات", mods: ["الإنتاج", "POS", "المتجر"] },
];
export const SYSTEMS_SLIDES = CLIENTS.length + 5;

const ClientSlide: React.FC<{ i: number; n: number; c: typeof CLIENTS[number] }> = ({ i, n, c }) => (
  <AbsoluteFill style={{ background: PAPER }}>
    <Header series={S} i={i} n={n} />
    <div dir="rtl" style={{ position: "absolute", top: 190, left: 90, right: 90, fontFamily: AR, color: INK }}>
      <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>{c.k}</Grad></div>
      <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 92, letterSpacing: -3, textAlign: "right", marginTop: 10, lineHeight: 1.05 }}>{c.name}</div>
      {c.handle && <div dir="ltr" style={{ fontFamily: SG, fontWeight: 500, fontSize: 32, color: SOFT, textAlign: "right", marginTop: 6 }}>{c.handle}</div>}
      <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "40px 0 50px" }} />
      <div dir="ltr" style={{ fontFamily: SG, fontWeight: 700, fontSize: 270, lineHeight: 1, letterSpacing: -10, textAlign: "right" }}><Grad g={HOT}>{c.big}</Grad></div>
      <div style={{ fontWeight: 700, fontSize: 60, marginTop: 24 }}>{c.label}</div>
      <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.55, color: "#3b3742", marginTop: 40 }}>{nbsp(c.sys)}<br />{nbsp(c.sys2)}</div>
    </div>
    <div dir="rtl" style={{ position: "absolute", bottom: 150, left: 90, right: 90, display: "flex", gap: 14 }}>
      {c.mods.map((m, k) => (
        <div key={k} style={{ padding: "14px 28px", borderRadius: 999, background: k === 0 ? AURORA : "#fff", color: k === 0 ? "#fff" : INK, fontFamily: AR, fontWeight: 700, fontSize: 34, boxShadow: "0 10px 26px rgba(90,50,40,.10)" }}>
          {/^[A-Za-z]/.test(m) || m.includes("AI") ? <span dir="ltr" style={{ display: "inline-block", fontFamily: m === "POS" ? SG : AR }}>{m}</span> : m}
        </div>
      ))}
    </div>
    <Footer swipe /><Grain o={0.05} />
  </AbsoluteFill>
);

const MODS: [string, string][] = [["card", "الكاسة · POS"], ["store", "متجر إلكتروني"], ["chart", "داشبورد"], ["users", "بوابة للكليان"], ["layers", "الإنتاج"], ["repeat", "الاشتراكات"]];
const QS = ["فين كتضيع الوقت كل نهار؟", "شنو باقي كتكتب فالكناش؟", "شنو كيسولوك الكليان بزاف؟"];

export const SystemsCase: React.FC = () => {
  useFonts();
  const i = useCurrentFrame(); const n = SYSTEMS_SLIDES;
  if (i === 0) return (
    <Dark series={S} i={i} n={n} swipe>
      <div dir="rtl" style={{ position: "absolute", top: 190, left: 90, right: 90, fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 40, fontWeight: 600, color: C.muted }}>ماشي غير سوشيال ميديا</div>
        <div style={{ fontSize: 120, lineHeight: 1.15, marginTop: 24 }}><L size={150}>3</L> بيزنسات</div>
        <div style={{ fontSize: 120, lineHeight: 1.15 }}><L size={150}>3</L> <Grad g={AURORA}>سيستامات</Grad></div>
        <div style={{ width: 180, height: 6, background: AURORA, marginTop: 50, borderRadius: 3 }} />
        <div style={{ fontSize: 44, fontWeight: 500, color: C.muted, marginTop: 30 }}>مبنيين على قياس الخدمة ديالهم</div>
      </div>
      <div dir="ltr" style={{ position: "absolute", bottom: 230, left: 90, right: 90, display: "flex", flexDirection: "column", gap: 14, fontFamily: SG, fontWeight: 700, fontSize: 40, color: C.ink }}>
        {["Happy Fitness", "W Yoga Academy", "Caftan Zouhair"].map((t, k) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 18 }}><span style={{ width: 14, height: 14, borderRadius: 7, background: [C.pink, C.pur, C.yel][k] }} />{t}</div>
        ))}
      </div>
    </Dark>
  );
  if (i === 1) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={S} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 210, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>THE IDEA</Grad></div>
        <div style={{ fontWeight: 700, fontSize: 96, lineHeight: 1.2, marginTop: 16 }}>ملي كيكبر البيزنس،</div>
        <div style={{ fontWeight: 700, fontSize: 96, lineHeight: 1.2 }}><Grad g={HOT}>الكناش ما بقاش كيكفي</Grad></div>
        <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "44px 0 34px" }} />
        <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.6, color: "#3b3742" }}>{nbsp("أعضاء، اشتراكات، كوموندات، بيع فالمحل و أونلاين… كل بيزنس عندو الطريقة ديالو. هادو تلاتة ديال الكليان، و تلاتة ديال السيستامات اللي بنينا ليهم.")}</div>
      </div>
      <Footer swipe /><Grain o={0.05} />
    </AbsoluteFill>
  );
  if (i >= 2 && i < 2 + CLIENTS.length) return <ClientSlide i={i} n={n} c={CLIENTS[i - 2]} />;
  if (i === n - 3) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={S} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 200, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>BUILDING BLOCKS</Grad></div>
        <div style={{ fontWeight: 700, fontSize: 84, lineHeight: 1.2, marginTop: 14 }}>شنو يقدر يكون</div>
        <div style={{ fontWeight: 700, fontSize: 84, lineHeight: 1.2 }}><Grad g={HOT}>فالسيستام ديالك؟</Grad></div>
      </div>
      <div dir="rtl" style={{ position: "absolute", top: 560, left: 90, right: 90, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {MODS.map(([ic, t], k) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 18, padding: "24px 26px", borderRadius: 26, background: "#fff", boxShadow: "0 16px 40px rgba(90,50,40,.10)" }}>
            <div style={{ width: 70, height: 70, borderRadius: 20, background: k % 3 === 0 ? AURORA : "rgba(18,16,24,.06)", display: "flex", alignItems: "center", justifyContent: "center" }}><LineIcon name={ic} size={40} color={k % 3 === 0 ? "#fff" : INK} /></div>
            <span style={{ fontWeight: 700, fontSize: 40 }}>{t}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 90, right: 90, fontFamily: AR, fontWeight: 600, fontSize: 36, color: SOFT, textAlign: "right" }}>كنختارو غير اللي محتاجو البيزنس ديالك</div>
      <Footer swipe /><Grain o={0.05} />
    </AbsoluteFill>
  );
  if (i === n - 2) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={S} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 200, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}>BEFORE YOU BUILD</Grad></div>
        <div style={{ fontWeight: 700, fontSize: 84, lineHeight: 1.2, marginTop: 14 }}>جاوب على <Grad g={HOT}>3 أسئلة</Grad></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, marginTop: 50 }}>
          {QS.map((q, k) => (
            <div key={k} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 84, height: 84, borderRadius: 42, background: INK, color: "#fff", fontFamily: SG, fontWeight: 700, fontSize: 42, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{k + 1}</div>
              <span style={{ fontWeight: 700, fontSize: 52, lineHeight: 1.3 }}>{q}</span>
            </div>
          ))}
        </div>
        <div style={{ fontWeight: 500, fontSize: 42, lineHeight: 1.55, color: "#3b3742", marginTop: 50 }}>{nbsp("الأجوبة ديالك هي الخريطة ديال السيستام.")}</div>
      </div>
      <div dir="rtl" style={{ position: "absolute", bottom: 150, left: 90, right: 90, display: "flex", alignItems: "center", gap: 12, fontFamily: AR, fontWeight: 700, fontSize: 36, color: C.pink }}><LineIcon name="save" size={36} color={C.pink} />سيف البوست قبل ما تبدا</div>
      <Footer /><Grain o={0.05} />
    </AbsoluteFill>
  );
  return (
    <Dark series={S} i={i} n={n} glow="center">
      <div dir="rtl" style={{ position: "absolute", top: 230, left: 90, right: 90, textAlign: "center", fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 96, lineHeight: 1.2 }}>شنو غادي يكون</div>
        <div style={{ fontSize: 96, lineHeight: 1.2 }}><Grad g={AURORA}>السيستام ديالك؟</Grad></div>
        <div style={{ marginTop: 60 }}><CtaPill>كتب <span style={{ fontFamily: SG }}>SPOT</span> فالكومونتير</CtaPill></div>
        <div dir="ltr" style={{ fontFamily: SG, fontSize: 56, marginTop: 44 }}>+212 701 177 915</div>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 34, color: C.muted, marginTop: 12 }}>spotlightadz.ma</div>
      </div>
    </Dark>
  );
};
