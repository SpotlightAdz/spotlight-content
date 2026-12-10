// Dec W3 carousels: Tue "6 questions before you plan 2027" (value, social media strategy), Sat "5 signs a reel deserves a boost" (value, performance ads).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, AR, SG, HOT, AURORA, Grad, Grain, LineIcon, useFonts } from "../brand";
import { Dark, PaperStep, Header, Footer, CtaPill, PAPER, INK, SOFT, nbsp, SecondCover, ChecklistSlide } from "./editorial";

// ---------------- 2027 plan: 6 questions ----------------
const P = "SPOTLIGHT NOTES · N°10";
const QS = [
  { k: "QUESTION 01", t: "شنو خدم ف2026؟", s: "الأرقام، ماشي الإحساس", b: "خرج أحسن 3 بوستات و أضعف 3. شنو الفرق بيناتهم: الهوك، الموضوع ولا الوقت ديال النشر؟", ic: "chart" },
  { k: "QUESTION 02", t: "شكون الكليان؟", s: "واحد، ماشي الجميع", b: "وصف الكليان اللي بغيتي: فين ساكن، شنو كيسول قبل ما يشري، و علاش كيختارك نتا.", ic: "target" },
  { k: "QUESTION 03", t: "شنو العرض ديالك؟", s: "فجملة وحدة", b: "شنو كتبيع، لمن، و علاش نتا. إلا ما قدرتيش تقولها فجملة، الكليان ما غاديش يفهمها.", ic: "bulb" },
  { k: "QUESTION 04", t: "فين كيلقاوك؟", s: "جوج ولا تلاتة بلايص", b: "إنستغرام، غوغل ماپس، الواتساب… اختار البلايص اللي فيهم الكليان ديالك، و خدم عليهم مزيان.", ic: "pin" },
  { k: "QUESTION 05", t: "شحال غادي تنشر؟", s: "و شكون غادي يصور؟", b: "اختار إيقاع كتقدر تحافظ عليه طول العام، و حط نهار واحد للتصوير كيجمع اللقطات ديال الشهر.", ic: "calendar" },
  { k: "QUESTION 06", t: "كيفاش غادي تقيس؟", s: "رقم واحد كل شهر", b: "ميساجات، زيارات ولا كوموندات. اختار الرقم اللي كيخلص الكرا، ماشي غير عدد الفولوورز.", ic: "eye" },
];
export const PLAN27_SLIDES = QS.length + 4;

export const Plan2027: React.FC = () => {
  useFonts();
  const i = useCurrentFrame(); const n = PLAN27_SLIDES;
  if (i === 0) return (
    <Dark series={P} i={i} n={n} swipe>
      <div dir="rtl" style={{ position: "absolute", top: 190, left: 90, right: 90, fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 330, lineHeight: 1, fontFamily: SG }}><Grad g={HOT}>6</Grad></div>
        <div style={{ fontSize: 96, lineHeight: 1.18, marginTop: 20 }}>أسئلة قبل ما</div>
        <div style={{ fontSize: 96, lineHeight: 1.18 }}>تخطط للماركتينغ</div>
        <div style={{ fontSize: 120, lineHeight: 1.15 }}>ديال <Grad g={AURORA}><span dir="ltr" style={{ display: "inline-block", fontFamily: SG }}>2027</span></Grad></div>
        <div style={{ width: 180, height: 6, background: AURORA, marginTop: 46, borderRadius: 3 }} />
        <div style={{ fontSize: 44, fontWeight: 500, color: C.muted, marginTop: 28 }}>جاوب عليهم قبل يناير · سيف البوست</div>
      </div>
      <div style={{ position: "absolute", top: 210, left: 90, transform: "rotate(-6deg)" }}>
        <div style={{ width: 230, borderRadius: 26, overflow: "hidden", background: "#fff", boxShadow: "0 24px 50px rgba(90,50,40,.18)" }}>
          <div style={{ height: 60, background: AURORA }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, padding: 16 }}>
            {[...Array(15)].map((_, k) => <div key={k} style={{ height: 26, borderRadius: 6, background: [2, 6, 9, 13].includes(k) ? C.pink : "rgba(26,18,34,.08)" }} />)}
          </div>
        </div>
      </div>
    </Dark>
  );
  if (i === 1) return <SecondCover series={P} i={i} n={n} l1="الخطة كتبدا بالأسئلة" l2="ماشي بالبوستات" size={92}
    body="أغلب الناس كيبداو العام بوعد: غادي ننشر كل نهار. و فالسيمانة التالتة كيوقفو. جاوب على هاد 6 الأسئلة، و الكونتنو غادي يجي بوحدو." />;
  if (i === n - 2) return <ChecklistSlide series={P} i={i} n={n} title="جاوبتي على كلشي؟" rows={QS.map((q) => ({ t: q.t, ic: q.ic }))} save="سيف البوست و رجع ليه فيناير" />;
  if (i === n - 1) return (
    <Dark series={P} i={i} n={n} glow="center">
      <div dir="rtl" style={{ position: "absolute", top: 230, left: 90, right: 90, textAlign: "center", fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 88, lineHeight: 1.2 }}>بغيتي نشوفو معاك</div>
        <div style={{ fontSize: 88, lineHeight: 1.2 }}><Grad g={AURORA}>البروفيل ديالك فابور؟</Grad></div>
        <div style={{ marginTop: 60 }}><CtaPill>كتب <span style={{ fontFamily: SG }}>AUDIT</span> فالكومونتير</CtaPill></div>
        <div dir="ltr" style={{ fontFamily: SG, fontSize: 56, marginTop: 44 }}>+212 701 177 915</div>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 34, color: C.muted, marginTop: 12 }}>spotlightadz.ma</div>
      </div>
    </Dark>
  );
  const s = QS[i - 2];
  return <PaperStep series={P} i={i} n={n} kicker={s.k} title={s.t} sub={s.s} body={s.b} icon={s.ic} ghost={String(i - 1).padStart(2, "0")} note="سيف البوست · صيفطو لشريكك فالبيزنس" />;
};

