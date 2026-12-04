import AboutBackground from "./AboutBackground";
import AboutHero from "./AboutHero";
import TechOrbit from "./TechOrbit";
import DeveloperLab from "./DeveloperLab";
import ExperimentalZone from "./ExperimentalZone";
import DeveloperJourney from "./DeveloperJourney";
import FinalConnection from "./FinalConnection";

// ==========================================
// DIGITAL NEXUS — ABOUT PAGE
//
// This server component combines all seven
// completed development phases.
//
// Interactive components manage their own
// client-side functionality independently.
// ==========================================

export default function AboutPage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate min-h-screen overflow-hidden bg-[#020617] text-white"
    >

      {/* ==================================
          PHASE 01 — DIGITAL NEXUS BACKGROUND

          Decorative background effects.

          Hidden from assistive technology
          because the background does not
          contain meaningful content.
      ================================== */}

      <div aria-hidden="true">
        <AboutBackground />
      </div>

      {/* ==================================
          CONTENT LAYER

          Keeps all interactive content
          above the decorative background.
      ================================== */}

      <div className="relative z-10">

        {/* PHASE 02 — Developer Identity */}

        <AboutHero />

        {/* PHASE 03 — Technology Ecosystem */}

        <TechOrbit />

        {/* PHASE 04 — Developer Lab */}

        <DeveloperLab />

        {/* PHASE 05 — Experimental Zone */}

        <ExperimentalZone />

        {/* PHASE 06 — Developer Journey */}

        <DeveloperJourney />

        {/* PHASE 07 — The Final Connection */}

        <FinalConnection />

      </div>

    </main>
  );
}
