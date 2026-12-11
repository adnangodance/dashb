import { useEffect, useRef, useState, type MouseEvent } from "react";
import { landingAsset } from "./assets";
import { LandingHero } from "./LandingHero";
import { LandingSection, useLandingSectionMotion } from "./LandingSection";
import { FooterWordmark } from "./FooterWordmark";
import { OrderJourney } from "./OrderJourney";
import { PlatformComparison } from "./PlatformComparison";
// import { QualitySection } from "./QualitySection";
import { StripeProducts } from "./StripeHero";
import { useLandingVersion } from "./LandingVersions";
import { OnaLanding } from "./OnaLanding";
import { MintLanding } from "./MintLanding";
import { HopliteLanding } from "./HopliteLanding";
import { AccessGridLanding } from "./AccessGridLanding";
import { HeadroomLanding } from "./HeadroomLanding";
import { ParadigmLanding } from "./ParadigmLanding";
import { BayeslineLanding } from "./BayeslineLanding";
import { InterfereLanding } from "./InterfereLanding";
import { PylonLanding } from "./PylonLanding";
import { CalLanding } from "./CalLanding";
import { AirtableLanding } from "./AirtableLanding";
import { AirsheetLanding } from "./AirsheetLanding";
import { IssuesLanding } from "./IssuesLanding";
import { PrismLanding } from "./PrismLanding";
import { AmieLanding } from "./AmieLanding";
import { ClerkLanding } from "./ClerkLanding";
import { DockyardLanding } from "./DockyardLanding";
import { ClearglassLanding } from "./ClearglassLanding";
import { OnadotLanding } from "./OnadotLanding";
import { MercuryLanding } from "./MercuryLanding";
import { AttioLanding } from "./AttioLanding";
import { RampLanding } from "./RampLanding";
import { LinearLanding } from "./LinearLanding";
import { VercelLanding } from "./VercelLanding";
import { RaycastLanding } from "./RaycastLanding";
import { RetoolLanding } from "./RetoolLanding";
import { ZapierLanding } from "./ZapierLanding";
import { RenderLanding } from "./RenderLanding";
import { PageloopLanding, PageloopStory, PageloopWalk } from "./PageloopLanding";
import { HeroDashboard } from "./HeroDashboard";
import { StriveLanding } from "./StriveLanding";
import { EmpowerLanding } from "./EmpowerLanding";
import { AmazonRxLanding } from "./AmazonRxLanding";
import { VzeroLanding } from "./VzeroLanding";
import { BoltLanding } from "./BoltLanding";
import { SunoLanding } from "./SunoLanding";
import { HingeLanding } from "./HingeLanding";
import { DoximityLanding } from "./DoximityLanding";
import { DecagonLanding } from "./DecagonLanding";
import { GleanLanding } from "./GleanLanding";
import { LangchainLanding } from "./LangchainLanding";
import { PineconeLanding } from "./PineconeLanding";
import { BemLanding } from "./BemLanding";
import { Pine1Landing } from "./Pine1Landing";
import { Pine2Landing } from "./Pine2Landing";
import { Pine3Landing } from "./Pine3Landing";
import { Pine4Landing } from "./Pine4Landing";
import { Pine5Landing } from "./Pine5Landing";
import { Pine6Landing } from "./Pine6Landing";
import { LoopsLanding } from "./LoopsLanding";
import { VantaLanding } from "./VantaLanding";
import { ZedLanding } from "./ZedLanding";
import { TursoLanding } from "./TursoLanding";
import { PrismaLanding } from "./PrismaLanding";
import { PaddleLanding } from "./PaddleLanding";
import { DenoLanding } from "./DenoLanding";
import { GithubLanding } from "./GithubLanding";
import { ClayLanding } from "./ClayLanding";
import { Clay1Landing } from "./Clay1Landing";
import { Clay2Landing } from "./Clay2Landing";
import { Clay3Landing } from "./Clay3Landing";
import { Clay4Landing } from "./Clay4Landing";
import { Clay5Landing } from "./Clay5Landing";
import { WiseLanding } from "./WiseLanding";
import { SuperhumanLanding } from "./SuperhumanLanding";
import { NurxLanding } from "./NurxLanding";
import { HealthGorillaLanding } from "./HealthGorillaLanding";
import { AsanaLanding } from "./AsanaLanding";
import { NeonLanding } from "./NeonLanding";
import { NotionLanding } from "./NotionLanding";
import { ScrollableTabs } from "../responsive-ui";

