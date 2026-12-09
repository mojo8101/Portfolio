import type { Metadata } from "next";

import ContactForm from "./contact-form";
import InteractiveBackground from "./interactive-background";

// ==========================================
// CONTACT PAGE SEO METADATA
//
// Helps search engines understand how
// visitors, recruiters, and potential
// collaborators can contact me.
// ==========================================

export const metadata: Metadata = {

  // ========================================
  // PAGE TITLE
  //
  // The global title template automatically
  // adds "| Joseph Beardsley" to this title.
  // ========================================

  title: "Contact",

  // ========================================
  // PAGE DESCRIPTION
  // Describes the purpose of my contact page
  // to search engines.
  // ========================================

  description:
    "Contact Joseph Beardsley for web development projects, professional opportunities, collaborations, and questions about Next.js, React, and full-stack development.",

  // ========================================
  // CANONICAL URL
  // Identifies the official contact page URL.
  // ========================================

  alternates: {
    canonical: "/contact",
  },

  // ========================================
  // OPEN GRAPH METADATA
  // Controls social media sharing previews.
  // ========================================

  openGraph: {

    title: "Contact | Joseph Beardsley",

    description:
      "Have a project, question, or professional opportunity? Get in touch with Joseph Beardsley and let's start a conversation.",

    url: "/contact",

    siteName: "Joseph Beardsley Portfolio",

    locale: "en_US",

    type: "website",

  },

  // ========================================
  // X / TWITTER METADATA
  // Creates a contact-specific link preview.
  // ========================================

  twitter: {

    card: "summary",

    title: "Contact | Joseph Beardsley",

    description:
      "Let's connect about web development projects, collaborations, and professional opportunities.",

  },

};

// ==========================================
// CONTACT PAGE
//
// Combines the interactive background,
// contact information, availability status,
// and functional contact form.
// ==========================================

