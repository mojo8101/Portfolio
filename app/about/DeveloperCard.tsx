"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type PointerEvent,
} from "react";

import styles from "./DeveloperCard.module.css";

// ==========================================
// TECHNOLOGY DATA
// Add or remove technologies from this array.
// ==========================================

const technologies = [
  {
    name: "Next.js",
    category: "Full-Stack Framework",
    description:
      "Building responsive web applications and server-side functionality.",
  },
  {
    name: "React",
    category: "Frontend Library",
    description:
      "Creating interactive interfaces and reusable components.",
  },
  {
    name: "TypeScript",
    category: "Programming Language",
    description:
      "Writing structured, maintainable, and type-safe applications.",
  },
  {
    name: "CSS",
    category: "Interface Design",
    description:
      "Creating responsive layouts, animations, and immersive visual experiences.",
  },
];

// ==========================================
// DEVELOPER IDENTITY COMPONENT
// ==========================================

export default function DeveloperCard() {
  // Access the card and its outer container.
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Stores the currently selected technology.
  const [activeTechnology, setActiveTechnology] =
    useState(technologies[0]);

  // ==========================================
  // INTERACTIVE 3D ROTATION
  // ==========================================

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    const container = containerRef.current;
    const card = cardRef.current;

    if (!container || !card) return;

    // Disable mouse-based rotation on touchscreens.
    if (event.pointerType === "touch") return;

    // Respect accessibility preferences.
    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      return;
    }

    // Get the position and dimensions of the container.
    const rect = container.getBoundingClientRect();

    // Calculate the mouse position inside the container.
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    // Convert mouse position into percentages.
    const percentX = mouseX / rect.width;
    const percentY = mouseY / rect.height;

    // Calculate the amount of rotation.
    // Increase 20 for a stronger 3D effect.
    const rotateY = (percentX - 0.5) * 20;
    const rotateX = (0.5 - percentY) * 20;

    // Send rotation values to CSS.
    card.style.setProperty(
      "--rotate-x",
      `${rotateX}deg`,
    );

    card.style.setProperty(
      "--rotate-y",
      `${rotateY}deg`,
    );

    // Update the position of the light reflection.
    card.style.setProperty(
      "--light-x",
      `${percentX * 100}%`,
    );

    card.style.setProperty(
      "--light-y",
      `${percentY * 100}%`,
    );

    card.style.setProperty("--light-opacity", "1");
  }

  // ==========================================
  // RESET CARD POSITION
  // ==========================================

  function handlePointerLeave() {
    const card = cardRef.current;

    if (!card) return;

    // Smoothly return the card to its original position.
    card.style.setProperty("--rotate-x", "0deg");
    card.style.setProperty("--rotate-y", "0deg");
    card.style.setProperty("--light-x", "50%");
    card.style.setProperty("--light-y", "50%");
    card.style.setProperty("--light-opacity", "0");
  }

  return (
    <div className={styles.scene}>

      {/* Decorative background glow */}
      <div className={styles.sceneGlow} />

      {/* Decorative orbital rings */}
      <div
        className={styles.orbitOne}
        aria-hidden="true"
      />

      <div
        className={styles.orbitTwo}
        aria-hidden="true"
      />

      {/* Floating animation container */}
      <div className={styles.floating}>

        {/* Pointer tracking container */}
        <div
          ref={containerRef}
          className={styles.cardContainer}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onPointerCancel={handlePointerLeave}
        >

          {/* Main interactive card */}
          <div
            ref={cardRef}
            className={styles.card}
          >

            {/* Decorative card layers */}
            <div className={styles.cardSurface} />
            <div className={styles.cardGrid} />
            <div className={styles.reflection} />

            {/* Corner decorations */}
            <span className={styles.cornerTopLeft} />
            <span className={styles.cornerTopRight} />
            <span className={styles.cornerBottomLeft} />
            <span className={styles.cornerBottomRight} />

            {/* ==================================
                CARD HEADER
                ================================== */}

            <header className={styles.cardHeader}>

              <div>
                <p className={styles.smallLabel}>
                  DIGITAL IDENTITY
                </p>

                <p className={styles.cardNumber}>
                  ID // JB-001
                </p>
              </div>

              <div className={styles.onlineStatus}>
                <span className={styles.statusDot} />
                ONLINE
              </div>

            </header>

            {/* ==================================
                PERSONAL BRANDING
                ================================== */}

            <div className={styles.identity}>

              <div className={styles.logoContainer}>

                <div className={styles.logoRing} />

                <Image
                  src="/images/logo.svg"
                  alt="JB logo"
                  width={120}
                  height={70}
                  className={styles.logoImage}
                />

              </div>

              <p className={styles.identityLabel}>
                DEVELOPER PROFILE
              </p>

              <h2 className={styles.name}>
                Joseph Beardsley
              </h2>

              <p className={styles.role}>
                Aspiring Full-Stack Developer
              </p>

            </div>

            {/* ==================================
                INTERACTIVE TECHNOLOGY BADGES
                ================================== */}

            <div className={styles.technologySection}>

              <p className={styles.smallLabel}>
                ACTIVE TECHNOLOGIES
              </p>

              <div className={styles.technologyList}>

                {technologies.map((technology) => (
                  <button
                    key={technology.name}
                    type="button"
                    aria-pressed={
                      activeTechnology.name ===
                      technology.name
                    }
                    className={`${styles.technologyButton} ${
                      activeTechnology.name ===
                      technology.name
                        ? styles.activeTechnology
                        : ""
                    }`}
                    onClick={() =>
                      setActiveTechnology(technology)
                    }
                  >
                    {technology.name}
                  </button>
                ))}

              </div>

              {/* Updates whenever a technology is selected */}
              <div
                className={styles.technologyDetails}
                aria-live="polite"
              >

                <p className={styles.technologyCategory}>
                  {activeTechnology.category}
                </p>

                <p className={styles.technologyDescription}>
                  {activeTechnology.description}
                </p>

              </div>

            </div>

            {/* ==================================
                CARD FOOTER
                ================================== */}

            <footer className={styles.cardFooter}>

              <span>BUILD. LEARN. EVOLVE.</span>

              <div
                className={styles.barcode}
                aria-hidden="true"
              />

            </footer>

          </div>

        </div>

      </div>

      {/* Decorative caption beneath the card */}
      <p className={styles.sceneCaption}>
        <span>01</span> / INTERACTIVE IDENTITY
      </p>

    </div>
  );
}
