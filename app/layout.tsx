import type { Metadata } from "next";
import { Orbitron, Space_Grotesk } from "next/font/google";

import "./globals.css";

import Navbar from "./components/Navbar";
import PointerFillEffect from "./components/PointerFillEffect";

// ==========================================
// GLOBAL FONTS
//
// Next.js optimizes and self-hosts these fonts.
// Display swap allows text to remain visible
// while the custom fonts are loading.
// ==========================================

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

// ==========================================
// GLOBAL METADATA
//
// Shared browser tab information and icons.
//
// We will expand this during Phase 08.10
// when we work on SEO and metadata.
// ==========================================

export const metadata: Metadata = {
  title: "Portfolio | Software Developer",

  description:
    "Professional software development portfolio showcasing modern web applications, AI integrations, and technology solutions.",

  icons: {
    icon: "/images/JB-logo.svg",
  },
};

// ==========================================
// ROOT LAYOUT
//
// Wraps every page throughout the website.
//
// Keep shared components here instead of
// importing them separately into every page.
// ==========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable}`}
    >
      <body>

        {/* ==================================
            ACCESSIBILITY — SKIP NAVIGATION

            Allows keyboard users to bypass
            the navbar and jump directly
            to the page's main content.

            Only visible when keyboard focused.
        ================================== */}

        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>

        {/* ==================================
            GLOBAL POINTER EFFECT

            Provides shared interactive
            button effects throughout the site.
        ================================== */}

        <PointerFillEffect />

        {/* ==================================
            GLOBAL NAVIGATION
        ================================== */}

        <Navbar />

        {/* ==================================
            PAGE CONTENT

            Each individual page should contain
            its own main content landmark.
        ================================== */}

        {children}

      </body>
    </html>
  );
}
