import React from "react";
import { Composition } from "remotion";
import { RestaurantMistakes } from "./reels/RestaurantMistakes";
import R from "./reels/R.json";
import { BrandMistakes } from "./reels/BrandMistakes";
import R1 from "./reels/R1.json";
import { HappyFitnessSystem } from "./reels/HappyFitnessSystem";
import R2 from "./reels/R2.json";
import { ShootDay } from "./reels/ShootDay";
import R3 from "./reels/R3.json";
import { PovBchhal } from "./reels/PovBchhal";
import R4 from "./reels/R4.json";
import { FollowersMyth } from "./reels/FollowersMyth";
import R5 from "./reels/R5.json";
import { CaptionFormula, CAPTION_SLIDES, PackQuiz, PACK_SLIDES } from "./carousels/W3Carousels";
import { FxTest } from "./lab/FxTest";
import { Devices3D } from "./lab/Devices3D";
import { IPhoneTest } from "./lab/IPhoneTest";
import { GLBInspect } from "./lab/GLBInspect";
import { MacTest } from "./lab/MacTest";
import { Look3D } from "./three/Look3D";
import { BchhalMontage } from "./reels/BchhalMontage";
import R4m from "./reels/R4m.json";
import { AdsMistakes } from "./reels/AdsMistakes";
import S1 from "./reels/S1.json";
import { FourResults } from "./reels/FourResults";
import S2 from "./reels/S2.json";
import { BlackFriday } from "./reels/BlackFriday";
import S3 from "./reels/S3.json";
import { PovWebsite } from "./reels/PovWebsite";
import S4 from "./reels/S4.json";
import { PhoneShots } from "./reels/PhoneShots";
import S5 from "./reels/S5.json";
import { MapsChecklist, MAPS_SLIDES, AgencyQuestions, AGENCY_SLIDES } from "./carousels/W4Carousels";
import { ReelIdeas, REEL_IDEAS_SLIDES } from "./carousels/ReelIdeas";
import { EditDay } from "./reels/EditDay";
import T1 from "./reels/T1.json";
import { WaSettings, WA_SLIDES, CaftanCase, CAFTAN_SLIDES } from "./carousels/D1Carousels";
import { WYogaStory } from "./reels/WYogaStory";
import T2 from "./reels/T2.json";
import { StoryMistakes } from "./reels/StoryMistakes";
import T3 from "./reels/T3.json";
import { PovOneMan } from "./reels/PovOneMan";
import T4 from "./reels/T4.json";
import { ReportPack } from "./reels/ReportPack";
import T5 from "./reels/T5.json";

import { AutoTasks } from "./reels/AutoTasks";
import U1 from "./reels/U1.json";
import { GrillRules } from "./reels/GrillRules";
import U2 from "./reels/U2.json";
import { PlanMonth } from "./reels/PlanMonth";
import U3 from "./reels/U3.json";
import { PovLogo } from "./reels/PovLogo";
import U4 from "./reels/U4.json";
import { VipPack } from "./reels/VipPack";
import U5 from "./reels/U5.json";
import { BrandKit, BRANDKIT_SLIDES, SystemsCase, SYSTEMS_SLIDES } from "./carousels/D2Carousels";
import { Plan2027, PLAN27_SLIDES, BoostSigns, BOOST_SLIDES } from "./carousels/D3Carousels";
import { WebLeaveFilm } from "./reels/WebLeaveFilm";
import V1F from "./reels/V1F.json";
import { WebLeave } from "./reels/WebLeave";
import V1 from "./reels/V1.json";
import { AboujoudTwo } from "./reels/AboujoudTwo";
import V2 from "./reels/V2.json";
import { BriefQs } from "./reels/BriefQs";
import V3 from "./reels/V3.json";
import { PovViews } from "./reels/PovViews";
import V4 from "./reels/V4.json";
import { AuditOffer } from "./reels/AuditOffer";
import V5 from "./reels/V5.json";

