import AboutBackground from "./AboutBackground";
import AboutHero from "./AboutHero";
import TechOrbit from "./TechOrbit";
import DeveloperLab from "./DeveloperLab";
import ExperimentalZone from "./ExperimentalZone";
import DeveloperJourney from "./DeveloperJourney";
import FinalConnection from "./FinalConnection";

// ==========================================
// ABOUT ME PAGE
//
// Combines all completed development phases.
// ==========================================

export default function AboutPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#020617] text-white">

      {/* PHASE 01 — Digital Nexus Background */}

      <AboutBackground />

      {/* Keeps content above the background. */}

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
