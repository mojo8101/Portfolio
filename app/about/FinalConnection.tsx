"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import styles from "./FinalConnection.module.css";

// ==========================================
// PHASE 08.8 — FINAL CONNECTION
//
// Optimized communication interface.
//
// Features:
// - Viewport-controlled animations
// - Browser visibility detection
// - CSS-driven interaction effects
// - Reduced mobile animation workload
// - Accessible contact navigation
// - Configurable social links
// - Responsive Digital Nexus design
// ==========================================


// ==========================================
// SOCIAL LINKS
//
// Add your LinkedIn URL when it is ready.
//
// Empty URLs are automatically excluded.
// ==========================================

const socialLinks = [
  {
    name: "GitHub",
    label: "01 / SOURCE CODE",
    href: "https://github.com/mojo8101",
  },
  {
    name: "LinkedIn",
    label: "02 / PROFESSIONAL NETWORK",
    href: "",
  },
];

// Filter the links outside the component.
//
// This prevents unnecessary filtering
// whenever the component renders.

const availableSocialLinks = socialLinks.filter(
  (social) => social.href.trim() !== "",
);


// ==========================================
// SIGNAL BAR CONFIGURATION
//
// Each number determines the height
// of an individual decorative signal bar.
//
// Desktop displays all 19 bars.
// Mobile displays 10 using CSS.
// ==========================================

const signalBars = [
  8, 14, 22, 12, 28, 36, 20, 42, 28,
  48, 36, 24, 42, 20, 32, 16, 24, 12, 8,
];


// ==========================================
// MAIN COMPONENT
// ==========================================

