"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./FinalConnection.module.css";

// ==========================================
// PHASE 07 — THE FINAL CONNECTION
//
// Features:
// - Animated digital signal core
// - Interactive orbital rings
// - Dynamic connection status
// - JB logo integration
// - Contact page navigation
// - Configurable social links
// - Mobile responsiveness
// - Keyboard accessibility
// ==========================================


// ==========================================
// SOCIAL LINKS
//
// Replace the empty strings with your
// actual profile URLs when they are ready.
//
// Empty links will not be displayed.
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


// ==========================================
// SIGNAL BARS
//
// Each number controls the height of an
// individual decorative signal bar.
// ==========================================

const signalBars = [
  8, 14, 22, 12, 28, 36, 20, 42, 28,
  48, 36, 24, 42, 20, 32, 16, 24, 12, 8,
];


// ==========================================
// MAIN COMPONENT
// ==========================================

export default function FinalConnection() {

  // Tracks mouse interaction with the contact button.
  const [isHovered, setIsHovered] = useState(false);

  // Tracks keyboard interaction.
  const [isFocused, setIsFocused] = useState(false);

  // Tracks touch and pointer interaction.
  const [isPressed, setIsPressed] = useState(false);

  // Tracks when the contact link is activated.
  const [isConnecting, setIsConnecting] = useState(false);


  // The core activates when any interaction occurs.
  const isActive =
    isHovered ||
    isFocused ||
    isPressed ||
    isConnecting;


  // ==========================================
  // DYNAMIC CONNECTION STATUS
  // ==========================================

  const connectionStatus = isConnecting
    ? "CONNECTION INITIATED"
    : isActive
      ? "ESTABLISHING CONNECTION"
      : "AWAITING CONNECTION";


  // ==========================================
  // SECTION INTERFACE
  // ==========================================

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
            <span className={styles.labelLine} />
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
            ================================== */}

        <div
          className={`
            ${styles.connectionPanel}
            ${isActive ? styles.activePanel : ""}
            ${isConnecting ? styles.connectingPanel : ""}
          `}
        >

          {/* Interface status bar */}

          <div className={styles.panelHeader}>

            <div className={styles.systemStatus}>
              <span className={styles.statusDot} />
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

            <div className={styles.visualSection}>

              {/* Decorative interface coordinates */}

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

                <div className={styles.crosshairHorizontal} />

                <div className={styles.crosshairVertical} />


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

                  <div className={styles.sphereReflection} />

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

                <span className={styles.markerTop}>N</span>

                <span className={styles.markerRight}>E</span>

                <span className={styles.markerBottom}>S</span>

                <span className={styles.markerLeft}>W</span>

              </div>


              {/* ==============================
                  SIGNAL STATUS
                  ============================== */}

              <div className={styles.signalStatus}>

                <div className={styles.signalLabel}>

                  <span className={styles.statusDot} />

                  {connectionStatus}

                </div>


                {/* Animated decorative signal bars */}

                <div
                  className={styles.signalBars}
                  aria-hidden="true"
                >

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

            <div className={styles.contentSection}>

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

                <span className={styles.availabilityDot} />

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

                  Next.js Link provides internal
                  navigation to the contact page.
                  ============================== */}

              <Link
                href="/contact"
                className={styles.contactButton}

                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}

                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}

                onPointerDown={() => setIsPressed(true)}
                onPointerUp={() => setIsPressed(false)}
                onPointerLeave={() => setIsPressed(false)}
                onPointerCancel={() => setIsPressed(false)}

                onClick={() => setIsConnecting(true)}
              >

                <span className={styles.buttonIcon}>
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

                  Only displays links that have
                  been given an actual URL.
                  ============================== */}

              {socialLinks.some((social) => social.href) && (

                <div className={styles.socialSection}>

                  <span className={styles.socialHeading}>
                    ALTERNATIVE CONNECTION PATHWAYS
                  </span>

                  <div className={styles.socialGrid}>

                    {socialLinks
                      .filter((social) => social.href)
                      .map((social) => (

                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.socialLink}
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
              <span className={styles.statusDot} />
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

          <div className={styles.signatureDivider}>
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
              alt="JB"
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