import { LandingPartners, LandingCoverage, useLandingCarousel, partnerCount } from "./LandingInteractions";
import { LandingTrustGrid } from "./LandingTrustGrid";
import { LandingFaq } from "./CurrentSections";
import "./LandingPage.css";
import "./LandingResponsive.css";
import "./LandingSharp.css";
import "./LandingStripe.css";
import "./LandingHeadroom.css";
import "./LandingPylon.css";
import "./LandingCal.css";
import "./LandingAttio.css";
import "./LandingVercel.css";
import "./LandingAirtable.css";
import "./LandingRetool.css";
import "./LandingZapier.css";
import "./LandingAsana.css";
import "./LandingNotion.css";

type Props = { onLoginClick: () => void; onRegisterClick: () => void; onRequestDemoClick: () => void; onCatalogClick: () => void; onSalesClick: () => void };

// Divider between sections: a strip of the dotted page field with three white tabs.
function Gap() {
  return <div className="sx-gap" aria-hidden="true"><i /><i /><i /></div>;
}

function TestimonialRating() {
  return <span className="slrx-testimonials-rating" role="img" aria-label="5 star rating">
    {Array.from({ length: 5 }, (_, index) => <svg key={index} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12,2.5 14.25,9.41 21.51,9.41 15.63,13.68 17.88,20.59 12,16.32 6.12,20.59 8.37,13.68 2.49,9.41 9.75,9.41" /></svg>)}
  </span>;
}

export function LandingPage({ onLoginClick, onRegisterClick, onRequestDemoClick, onCatalogClick, onSalesClick }: Props) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "ScriptLinkRx | Compounding Pharmacy Network";
    return () => { document.title = previousTitle; };
  }, []);

  const pageRef = useRef<HTMLElement>(null);
  const [version, setVersion] = useLandingVersion();
  // Standalone versions have their own sections; refresh section effects when the version changes.
  const isOna = version === "ona";
  const isMint = version === "mint";
  const isHoplite = version === "hoplite";
  const isAccessGrid = version === "accessgrid";
  const isHeadroom = version === "headroom";
  const isParadigm = version === "paradigm";
  const isBayesline = version === "bayesline";
  const isInterfere = version === "interfere";
  const isPylon = version === "pylon";
  const isCal = version === "cal";
  const isAirtable = version === "airtable";
  const isAirsheet = version === "airsheet";
  const isIssues = version === "issues";
  const isPrism = version === "prism";
  const isAmie = version === "amie";
  const isClerk = version === "clerk";
  const isDockyard = version === "dockyard";
  const isClearglass = version === "clearglass";
  const isOnadot = version === "onadot";
  const isMercury = version === "mercury";
  const isAttio = version === "attio";
  const isRamp = version === "ramp";
  const isLinear = version === "linear";
  const isVercel = version === "vercel";
  const isRaycast = version === "raycast";
  const isRetool = version === "retool";
  const isZapier = version === "zapier";
  const isRender = version === "render";
  const isPageloop = version === "pageloop";
  const isStrive = version === "strive";
  const isEmpower = version === "empower";
  const isAmazonRx = version === "amazonrx";
  const isVzero = version === "vzero";
  const isBolt = version === "bolt";
  const isSuno = version === "suno";
  const isHinge = version === "hinge";
  const isDoximity = version === "doximity";
  const isDecagon = version === "decagon";
  const isGlean = version === "glean";
  const isLangchain = version === "langchain";
  const isPinecone = version === "pinecone";
  const isBem = version === "bem";
  const isPine1 = version === "pine1";
  const isPine2 = version === "pine2";
  const isPine3 = version === "pine3";
  const isPine4 = version === "pine4";
  const isPine5 = version === "pine5";
  const isPine6 = version === "pine6";
  const isLoops = version === "loops";
  const isVanta = version === "vanta";
  const isZed = version === "zed";
  const isTurso = version === "turso";
  const isPrisma = version === "prisma";
  const isPaddle = version === "paddle";
  const isDeno = version === "deno";
  const isGithub = version === "github";
  const isClay = version === "clay";
  const isClay1 = version === "clay1";
  const isClay2 = version === "clay2";
  const isClay3 = version === "clay3";
  const isClay4 = version === "clay4";
  const isClay5 = version === "clay5";
  const isWise = version === "wise";
  const isSuperhuman = version === "superhuman";
  const isNurx = version === "nurx";
  const isHealthGorilla = version === "healthgorilla";
  const isAsana = version === "asana";
  const isNotion = version === "notion";
  const isNeon = version === "neon";
  const [showMobileCta, setShowMobileCta] = useState(false);
  useEffect(() => {
    const hero = pageRef.current?.querySelector("#hero");
    const end = pageRef.current?.querySelector("#cta");
    if (!hero || !end) return;
    let pastHero = false;
    let nearEnd = false;
    const update = () => setShowMobileCta(pastHero && !nearEnd);
    const heroObserver = new IntersectionObserver(([entry]) => { pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 0; update(); });
    const endObserver = new IntersectionObserver(([entry]) => { nearEnd = entry.isIntersecting; update(); });
    heroObserver.observe(hero);
    endObserver.observe(end);
    return () => { heroObserver.disconnect(); endObserver.disconnect(); };
  }, [version]);
  useLandingSectionMotion(pageRef, version);

  const { ref: testimonialRef, index: testimonialIndex, onScroll: updateTestimonialIndex, scrollTo: scrollTestimonial } = useLandingCarousel(3, 22);

  function handleLinkClick(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const href = link.getAttribute("href") ?? "";
    const actions: Record<string, () => void> = { "?view=login": onLoginClick, "?view=register": onRegisterClick, "?view=request-demo": onRequestDemoClick, "?view=sales-catalog": onCatalogClick, "?view=sales": onSalesClick };
    if (actions[href]) { event.preventDefault(); actions[href](); window.scrollTo(0, 0); }
    else if (href.startsWith("#")) {
      event.preventDefault();
      if (href === "#hero") window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      else document.getElementById(href.slice(1))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  }

  return (
    <main ref={pageRef} className={`slrx-landing slrx-sharp${isBem ? " slrx-v-bem" : ""}${isPine1 ? " slrx-v-pinecone slrx-v-pine1" : ""}${isPine2 ? " slrx-v-pinecone slrx-v-pine2" : ""}${isPine3 ? " slrx-v-pinecone slrx-v-pine3" : ""}${isPine4 ? " slrx-v-pinecone slrx-v-pine4" : ""}${isPine5 ? " slrx-v-pinecone slrx-v-pine5" : ""}${isPine6 ? " slrx-v-pinecone slrx-v-pine6" : ""}${isStrive ? " slrx-v-strive" : ""}${isEmpower ? " slrx-v-empower" : ""}${isAmazonRx ? " slrx-v-amazonrx" : ""}${isVzero ? " slrx-v-vzero" : ""}${isBolt ? " slrx-v-bolt" : ""}${isSuno ? " slrx-v-suno" : ""}${isHinge ? " slrx-v-hinge" : ""}${isDoximity ? " slrx-v-doximity" : ""}${isDecagon ? " slrx-v-decagon" : ""}${isGlean ? " slrx-v-glean" : ""}${isLangchain ? " slrx-v-langchain" : ""}${isPinecone ? " slrx-v-pinecone" : ""}${isLoops ? " slrx-v-loops" : ""}${isVanta ? " slrx-v-vanta" : ""}${isZed ? " slrx-v-zed" : ""}${isTurso ? " slrx-v-turso" : ""}${isPrisma ? " slrx-v-prisma" : ""}${isPaddle ? " slrx-v-paddle" : ""}${isDeno ? " slrx-v-deno" : ""}${isGithub ? " slrx-v-github" : ""}${isClay ? " slrx-v-clay" : ""}${isClay1 ? " slrx-v-clay slrx-v-clay1" : ""}${isClay2 ? " slrx-v-clay slrx-v-clay2" : ""}${isClay3 ? " slrx-v-clay slrx-v-clay3" : ""}${isClay4 ? " slrx-v-clay slrx-v-clay4" : ""}${isClay5 ? " slrx-v-clay slrx-v-clay5" : ""}${isWise ? " slrx-v-wise" : ""}${isSuperhuman ? " slrx-v-superhuman" : ""}${isNurx ? " slrx-v-nurx" : ""}${isHealthGorilla ? " slrx-v-healthgorilla" : ""}${isAmie ? " slrx-v-amie" : ""}${isClerk ? " slrx-v-clerk" : ""}${version === "stripe" ? " slrx-v-stripe" : ""}${isOna ? " slrx-v-ona" : ""}${isMint ? " slrx-v-mint" : ""}${isHoplite ? " slrx-v-hoplite" : ""}${isAccessGrid ? " slrx-v-accessgrid" : ""}${isHeadroom ? " slrx-v-headroom" : ""}${isParadigm ? " slrx-v-paradigm" : ""}${isBayesline ? " slrx-v-bayesline" : ""}${isInterfere ? " slrx-v-interfere" : ""}${isPylon ? " slrx-v-pylon" : ""}${isCal ? " slrx-v-cal" : ""}${isAirtable ? " slrx-v-airtable" : ""}${isAirsheet ? " slrx-v-airsheet" : ""}${isIssues ? " slrx-v-issues" : ""}${isPrism ? " slrx-v-prism" : ""}${isDockyard ? " slrx-v-dockyard" : ""}${isClearglass ? " slrx-v-clearglass" : ""}${isOnadot ? " slrx-v-onadot" : ""}${isMercury ? " slrx-v-mercury" : ""}${isAttio ? " slrx-v-attio" : ""}${isRamp ? " slrx-v-ramp" : ""}${isLinear ? " slrx-v-linear" : ""}${isVercel ? " slrx-v-vercel" : ""}${isRaycast ? " slrx-v-raycast" : ""}${isRetool ? " slrx-v-retool" : ""}${isZapier ? " slrx-v-zapier" : ""}${isRender ? " slrx-v-render" : ""}${isPageloop ? " slrx-v-pageloop" : ""}${isAsana ? " slrx-v-asana" : ""}${isNotion ? " slrx-v-notion" : ""}${isNeon ? " slrx-v-neon" : ""}`} data-version={version} onClick={handleLinkClick}>
      {isBem ? <BemLanding version={version} onVersionChange={setVersion} /> : isPine1 ? <Pine1Landing version={version} onVersionChange={setVersion} /> : isPine2 ? <Pine2Landing version={version} onVersionChange={setVersion} /> : isPine3 ? <Pine3Landing version={version} onVersionChange={setVersion} /> : isPine4 ? <Pine4Landing version={version} onVersionChange={setVersion} /> : isPine5 ? <Pine5Landing version={version} onVersionChange={setVersion} /> : isPine6 ? <Pine6Landing version={version} onVersionChange={setVersion} /> : isHealthGorilla ? <HealthGorillaLanding version={version} onVersionChange={setVersion} /> : isNurx ? <NurxLanding version={version} onVersionChange={setVersion} /> : isSuperhuman ? <SuperhumanLanding version={version} onVersionChange={setVersion} /> : isWise ? <WiseLanding version={version} onVersionChange={setVersion} /> : isClay ? <ClayLanding version={version} onVersionChange={setVersion} /> : isClay1 ? <Clay1Landing version={version} onVersionChange={setVersion} /> : isClay2 ? <Clay2Landing version={version} onVersionChange={setVersion} /> : isClay3 ? <Clay3Landing version={version} onVersionChange={setVersion} /> : isClay4 ? <Clay4Landing version={version} onVersionChange={setVersion} /> : isClay5 ? <Clay5Landing version={version} onVersionChange={setVersion} /> : isGithub ? <GithubLanding version={version} onVersionChange={setVersion} /> : isDeno ? <DenoLanding version={version} onVersionChange={setVersion} /> : isPaddle ? <PaddleLanding version={version} onVersionChange={setVersion} /> : isPrisma ? <PrismaLanding version={version} onVersionChange={setVersion} /> : isTurso ? <TursoLanding version={version} onVersionChange={setVersion} /> : isZed ? <ZedLanding version={version} onVersionChange={setVersion} /> : isVanta ? <VantaLanding version={version} onVersionChange={setVersion} /> : isLoops ? <LoopsLanding version={version} onVersionChange={setVersion} /> : isPinecone ? <PineconeLanding version={version} onVersionChange={setVersion} /> : isLangchain ? <LangchainLanding version={version} onVersionChange={setVersion} /> : isGlean ? <GleanLanding version={version} onVersionChange={setVersion} /> : isDecagon ? <DecagonLanding version={version} onVersionChange={setVersion} /> : isDoximity ? <DoximityLanding version={version} onVersionChange={setVersion} /> : isHinge ? <HingeLanding version={version} onVersionChange={setVersion} /> : isSuno ? <SunoLanding version={version} onVersionChange={setVersion} /> : isBolt ? <BoltLanding version={version} onVersionChange={setVersion} /> : isVzero ? <VzeroLanding version={version} onVersionChange={setVersion} /> : isAmazonRx ? <AmazonRxLanding version={version} onVersionChange={setVersion} /> : isEmpower ? <EmpowerLanding version={version} onVersionChange={setVersion} /> : isStrive ? <StriveLanding version={version} onVersionChange={setVersion} /> : isPageloop ? <PageloopLanding version={version} onVersionChange={setVersion} /> : isClerk ? <ClerkLanding version={version} onVersionChange={setVersion} /> : isAmie ? <AmieLanding version={version} onVersionChange={setVersion} /> : isNeon ? <NeonLanding version={version} onVersionChange={setVersion} /> : isNotion ? <NotionLanding version={version} onVersionChange={setVersion} /> : isAsana ? <AsanaLanding version={version} onVersionChange={setVersion} /> : isZapier ? <ZapierLanding version={version} onVersionChange={setVersion} /> : isRender ? <RenderLanding version={version} onVersionChange={setVersion} /> : isOnadot ? <OnadotLanding version={version} onVersionChange={setVersion} /> : isClearglass ? <ClearglassLanding version={version} onVersionChange={setVersion} /> : isDockyard ? <DockyardLanding version={version} onVersionChange={setVersion} /> : isPrism ? <PrismLanding version={version} onVersionChange={setVersion} /> : isIssues ? <IssuesLanding version={version} onVersionChange={setVersion} /> : isAirsheet ? <AirsheetLanding version={version} onVersionChange={setVersion} /> : isRetool ? <RetoolLanding version={version} onVersionChange={setVersion} /> : isAirtable ? <AirtableLanding version={version} onVersionChange={setVersion} /> : isRaycast ? <RaycastLanding version={version} onVersionChange={setVersion} /> : isVercel ? <VercelLanding version={version} onVersionChange={setVersion} /> : isLinear ? <LinearLanding version={version} onVersionChange={setVersion} /> : isRamp ? <RampLanding version={version} onVersionChange={setVersion} /> : isAttio ? <AttioLanding version={version} onVersionChange={setVersion} /> : isMercury ? <MercuryLanding version={version} onVersionChange={setVersion} /> : isCal ? <CalLanding version={version} onVersionChange={setVersion} /> : isPylon ? <PylonLanding version={version} onVersionChange={setVersion} /> : isInterfere ? <InterfereLanding version={version} onVersionChange={setVersion} /> : isBayesline ? <BayeslineLanding version={version} onVersionChange={setVersion} /> : isParadigm ? <ParadigmLanding version={version} onVersionChange={setVersion} /> : isHeadroom ? <HeadroomLanding version={version} onVersionChange={setVersion} /> : isOna ? <OnaLanding version={version} onVersionChange={setVersion} /> : isMint ? <MintLanding version={version} onVersionChange={setVersion} /> : isHoplite ? <HopliteLanding version={version} onVersionChange={setVersion} /> : isAccessGrid ? <AccessGridLanding version={version} onVersionChange={setVersion} /> : <>
      <div className="slrx-landing-intro slrx-landing-intro-centered">
        <LandingHero version={version} onVersionChange={setVersion} onNavigate={href => {
          const actions: Record<string, () => void> = { "?view=login": onLoginClick, "?view=register": onRegisterClick, "?view=request-demo": onRequestDemoClick, "?view=sales": onSalesClick };
          if (actions[href]) { actions[href](); window.scrollTo(0, 0); }
          else requestAnimationFrame(() => document.getElementById(href.slice(1))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
        }} />
      </div>
      {version === "current" ? <LandingTrustGrid /> : <LandingPartners />}
      {version === "current" && <><Gap /><div className="slrx-v-pageloop pl-embed"><PageloopStory count={partnerCount} app={<HeroDashboard />} /></div></>}
      {version === "stripe" && <StripeProducts />}
      <Gap />
      {version === "current"
        ? <div className="slrx-v-pageloop pl-embed"><PageloopWalk count={partnerCount} id="how-it-works" tone="brand" timed={4} header={<header className="pl-walk-head"><p className="sx-kick">How it works</p><h2>From your practice<br />to your patient’s door.</h2><p>One connected journey, in four steps.</p></header>} /></div>
        : <LandingSection tone="journey"><OrderJourney /></LandingSection>}
      <Gap />
      <PlatformComparison points={version !== "current"} squareDots={version === "current"} />
      <Gap />
      <section id="specialty-services" className="slrx-specialty-cards-section">
        <p className="sx-kick">Specialties</p>
        <h2 className="slrx-specialty-cards-heading">
          <span className="slrx-specialty-cards-heading-line">
            {"We provide custom compounding solutions"}
          </span>
          <span className="slrx-specialty-cards-heading-line">
            {"for a wide range of specialties"}
          </span>
        </h2>
        <div className="slrx-specialty-cards-rail">
          <article className="slrx-specialty-cards-card">
            <img alt="" loading="lazy" decoding="async" className="slrx-specialty-cards-card-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("hormone_therapy.png")} />
            <div className="slrx-specialty-cards-card-overlay" aria-hidden="true">

            </div>
            <div className="slrx-specialty-cards-card-text">
              <h3 className="slrx-specialty-cards-card-title">
                {"Hormone Therapy"}
              </h3>
              <p className="slrx-specialty-cards-card-description">
                {"Injectable, topical, and oral HRT and TRT solutions for men and women."}
              </p>
            </div>
          </article>
          <article className="slrx-specialty-cards-card">
            <img alt="" loading="lazy" decoding="async" className="slrx-specialty-cards-card-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("weight_management.png")} />
            <div className="slrx-specialty-cards-card-overlay" aria-hidden="true">

            </div>
            <div className="slrx-specialty-cards-card-text">
              <h3 className="slrx-specialty-cards-card-title">
                {"Weight Management"}
              </h3>
              <p className="slrx-specialty-cards-card-description">
                {"Injectable and oral solutions for medically supervised weight management."}
              </p>
            </div>
          </article>
          <article className="slrx-specialty-cards-card">
            <img alt="" loading="lazy" decoding="async" className="slrx-specialty-cards-card-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("sexual_health.png")} />
            <div className="slrx-specialty-cards-card-overlay" aria-hidden="true">

            </div>
            <div className="slrx-specialty-cards-card-text">
              <h3 className="slrx-specialty-cards-card-title">
                {"Sexual Health"}
              </h3>
              <p className="slrx-specialty-cards-card-description">
                {"Personalized treatments that help men and women restore confidence and intimacy."}
              </p>
            </div>
          </article>
          <article className="slrx-specialty-cards-card">
            <img alt="" loading="lazy" decoding="async" className="slrx-specialty-cards-card-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("hair_skin.png")} />
            <div className="slrx-specialty-cards-card-overlay" aria-hidden="true">

            </div>
            <div className="slrx-specialty-cards-card-text">
              <h3 className="slrx-specialty-cards-card-title">
                {"Hair & Skin"}
              </h3>
              <p className="slrx-specialty-cards-card-description">
                {"Topical and oral formulations for hair restoration and healthier skin."}
              </p>
            </div>
          </article>
          <article className="slrx-specialty-cards-card">
            <img alt="" loading="lazy" decoding="async" className="slrx-specialty-cards-card-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("general_health.png")} />
            <div className="slrx-specialty-cards-card-overlay" aria-hidden="true">

            </div>
            <div className="slrx-specialty-cards-card-text">
              <h3 className="slrx-specialty-cards-card-title">
                {"General Health & Wellness"}
              </h3>
              <p className="slrx-specialty-cards-card-description">
                {"Topical, oral, and injectable solutions for everyday wellness needs."}
              </p>
            </div>
          </article>
        </div>
      </section>
      <Gap />
      {/* Quality lab section hidden for now. To restore: re-enable the import and <QualitySection /> followed by <Gap /> here. */}
      <section id="feedback" className="slrx-testimonials-section">
        <div className="slrx-testimonials-header">
          <p className="sx-kick">Feedback</p>
          <h2 className="slrx-testimonials-heading">
            <span className="slrx-testimonials-heading-line">
              {"Here’s what our"}
            </span>
            <span className="slrx-testimonials-heading-line">
              {"great customers say"}
            </span>
          </h2>
          <div className="slrx-testimonials-controls">
            <ScrollableTabs activeKey={testimonialIndex} className="slrx-testimonials-dots" role="tablist" aria-label="Testimonials">
              <button type="button" role="tab" aria-selected={testimonialIndex === 0} aria-label="Testimonial from Dr. Michael Chen" className={`slrx-testimonials-dot ${testimonialIndex >= 0 ? "slrx-testimonials-dot-active" : ""}`} onClick={() => scrollTestimonial(0)}>

              </button>
              <button type="button" role="tab" aria-selected={testimonialIndex === 1} aria-label="Testimonial from Sarah Johnson" className={`slrx-testimonials-dot ${testimonialIndex >= 1 ? "slrx-testimonials-dot-active" : ""}`} onClick={() => scrollTestimonial(1)}>

              </button>
              <button type="button" role="tab" aria-selected={testimonialIndex === 2} aria-label="Testimonial from Dr. Lisa Rodriguez" className={`slrx-testimonials-dot ${testimonialIndex >= 2 ? "slrx-testimonials-dot-active" : ""}`} onClick={() => scrollTestimonial(2)}>

              </button>
            </ScrollableTabs>
            <button type="button" className="slrx-testimonials-arrow" aria-label="Previous testimonial" onClick={() => scrollTestimonial(testimonialIndex - 1)}>
              <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
                <path d="M6 1L1 6l5 5M1 6h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
            </button>
            <button type="button" className="slrx-testimonials-arrow" aria-label="Next testimonial" onClick={() => scrollTestimonial(testimonialIndex + 1)}>
              <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden="true">
                <path d="M8 1l5 5-5 5M13 6H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">

                </path>
              </svg>
            </button>
          </div>
        </div>
        <div className="slrx-testimonials-rail" ref={testimonialRef} onScroll={updateTestimonialIndex}>
          <figure className="slrx-testimonials-card">
            <blockquote className="slrx-testimonials-quote">
              {"I can now offer precise dermatology prescriptions without sourcing headaches. My patients get exactly what they need, when they need it."}
            </blockquote>
            <figcaption className="slrx-testimonials-card-footer">
              <div>
                <p className="slrx-testimonials-name">
                  {"Dr. Michael Chen"}
                </p>
                <p className="slrx-testimonials-role">
                  {"Dermatologist, Advanced Skin Care"}
                </p>
              </div>
              <TestimonialRating />
            </figcaption>
          </figure>
          <figure className="slrx-testimonials-card">
            <blockquote className="slrx-testimonials-quote">
              {"ScriptlinkRx cut our turnaround time by 50% and boosted client satisfaction with custom anti-aging formulas. Our clients love the results!"}
            </blockquote>
            <figcaption className="slrx-testimonials-card-footer">
              <div>
                <p className="slrx-testimonials-name">
                  {"Sarah Johnson"}
                </p>
                <p className="slrx-testimonials-role">
                  {"Med Spa Owner, Rejuvenate"}
                </p>
              </div>
              <TestimonialRating />
            </figcaption>
          </figure>
          <figure className="slrx-testimonials-card">
            <blockquote className="slrx-testimonials-quote">
              {"Since partnering with ScriptlinkRx, our weight loss clinic has expanded offerings by 30%. The custom metabolic compounds have been a game-changer for our patients."}
            </blockquote>
            <figcaption className="slrx-testimonials-card-footer">
              <div>
                <p className="slrx-testimonials-name">
                  {"Dr. Lisa Rodriguez"}
                </p>
                <p className="slrx-testimonials-role">
                  {"Director, New Life Weight Management"}
                </p>
              </div>
              <TestimonialRating />
            </figcaption>
          </figure>
        </div>
      </section>
      <Gap />
      <section id="certifications" className="slrx-certifications-section">
        <div className="slrx-certifications-container">
          <p className="sx-kick">Certifications</p>
          <h2 className="slrx-certifications-heading">
            <span className="slrx-certifications-heading-line">
              {"Certifications Behind Every"}
            </span>
            <span className="slrx-certifications-heading-line">
              {"Partnership"}
            </span>
          </h2>
        </div>
        <div className="slrx-certifications-band">
          <img alt="" loading="lazy" decoding="async" className="slrx-certifications-band-background" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("cert-band-bg.png")} />
          <div className="slrx-certifications-logos">
            <div>
              <img alt="LegitScript Certification" loading="lazy" width="162" height="62" decoding="async" className="slrx-certifications-legit-script-logo" src={landingAsset("legitscript-logo.svg")} />
            </div>
            <div>
              <img alt="PCAB Certification" loading="lazy" width="142" height="83" decoding="async" className="slrx-certifications-pcab-logo" src={landingAsset("cert-pcab.png")} />
            </div>
            <div>
              <img alt="NABP Certification" loading="lazy" width="195" height="62" decoding="async" className="slrx-certifications-nabp-logo" src={landingAsset("cert-nabp.png")} />
            </div>
          </div>
        </div>
      </section>
      <Gap />
      <div>
        <LandingCoverage selector={version !== "current"} />
      </div>
      <Gap />
      <section className="slrx-stats-cards-section" id="stats">
        <div className="slrx-stats-cards-grid">
          <div className="slrx-stats-cards-card">
            <div className="slrx-stats-cards-card-top">
              <h3 className="slrx-stats-cards-title">
                {"Pharmacies"}
              </h3>
              <p className="slrx-stats-cards-description">
                {"Empower your pharmacy to grow and serve more patients with our all-in-one compounding platform."}
              </p>
            </div>
            <div className="slrx-stats-cards-card-bottom">
              <p className="slrx-stats-cards-value">
                {`${partnerCount}+`}
              </p>
            </div>
          </div>
          <div className="slrx-stats-cards-card">
            <div className="slrx-stats-cards-card-top">
              <h3 className="slrx-stats-cards-title">
                {"Product SKUS"}
              </h3>
              <p className="slrx-stats-cards-description">
                {"Access thousands of compounding formulas and customizable options to meet diverse patient needs."}
              </p>
            </div>
            <div className="slrx-stats-cards-card-bottom">
              <p className="slrx-stats-cards-value">
                {"5,000+"}
              </p>
            </div>
          </div>
          <div className="slrx-stats-cards-card">
            <div className="slrx-stats-cards-card-top">
              <h3 className="slrx-stats-cards-title">
                {"Clinics"}
              </h3>
              <p className="slrx-stats-cards-description">
                {"Partner with clinics nationwide and expand access to personalized compounding care."}
              </p>
            </div>
            <div className="slrx-stats-cards-card-bottom">
              <p className="slrx-stats-cards-value">
                {"1250+"}
              </p>
            </div>
          </div>
          <div className="slrx-stats-cards-card">
            <div className="slrx-stats-cards-card-top">
              <h3 className="slrx-stats-cards-title">
                {"Nationwide Access"}
              </h3>
              <p className="slrx-stats-cards-description">
                {"Deliver compliant compounding services across the country—wherever your patients are."}
              </p>
            </div>
            <div className="slrx-stats-cards-card-bottom">
              <img alt="" aria-hidden="true" loading="lazy" width="284" height="179" decoding="async" className="slrx-stats-cards-map" src={landingAsset("usa-map.png")} />
              <p className="slrx-stats-cards-value">
                {"50+"}
              </p>
            </div>
          </div>
        </div>
      </section>
      <Gap />
      {version === "current" && <><LandingFaq /><Gap /></>}
      <section className="slrx-cta-banner-section" id="cta">
        <div className="slrx-cta-banner-banner">
          <img alt="" loading="lazy" decoding="async" className="slrx-cta-banner-banner-image" style={{"position": "absolute", "height": "100%", "width": "100%", "left": "0", "top": "0", "right": "0", "bottom": "0"}} src={landingAsset("cta-banner.png")} />
          <div className="slrx-cta-banner-overlay" aria-hidden="true">

          </div>
          <div className="slrx-cta-banner-content">
            <p className="sx-kick">Get started</p>
            <h2 className="slrx-cta-banner-heading">
              <span className="slrx-cta-banner-heading-line">
                {"Ready to Simplify Pharmacy"}
              </span>
              <span className="slrx-cta-banner-heading-line">
                {"Fulfillment?"}
              </span>
            </h2>
            <p className="slrx-cta-banner-subtitle">
              {"Discover how ScriptLink can help your clinic streamline operations and expand treatment offerings."}
            </p>
            <div className="slrx-cta-banner-buttons">
              <a className="slrx-cta-banner-btn-white" href="?view=request-demo">
                {"Request Demo"}
              </a>
            </div>
          </div>
        </div>
      </section>
      <Gap />
      <footer className="slrx-footer-footer" id="footer">
        <div className="slrx-footer-top">
          <div className="slrx-footer-brand">
            <a href="https://www.legitscript.com" target="_blank" rel="noopener noreferrer" className="slrx-footer-badge-link" aria-label="LegitScript certified">
              <img alt="LegitScript Certified" loading="lazy" width="132" height="143" decoding="async" src={landingAsset("legit_script_certified.png")} />
            </a>
            <p className="slrx-footer-tagline">
              {"Simplify compounding, boost your offerings, and elevate patient care—no matter your specialty."}
            </p>
          </div>
          <div className="slrx-footer-links-area">
            <div className="slrx-footer-group">
              <p className="slrx-footer-group-label">
                {"Categories"}
              </p>
              <ul className="slrx-footer-link-list">
                <li>
                  <a className="slrx-footer-link" href="#specialty-services">
                    {"Weight Management"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="#specialty-services">
                    {"Sexual Health"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="#specialty-services">
                    {"Hormone Therapy"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="#specialty-services">
                    {"Hair & Skin"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="#specialty-services">
                    {"General Health & Wellness"}
                  </a>
                </li>
              </ul>
            </div>
            <div className="slrx-footer-group">
              <p className="slrx-footer-group-label">
                {"Main"}
              </p>
              <ul className="slrx-footer-link-list">
                <li>
                  <a className="slrx-footer-link" href="#hero">
                    {"Homepage"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="?view=request-demo">
                    {"Request a demo"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="?view=sales-catalog">
                    {"View Catalog"}
                  </a>
                </li>
              </ul>
            </div>
            <div className="slrx-footer-group">
              <p className="slrx-footer-group-label">
                {"Legal"}
              </p>
              <ul className="slrx-footer-link-list">
                <li>
                  <a className="slrx-footer-link" href="https://scriptlinkrx.com/privacy-policy">
                    {"Privacy Policy"}
                  </a>
                </li>
                <li>
                  <a className="slrx-footer-link" href="https://scriptlinkrx.com/terms-and-services">
                    {"Terms and Services"}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="slrx-footer-bottom">
          <p className="slrx-footer-copyright">
            © 2026 <a href="https://scriptlinkrx.com">ScriptLinkRx</a>. All rights reserved.
          </p>
          <div className="slrx-footer-utilities">
            <div className="slrx-footer-socials">
              <a href="https://www.linkedin.com/company/scriptlinkrx" target="_blank" rel="noopener noreferrer" className="slrx-footer-social-link" aria-label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.6">

                  </rect>
                  <path d="M7 10v7M7 7v.1M12 17v-4a2.5 2.5 0 0 1 5 0v4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">

                  </path>
                </svg>
              </a>
              <a href="https://www.instagram.com/scriptlinkrx" target="_blank" rel="noopener noreferrer" className="slrx-footer-social-link" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.6">

                  </rect>
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.6">

                  </circle>
                  <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor">

                  </circle>
                </svg>
              </a>
            </div>
            <a className="slrx-footer-back-to-top" href="#hero">
              Back to top
              <span aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5m-6 6 6-6 6 6" />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <FooterWordmark />
      </footer>
      </>}
      {showMobileCta && !isZapier && <div className="slrx-mobile-cta"><a href="?view=register">Get started</a><a href="?view=request-demo">Request a demo</a></div>}
    </main>
  );
}