// ---------------- 5 signs a reel deserves a boost ----------------
const A = "SPOTLIGHT NOTES · N°11";
const SIGNS = [
  { k: "SIGN 01", t: "كيكملوها", s: "الناس كيشوفوها للآخر", b: "شوف متوسط مدة المشاهدة فالإحصائيات. إلا قريب من الطول ديال الريل، الهوك و المونتاج خدامين.", ic: "eye" },
  { k: "SIGN 02", t: "كيصيفطوها", s: "الشير أقوى من اللايك", b: "ملي كيصيفطوها لصحابهم، معناها الموضوع كيهمهم. و هادي أحسن طريق باش توصل لناس جداد.", ic: "send" },
  { k: "SIGN 03", t: "كيسيفوها", s: "باش يرجعو ليها", b: "السيف معناه الناس لقاو فيها فايدة. ريلز النصائح و الأثمنة غالبا هوما اللي كيتسيفو.", ic: "save" },
  { k: "SIGN 04", t: "كيسولو على الثمن", s: "فالكومونتير", b: "بشحال؟ فين كاينين؟ واش كاين التوصيل؟ هادو ماشي غير كومونتيرات، هادو كليان.", ic: "chat" },
  { k: "SIGN 05", t: "جابت ميساجات", s: "فالواتساب ولا الدايركت", b: "إلا الريل جابت ميساجات بلا سبونسور، الإعلان غادي يوصلها لناس كثر بحالهم. هادي اللي تستاهل الميزانية.", ic: "phone" },
];
export const BOOST_SLIDES = SIGNS.length + 5;

