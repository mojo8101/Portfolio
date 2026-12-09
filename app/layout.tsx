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
// GLOBAL SEO METADATA
//
// Helps Google understand my website,
// improves search engine visibility,
// and controls social media previews.
// ==========================================

export const metadata: Metadata = {

  // ========================================
  // OFFICIAL WEBSITE DOMAIN
  // ========================================

  metadataBase: new URL(
    "https://www.josephbeardsley.com"
  ),

  // ========================================
  // WEBSITE TITLES
  // Default title and individual page format.
  // ========================================

  title: {
    default: "Joseph Beardsley | Full-Stack Developer Portfolio",
    template: "%s | Joseph Beardsley",
  },

  // ========================================
  // WEBSITE DESCRIPTION
  // Describes my portfolio to search engines.
  // ========================================

  description:
    "Explore Joseph Beardsley's developer portfolio, featuring modern, responsive, and interactive web applications built with Next.js, React, TypeScript, and full-stack technologies.",

  // ========================================
  // WEBSITE AUTHOR
  // ========================================

  authors: [
    {
      name: "Joseph Beardsley",
      url: "https://www.josephbeardsley.com",
    },
  ],

  creator: "Joseph Beardsley",

  // ========================================
  // SEARCH ENGINE INDEXING PERMISSIONS
  // Allows Google to index public pages
  // and follow links throughout the website.
  // ========================================

  robots: {
    index: true,
    follow: true,
  },

  // ========================================
  // OPEN GRAPH METADATA
  // Controls previews when my website
  // is shared on social media platforms.
  // ========================================

  openGraph: {
    title: "Joseph Beardsley | Developer Portfolio",

    description:
      "Discover my projects, technical skills, and journey into full-stack web development.",

    url: "https://www.josephbeardsley.com",

    siteName: "Joseph Beardsley Portfolio",

    locale: "en_US",

    type: "website",
  },

  // ========================================
  // X / TWITTER METADATA
  // Controls previews when sharing links.
  // ========================================

  twitter: {
    card: "summary",

    title: "Joseph Beardsley | Developer Portfolio",

    description:
      "Modern web development, interactive experiences, and full-stack projects.",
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
