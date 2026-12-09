import type { Metadata } from "next";

import AboutBackground from "./AboutBackground";
import AboutHero from "./AboutHero";
import TechOrbit from "./TechOrbit";
import DeveloperLab from "./DeveloperLab";
import ExperimentalZone from "./ExperimentalZone";
import DeveloperJourney from "./DeveloperJourney";
import FinalConnection from "./FinalConnection";

// ==========================================
// ABOUT PAGE SEO METADATA
//
// Helps search engines understand my
// developer identity, technical skills,
// background, and development journey.
// ==========================================

export const metadata: Metadata = {

  // ========================================
  // PAGE TITLE
  //
  // The global title template automatically
  // adds "| Joseph Beardsley" to this title.
  // ========================================

  title: "About Me",

  // ========================================
  // PAGE DESCRIPTION
  // Describes my background and technical
  // interests to search engines.
  // ========================================

  description:
    "Learn about Joseph Beardsley, an aspiring full-stack web developer exploring Next.js, React, TypeScript, interactive web experiences, and modern software development.",

  // ========================================
  // CANONICAL URL
  // Identifies the official About Me page
  // to help avoid duplicate search results.
  // ========================================

  alternates: {
    canonical: "/about",
  },

  // ========================================
  // OPEN GRAPH METADATA
  // Controls social media sharing previews
  // specifically for the About Me page.
  // ========================================

  openGraph: {

    title: "About Me | Joseph Beardsley",

    description:
      "Discover my developer identity, technology ecosystem, experimental projects, and journey toward becoming a full-stack web developer.",

    url: "/about",

    siteName: "Joseph Beardsley Portfolio",

    locale: "en_US",

    type: "website",

  },

  // ========================================
  // X / TWITTER METADATA
  // Creates a page-specific sharing preview.
  // ========================================

  twitter: {

    card: "summary",

    title: "About Me | Joseph Beardsley",

    description:
      "Explore my technical skills, development journey, and passion for building modern web experiences.",

  },

};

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
