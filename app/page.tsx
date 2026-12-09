import type { Metadata } from "next";

import Hero from "./components/Hero";
import CareerTimeline from "./components/CareerTimeline";
import VerticalCardCarousel from "./VerticalCardCarousel";

// ==========================================
// HOME PAGE SEO METADATA
//
// Helps search engines understand the
// purpose and content of my homepage.
// ==========================================

export const metadata: Metadata = {

  // ========================================
  // PAGE DESCRIPTION
  // May appear underneath my website title
  // in Google search results.
  // ========================================

  description:
    "Explore Joseph Beardsley's developer portfolio, featuring interactive web applications, modern website designs, and projects built with Next.js, React, and TypeScript.",

  // ========================================
  // CANONICAL URL
  // Identifies the official homepage URL
  // to help avoid duplicate search results.
  // ========================================

  alternates: {
    canonical: "/",
  },

  // ========================================
  // OPEN GRAPH
  // Controls homepage social media previews.
  // ========================================

  openGraph: {
    title: "Joseph Beardsley | Full-Stack Developer Portfolio",

    description:
      "Explore my development projects, technical skills, and modern web applications.",

    url: "/",

    siteName: "Joseph Beardsley Portfolio",

    locale: "en_US",

    type: "website",
  },

};

// ==========================================
// HOME PAGE COMPOSITION
//
// Change the component order below to
// rearrange the main homepage sections.
//
// Interactive behavior remains inside
// the individual components.
// ==========================================

export default function Home() {
  return (

    <main id="main-content">

      {/* Main introduction and hero section */}

      <Hero />

      {/* Interactive project card carousel */}

      <VerticalCardCarousel />

      {/* Career and development timeline */}

      <CareerTimeline />

    </main>

  );
}