export default function FinalConnection() {
  // References allow us to update animation
  // settings directly without React state.

  const panelRef = useRef<HTMLDivElement>(null);

  const visualRef = useRef<HTMLDivElement>(null);

  const contentRef = useRef<HTMLDivElement>(null);


  // ========================================
  // AUTOMATIC ANIMATION MANAGEMENT
  //
  // Animations only run when:
  //
  // 1. Their associated area is visible.
  // 2. The browser tab is active.
  // 3. Reduced motion is not enabled.
  //
  // Separate visibility observers allow
  // the radar to pause independently from
  // the contact content on mobile.
  // ========================================

  useEffect(() => {
    const panel = panelRef.current;
    const visual = visualRef.current;
    const content = contentRef.current;

    if (!panel || !visual || !content) return;

    let panelVisible = false;
    let visualVisible = false;
    let contentVisible = false;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );


    // ======================================
    // UPDATE CSS ANIMATION VARIABLES
    //
    // Updating CSS variables directly avoids
    // unnecessary React component renders.
    // ======================================

    function updatePlayback() {
      const motionAllowed =
        !document.hidden &&
        !motionQuery.matches;

      panel?.style.setProperty(
        "--connection-animation-state",
        motionAllowed && panelVisible
          ? "running"
          : "paused",
      );

      visual?.style.setProperty(
        "--visual-animation-state",
        motionAllowed && visualVisible
          ? "running"
          : "paused",
      );

      content?.style.setProperty(
        "--content-animation-state",
        motionAllowed && contentVisible
          ? "running"
          : "paused",
      );
    }


    // ======================================
    // INTERSECTION OBSERVER
    //
    // Detects whether each individual
    // interface area is inside the viewport.
    // ======================================

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.target === panel) {
                  panelVisible =
                    entry.isIntersecting;
                }

                if (entry.target === visual) {
                  visualVisible =
                    entry.isIntersecting;
                }

                if (entry.target === content) {
                  contentVisible =
                    entry.isIntersecting;
                }
              });

              updatePlayback();
            },
            {
              threshold: 0,
            },
          )
        : null;


    // Observe each interface area separately.

    if (observer) {
      observer.observe(panel);
      observer.observe(visual);
      observer.observe(content);
    } else {
      // Fallback for browsers without
      // IntersectionObserver support.

      panelVisible = true;
      visualVisible = true;
      contentVisible = true;
    }


    // Detect when the visitor switches tabs.

    document.addEventListener(
      "visibilitychange",
      updatePlayback,
    );


    // Detect changes to system animation
    // accessibility preferences.

    motionQuery.addEventListener(
      "change",
      updatePlayback,
    );


    // Establish the initial animation state.

    updatePlayback();


    // ======================================
    // CLEANUP
    //
    // Prevents observers and event listeners
    // from remaining active after navigation.
    // ======================================

    return () => {
      observer?.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updatePlayback,
      );

      motionQuery.removeEventListener(
        "change",
        updatePlayback,
      );
    };
  }, []);


  // ========================================
  // SECTION INTERFACE
  // ========================================

  return (
    <section
      id="connection"
      className={styles.section}
      aria-labelledby="connection-heading"
    >
      <div className={styles.container}>

        {/* ==================================
            SECTION HEADING
            ================================== */}

        <header className={styles.heading}>

          <div className={styles.sectionLabel}>
            <span
              className={styles.labelLine}
              aria-hidden="true"
            />

            06 / ESTABLISH A CONNECTION
          </div>

          <h2 id="connection-heading">
            Great Things Begin
            <br />
            With a <span>Connection.</span>
          </h2>

          <p>
            Every great project starts somewhere.
            Every opportunity begins with a conversation.
          </p>

        </header>


        {/* ==================================
            MAIN COMMUNICATION INTERFACE

            CSS :has() detects interaction with
            the contact button.

            No React state is needed for hover,
            focus, or pressed effects.
            ================================== */}

        <div
          ref={panelRef}
          className={styles.connectionPanel}
        >

          {/* Interface status bar */}

          <div className={styles.panelHeader}>

            <div className={styles.systemStatus}>
              <span
                className={styles.statusDot}
                aria-hidden="true"
              />

              CONNECTION INTERFACE
            </div>

            <span className={styles.systemId}>
              SYSTEM / ONLINE
            </span>

          </div>


          {/* ==================================
              TWO COLUMN INTERFACE
              ================================== */}

          <div className={styles.panelBody}>

            {/* ==============================
                LEFT — DIGITAL SIGNAL CORE
                ============================== */}

            <div
              ref={visualRef}
              className={styles.visualSection}
            >

              {/* Decorative coordinates */}

              <div
                className={styles.visualMetadata}
                aria-hidden="true"
              >
                <span>NODE / JB-007</span>
                <span>FREQ / 01.00</span>
              </div>


              {/* ==============================
                  SIGNAL CORE
                  ============================== */}

              <div
                className={styles.coreStage}
                aria-hidden="true"
              >

                {/* Background illumination */}

                <div className={styles.coreGlow} />


                {/* Decorative radar grid */}

                <div className={styles.radarGrid} />


                {/* Crosshair lines */}

                <div
                  className={styles.crosshairHorizontal}
                />

                <div
                  className={styles.crosshairVertical}
                />


                {/* Expanding signal pulses */}

                <div className={styles.signalPulse} />

                <div className={styles.signalPulseTwo} />

                <div className={styles.signalPulseThree} />


                {/* Outer dashed ring */}

                <div className={styles.outerRing} />


                {/* Rotating orbital rings */}

                <div className={styles.orbitOne}>
                  <span className={styles.orbitNode} />
                </div>

                <div className={styles.orbitTwo}>
                  <span className={styles.orbitNode} />
                </div>

                <div className={styles.orbitThree}>
                  <span className={styles.orbitNode} />
                </div>


                {/* Inner stationary ring */}

                <div className={styles.innerRing} />


                {/* ==========================
                    CENTRAL JB CORE
                    ========================== */}

                <div className={styles.coreSphere}>

                  <div
                    className={styles.sphereReflection}
                  />

                  <div className={styles.logoWrapper}>

                    <Image
                      src="/images/logo.svg"
                      alt=""
                      width={100}
                      height={100}
                      className={styles.logo}
                    />

                  </div>

                </div>


                {/* Decorative radar markers */}

                <span className={styles.markerTop}>
                  N
                </span>

                <span className={styles.markerRight}>
                  E
                </span>

                <span className={styles.markerBottom}>
                  S
                </span>

                <span className={styles.markerLeft}>
                  W
                </span>

              </div>


              {/* ==============================
                  SIGNAL STATUS

                  CSS controls which status is
                  displayed during interaction.

                  These messages are decorative
                  rather than actual network
                  connection notifications.
                  ============================== */}

              <div
                className={styles.signalStatus}
                aria-hidden="true"
              >

                <div className={styles.signalLabel}>

                  <span className={styles.statusDot} />

                  <div className={styles.statusText}>

                    <span className={styles.idleStatus}>
                      AWAITING CONNECTION
                    </span>

                    <span className={styles.activeStatus}>
                      ESTABLISHING CONNECTION
                    </span>

                    <span
                      className={styles.connectingStatus}
                    >
                      CONNECTION INITIATED
                    </span>

                  </div>

                </div>


                {/* Animated decorative signal bars */}

                <div className={styles.signalBars}>

                  {signalBars.map((height, index) => (
                    <span
                      key={index}
                      className={styles.signalBar}
                      style={{
                        height: `${height}px`,
                        animationDelay: `${index * 0.07}s`,
                      }}
                    />
                  ))}

                </div>

                <span className={styles.signalCaption}>
                  DIGITAL SIGNAL / ACTIVE
                </span>

              </div>

            </div>


            {/* ==============================
                RIGHT — CONNECTION CONTENT
                ============================== */}

            <div
              ref={contentRef}
              className={styles.contentSection}
            >

              <div className={styles.contentLabel}>
                THE NEXT CHAPTER
              </div>

              <h3>
                Let&apos;s Build Something{" "}
                <span>Meaningful.</span>
              </h3>

              <div className={styles.description}>

                <p>
                  I&apos;m constantly learning, building,
                  and exploring what&apos;s possible.
                </p>

                <p>
                  Whether it&apos;s a new opportunity,
                  a collaborative project, or simply
                  a conversation about technology,
                  I&apos;d love to connect.
                </p>

              </div>


              {/* ==============================
                  PROFESSIONAL AVAILABILITY
                  ============================== */}

              <div className={styles.availability}>

                <span
                  className={styles.availabilityDot}
                  aria-hidden="true"
                />

                <div>

                  <strong>
                    Open to Opportunities
                  </strong>

                  <span>
                    Collaboration · Development · Growth
                  </span>

                </div>

              </div>


              {/* ==============================
                  PRIMARY CONTACT BUTTON

                  Next.js Link handles navigation.

                  CSS handles hover, keyboard,
                  and touch interaction effects.

                  Navigation is never delayed
                  for decorative animations.
                  ============================== */}

              <Link
                href="/contact"
                className={styles.contactButton}
              >

                <span
                  className={styles.buttonIcon}
                  aria-hidden="true"
                >
                  ◎
                </span>

                <span className={styles.buttonText}>

                  <strong>
                    Establish Connection
                  </strong>

                  <small>
                    INITIATE CONTACT
                  </small>

                </span>

                <span
                  className={styles.buttonArrow}
                  aria-hidden="true"
                >
                  →
                </span>

              </Link>


              {/* ==============================
                  SOCIAL CONNECTIONS

                  Only configured links appear.
                  ============================== */}

              {availableSocialLinks.length > 0 && (

                <div className={styles.socialSection}>

                  <span className={styles.socialHeading}>
                    ALTERNATIVE CONNECTION PATHWAYS
                  </span>

                  <div className={styles.socialGrid}>

                    {availableSocialLinks.map((social) => (

                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialLink}
                        aria-label={`${social.name} — opens in a new tab`}
                      >

                        <div>

                          <small>{social.label}</small>

                          <strong>{social.name}</strong>

                        </div>

                        <span aria-hidden="true">
                          ↗
                        </span>

                      </a>

                    ))}

                  </div>

                </div>

              )}

            </div>

          </div>


          {/* ==================================
              INTERFACE FOOTER
              ================================== */}

          <div className={styles.panelFooter}>

            <div className={styles.footerStatus}>
              <span
                className={styles.statusDot}
                aria-hidden="true"
              />

              CONNECTION READY
            </div>

            <span className={styles.footerCenter}>
              COMMUNICATION INTERFACE
            </span>

            <span className={styles.footerId}>
              JB / 007
            </span>

          </div>

        </div>


        {/* ==================================
            FINAL PERSONAL SIGNATURE
            ================================== */}

        <div className={styles.signature}>

          <div
            className={styles.signatureDivider}
            aria-hidden="true"
          >
            <span />
            <span className={styles.dividerDiamond} />
            <span />
          </div>

          <p>
            DESIGNED WITH PURPOSE.
          </p>

          <p>
            BUILT WITH <span>CURIOSITY.</span>
          </p>

          <div className={styles.signatureLogo}>

            <Image
              src="/images/logo.svg"
              alt=""
              width={56}
              height={56}
            />

          </div>

          <span className={styles.signatureName}>
            JOSEPH BEARDSLEY
          </span>

          <span className={styles.signatureCaption}>
            ALWAYS LEARNING. ALWAYS BUILDING.
          </span>

          <span className={styles.endLabel}>
            END OF TRANSMISSION
          </span>

        </div>

      </div>

    </section>
  );
}