export default function ContactPage() {
  return (

    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate min-h-screen overflow-hidden text-[#F0FDFA]"
    >

      {/* ==================================
          INTERACTIVE BACKGROUND

          Decorative background effects that
          respond to the user's mouse movement.
      ================================== */}

      <InteractiveBackground />

      {/* ==================================
          MAIN CONTACT SECTION

          Responsive spacing and maximum width
          keep the content centered on desktop
          and accessible on mobile devices.
      ================================== */}

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-7xl px-6 pb-24 pt-36 lg:px-8"
      >

        {/* ==================================
            CONTACT PAGE INTRODUCTION
        ================================== */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          {/* Connection status badge */}

          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#0D9488]/40 bg-[#0D9488]/10 px-5 py-2.5 text-sm text-[#2DD4BF] backdrop-blur-md">

            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#2DD4BF] shadow-[0_0_12px_rgba(45,212,191,0.8)]" />

            Let&apos;s Connect

          </div>

          {/* Main page heading */}

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">

            Let&apos;s build something{" "}

            <span className="bg-gradient-to-r from-[#2DD4BF] to-[#38BDF8] bg-clip-text text-transparent">

              great.

            </span>

          </h1>

          {/* Introductory description */}

          <p className="mx-auto mt-6 max-w-2xl text-lg font-medium leading-8 text-[#CBD5E1] sm:text-xl">

            Have a{" "}

            <span className="font-semibold text-[#F0FDFA]">

              project, question, or idea?

            </span>{" "}

            <span className="font-semibold text-[#2DD4BF]">

              Send me a message

            </span>{" "}

            and let&apos;s start a conversation.

          </p>

          {/* Decorative divider */}

          <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#2DD4BF] to-transparent" />

        </div>

        {/* ==================================
            RESPONSIVE CONTACT GRID

            Mobile: Single-column layout.
            Desktop: Two-column layout.

            Left: Contact information.
            Right: Functional contact form.
        ================================== */}

        <div className="grid min-w-0 gap-8 lg:grid-cols-[0.8fr_1.2fr]">

          {/* ==================================
              CONTACT INFORMATION CARDS
          ================================== */}

          <div className="min-w-0 space-y-5">

            {/* Email contact card */}

            <ContactCard
              icon="✉"
              title="Email"
              description="Drop me a line anytime."
              value="jbdigitalsolutions1@gmail.com"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=jbdigitalsolutions1@gmail.com"
            />

            {/* Location contact card */}

            <ContactCard
              icon="⌖"
              title="Location"
              description="Available for remote projects."
              value="United States EST"
            />

            {/* Social media contact card */}

            <ContactCard
              icon="↗"
              title="Social"
              description="Let's connect online."
              value="@yourusername"
            />

            {/* ==================================
                AVAILABILITY STATUS CARD

                Displays current availability
                and expected response time.
            ================================== */}

            <div className="contact-box-glow rounded-3xl border border-[#2DD4BF]/45 bg-[#0B2533]/70 p-6 shadow-[0_0_22px_rgba(45,212,191,0.12)] backdrop-blur-xl">

              <div className="flex items-center gap-4">

                {/* Animated availability indicator */}

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#10B981]/30 bg-[#10B981]/10">

                  <span className="h-3 w-3 animate-pulse rounded-full bg-[#10B981] shadow-[0_0_15px_rgba(16,185,129,0.8)]" />

                </div>

                {/* Availability information */}

                <div>

                  <p className="font-semibold text-[#F0FDFA]">

                    Currently available

                  </p>

                  <p className="mt-1 text-sm text-[#94A3B8]">

                    Usually responds within 24 - 48 hours

                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ==================================
              FUNCTIONAL CONTACT FORM

              Handles form validation,
              submission, and communication
              with the backend contact API.

              Existing email delivery logic
              remains inside ContactForm.
          ================================== */}

          <ContactForm />

        </div>

      </section>

    </main>

  );
}

// ==========================================
// REUSABLE CONTACT CARD COMPONENT
//
// Displays contact information with an
// optional clickable link.
//
// Reusing this component keeps the design
// consistent and reduces repeated code.
// ==========================================

function ContactCard({
  icon,
  title,
  description,
  value,
  href,
}: {
  icon: string;
  title: string;
  description: string;
  value: string;
  href?: string;
}) {
  return (

    <div className="contact-box-glow group rounded-3xl border border-[#0D9488]/55 bg-[#0B2533]/70 p-6 shadow-[0_0_22px_rgba(13,148,136,0.12),inset_0_0_14px_rgba(13,148,136,0.035)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#2DD4BF]/80 hover:bg-[#0B2533]/90 hover:shadow-[0_0_32px_rgba(45,212,191,0.2),0_20px_60px_rgba(13,148,136,0.18)]">

      <div className="flex items-start gap-4">

        {/* Contact card icon */}

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/10 text-xl text-[#2DD4BF] transition-all duration-300 group-hover:scale-110 group-hover:border-[#2DD4BF]/60 group-hover:shadow-[0_0_25px_rgba(45,212,191,0.15)]">

          {icon}

        </div>

        {/* Contact card information */}

        <div className="min-w-0">

          <h2 className="font-semibold text-[#F0FDFA]">

            {title}

          </h2>

          <p className="mt-1 text-sm text-[#94A3B8]">

            {description}

          </p>

          {/* ==================================
              OPTIONAL CLICKABLE LINK

              If a URL is provided, display
              the value as a clickable link.

              Otherwise, display plain text.
          ================================== */}

          {href ? (

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title}: ${value}`}
              className="mt-3 inline-block break-words text-sm font-medium text-[#2DD4BF] hover:underline focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2DD4BF]"
            >

              {value}

            </a>

          ) : (

            <p className="mt-3 break-words text-sm font-medium text-[#2DD4BF]">

              {value}

            </p>

          )}

        </div>

      </div>

    </div>

  );
}