export const BoostSigns: React.FC = () => {
  useFonts();
  const i = useCurrentFrame(); const n = BOOST_SLIDES;
  if (i === 0) return (
    <Dark series={A} i={i} n={n} swipe>
      <div dir="rtl" style={{ position: "absolute", top: 190, left: 90, right: 90, fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 330, lineHeight: 1, fontFamily: SG }}><Grad g={HOT}>5</Grad></div>
        <div style={{ fontSize: 92, lineHeight: 1.18, marginTop: 20 }}>علامات بلي الريل</div>
        <div style={{ fontSize: 92, lineHeight: 1.18 }}>ديالك كيستاهل</div>
        <div style={{ fontSize: 112, lineHeight: 1.18 }}><Grad g={AURORA}>السبونسور</Grad></div>
        <div style={{ width: 180, height: 6, background: AURORA, marginTop: 46, borderRadius: 3 }} />
        <div style={{ fontSize: 44, fontWeight: 500, color: C.muted, marginTop: 28 }}>شيكهم قبل ما تخلص حتى درهم</div>
      </div>
      <div style={{ position: "absolute", top: 200, left: 90, width: 330, padding: "26px 22px", borderRadius: 28, background: C.night, transform: "rotate(-5deg)", boxShadow: "0 24px 50px rgba(90,50,40,.22)" }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {["eye", "send", "save", "chat"].map((ic) => (
            <div key={ic} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <LineIcon name={ic} size={40} color="#fff" sw={2} />
              <div style={{ width: 30, height: 30, borderRadius: 15, background: C.green, display: "flex", alignItems: "center", justifyContent: "center" }}><LineIcon name="check" size={20} color="#fff" sw={3.4} /></div>
            </div>
          ))}
        </div>
      </div>
    </Dark>
  );
  if (i === 1) return <SecondCover series={A} i={i} n={n} l1="ما تسبونسوريش اللي عجبك" l2="سبونسوري اللي عجب الناس" size={64}
    body="الإعلان كيكبر داكشي اللي خدام. إلا الريل ما خدماتش بلا فلوس، الفلوس بوحدها ما غاديش تنقذها. هاد 5 العلامات كيقولو ليك شمن وحدة تختار." />;
  if (i === n - 3) return (
    <AbsoluteFill style={{ background: PAPER }}>
      <Header series={A} i={i} n={n} />
      <div dir="rtl" style={{ position: "absolute", top: 210, left: 90, right: 90, fontFamily: AR, color: INK }}>
        <div style={{ fontFamily: SG, fontWeight: 700, fontSize: 30, letterSpacing: 4 }}><Grad g={HOT}><span dir="ltr" style={{ display: "inline-block" }}>AND IF NONE?</span></Grad></div>
        <div style={{ fontWeight: 700, fontSize: 96, lineHeight: 1.2, marginTop: 16 }}>ما كاينة حتى وحدة؟</div>
        <div style={{ fontWeight: 700, fontSize: 96, lineHeight: 1.2 }}><Grad g={HOT}>بدل الهوك</Grad></div>
        <div style={{ height: 2, background: "rgba(18,16,24,.15)", margin: "44px 0 34px" }} />
        <div style={{ fontWeight: 500, fontSize: 46, lineHeight: 1.6, color: "#3b3742" }}>{nbsp("ماشي الميزانية اللي ناقصة. عاود الثانية اللولة: جملة أقوى، لقطة أقرب، و خلي الريل يخدم بوحدو قبل ما تزيد عليه الفلوس.")}</div>
      </div>
      <div style={{ position: "absolute", bottom: 170, left: 90, display: "flex", gap: 18, alignItems: "center" }}>
        <LineIcon name="repeat" size={90} color={INK} sw={1.4} />
      </div>
      <Footer swipe /><Grain o={0.05} />
    </AbsoluteFill>
  );
  if (i === n - 2) return <ChecklistSlide series={A} i={i} n={n} title="قبل السبونسور" rows={SIGNS.map((q) => ({ t: q.t, ic: q.ic }))} save="سيف البوست و شيكو قبل كل إعلان" />;
  if (i === n - 1) return (
    <Dark series={A} i={i} n={n} glow="center">
      <div dir="rtl" style={{ position: "absolute", top: 230, left: 90, right: 90, textAlign: "center", fontFamily: AR, fontWeight: 700, color: C.ink }}>
        <div style={{ fontSize: 74, lineHeight: 1.25, whiteSpace: "nowrap" }}>بغيتي نختارو معاك الريل</div>
        <div style={{ fontSize: 74, lineHeight: 1.25, whiteSpace: "nowrap" }}><Grad g={AURORA}>{"و\u00A0نطلقو الإعلان؟"}</Grad></div>
        <div style={{ marginTop: 60 }}><CtaPill>صيفط لينا فواتساب</CtaPill></div>
        <div dir="ltr" style={{ fontFamily: SG, fontSize: 56, marginTop: 44 }}>+212 701 177 915</div>
        <div style={{ fontFamily: "Inter Tight", fontWeight: 500, fontSize: 34, color: C.muted, marginTop: 12 }}>spotlightadz.ma</div>
      </div>
    </Dark>
  );
  const s = SIGNS[i - 2];
  return <PaperStep series={A} i={i} n={n} kicker={s.k} title={s.t} sub={s.s} body={s.b} icon={s.ic} ghost={String(i - 1).padStart(2, "0")} note="سيف البوست · صيفطو لشي واحد باغي يسبونسوري" />;
};