export const Root: React.FC = () => (
  <>
    <Composition id="RestaurantMistakes" component={RestaurantMistakes} durationInFrames={Math.round(R.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="ReelIdeas" component={ReelIdeas} durationInFrames={REEL_IDEAS_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="BrandMistakes" component={BrandMistakes} durationInFrames={Math.round(R1.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="HappyFitnessSystem" component={HappyFitnessSystem} durationInFrames={Math.round(R2.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="ShootDay" component={ShootDay} durationInFrames={Math.round(R3.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PovBchhal" component={PovBchhal} durationInFrames={Math.round(R4.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FollowersMyth" component={FollowersMyth} durationInFrames={Math.round(R5.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="CaptionFormula" component={CaptionFormula} durationInFrames={CAPTION_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="PackQuiz" component={PackQuiz} durationInFrames={PACK_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="FxTest" component={FxTest} durationInFrames={31} fps={30} width={1080} height={1920} />
    <Composition id="Look3D" component={Look3D} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={{ theme: "sunlit" }} />
    <Composition id="BchhalMontage" component={BchhalMontage} durationInFrames={Math.round(R4m.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AdsMistakes" component={AdsMistakes} durationInFrames={Math.round(S1.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="FourResults" component={FourResults} durationInFrames={Math.round(S2.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="BlackFriday" component={BlackFriday} durationInFrames={Math.round(S3.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PovWebsite" component={PovWebsite} durationInFrames={Math.round(S4.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PhoneShots" component={PhoneShots} durationInFrames={Math.round(S5.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="MapsChecklist" component={MapsChecklist} durationInFrames={MAPS_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="AgencyQuestions" component={AgencyQuestions} durationInFrames={AGENCY_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="EditDay" component={EditDay} durationInFrames={Math.round(T1.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="WYogaStory" component={WYogaStory} durationInFrames={Math.round(T2.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="StoryMistakes" component={StoryMistakes} durationInFrames={Math.round(T3.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PovOneMan" component={PovOneMan} durationInFrames={Math.round(T4.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="ReportPack" component={ReportPack} durationInFrames={Math.round(T5.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="WaSettings" component={WaSettings} durationInFrames={WA_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="CaftanCase" component={CaftanCase} durationInFrames={CAFTAN_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="AutoTasks" component={AutoTasks} durationInFrames={Math.round(U1.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="GrillRules" component={GrillRules} durationInFrames={Math.round(U2.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PlanMonth" component={PlanMonth} durationInFrames={Math.round(U3.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PovLogo" component={PovLogo} durationInFrames={Math.round(U4.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="VipPack" component={VipPack} durationInFrames={Math.round(U5.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="BrandKit" component={BrandKit} durationInFrames={BRANDKIT_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="SystemsCase" component={SystemsCase} durationInFrames={SYSTEMS_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="WebLeave" component={WebLeave} durationInFrames={Math.round(V1.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AboujoudTwo" component={AboujoudTwo} durationInFrames={Math.round(V2.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="BriefQs" component={BriefQs} durationInFrames={Math.round(V3.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="PovViews" component={PovViews} durationInFrames={Math.round(V4.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="AuditOffer" component={AuditOffer} durationInFrames={Math.round(V5.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Plan2027" component={Plan2027} durationInFrames={PLAN27_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="BoostSigns" component={BoostSigns} durationInFrames={BOOST_SLIDES} fps={30} width={1080} height={1350} />
    <Composition id="WebLeaveFilm" component={WebLeaveFilm} durationInFrames={Math.round(V1F.total * 30)} fps={30} width={1080} height={1920} />
    <Composition id="Devices3D" component={Devices3D} durationInFrames={180} fps={30} width={1080} height={1920} />
    <Composition id="IPhoneTest" component={IPhoneTest} durationInFrames={150} fps={30} width={1080} height={1920} />
    <Composition id="GLBInspect" component={GLBInspect} durationInFrames={1} fps={30} width={1600} height={2000} defaultProps={{ file: "models/iphone15promax.glb" }} />
    <Composition id="MacTest" component={MacTest} durationInFrames={150} fps={30} width={1080} height={1920} />
  </>
);
