"use client";

import Image from "next/image";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";

import styles from "./DeveloperCard.module.css";

// ==========================================
// TECHNOLOGY DATA
//
// Stored outside the component so the array
// does not need to be recreated on renders.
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
// INTERACTION CONFIGURATION
//
// Adjust these values to customize the
// strength and smoothness of the 3D effect.
// ==========================================

const CONFIG = {
  // Maximum rotation in either direction.
  maxRotation: 10,

  // Higher values make the card respond faster.
  smoothing: 18,

  // Determines when the animation can stop.
  rotationThreshold: 0.02,

  // Determines when the light has settled.
  lightThreshold: 0.1,
};

// ==========================================
// INTERACTION DATA
// ==========================================

interface InteractionValues {
  rotateX: number;
  rotateY: number;
  lightX: number;
  lightY: number;
}

// Default resting position.

const DEFAULT_VALUES: InteractionValues = {
  rotateX: 0,
  rotateY: 0,
  lightX: 50,
  lightY: 50,
};

// ==========================================
// DEVELOPER IDENTITY COMPONENT
// ==========================================

export default function DeveloperCard() {

  // References to the HTML elements.

  const sceneRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // React state is only needed when the
  // visitor selects a different technology.

  const [activeTechnology, setActiveTechnology] =
    useState(technologies[0]);

  // ==========================================
  // ANIMATION REFERENCES
  //
  // useRef stores changing values without
  // triggering unnecessary React renders.
  // ==========================================

  const animationRef = useRef(0);

  const lastFrameRef = useRef(0);

  const isVisibleRef = useRef(false);

  const reducedMotionRef = useRef(false);

  const pointerEnabledRef = useRef(false);

  const currentRef = useRef<InteractionValues>({
    ...DEFAULT_VALUES,
  });

  const targetRef = useRef<InteractionValues>({
    ...DEFAULT_VALUES,
  });

  // ==========================================
  // STOP ANIMATION
  // ==========================================

  function stopAnimation() {

    cancelAnimationFrame(animationRef.current);

    animationRef.current = 0;

    lastFrameRef.current = 0;

  }

  // ==========================================
  // APPLY VISUAL VALUES
  //
  // Updates CSS directly instead of causing
  // React to render the entire card again.
  // ==========================================

  function applyValues(values: InteractionValues) {

    const card = cardRef.current;

    if (!card) return;

    card.style.setProperty(
      "--rotate-x",
      `${values.rotateX.toFixed(3)}deg`,
    );

    card.style.setProperty(
      "--rotate-y",
      `${values.rotateY.toFixed(3)}deg`,
    );

    card.style.setProperty(
      "--light-x",
      `${values.lightX.toFixed(2)}%`,
    );

    card.style.setProperty(
      "--light-y",
      `${values.lightY.toFixed(2)}%`,
    );

  }

  // ==========================================
  // RESET CARD IMMEDIATELY
  //
  // Used when the card leaves the viewport,
  // the browser tab becomes hidden, or
  // reduced motion is enabled.
  // ==========================================

  function resetImmediately() {

    stopAnimation();

    currentRef.current = {
      ...DEFAULT_VALUES,
    };

    targetRef.current = {
      ...DEFAULT_VALUES,
    };

    applyValues(currentRef.current);

    cardRef.current?.style.setProperty(
      "--light-opacity",
      "0",
    );

  }

  // ==========================================
  // SMOOTH ANIMATION LOOP
  //
  // Exponential interpolation creates smooth
  // movement without depending on refresh rate.
  //
  // Similar to the magnetic button optimization
  // we implemented in the Experimental Zone.
  // ==========================================

  function animate(timestamp: number) {

    animationRef.current = 0;

    // Do not animate when unnecessary.

    if (
      document.hidden ||
      !isVisibleRef.current ||
      reducedMotionRef.current
    ) {
      lastFrameRef.current = 0;
      return;
    }

    // Calculate elapsed time between frames.

    const delta = lastFrameRef.current
      ? Math.min(timestamp - lastFrameRef.current, 50)
      : 1000 / 60;

    lastFrameRef.current = timestamp;

    // Frame-independent smoothing.

    const smoothing =
      1 - Math.exp(
        -CONFIG.smoothing * delta / 1000,
      );

    const current = currentRef.current;

    const target = targetRef.current;

    // Gradually move toward the target rotation.

    current.rotateX +=
      (target.rotateX - current.rotateX) *
      smoothing;

    current.rotateY +=
      (target.rotateY - current.rotateY) *
      smoothing;

    // Gradually move the light reflection.

    current.lightX +=
      (target.lightX - current.lightX) *
      smoothing;

    current.lightY +=
      (target.lightY - current.lightY) *
      smoothing;

    // Check whether the card has reached
    // its intended resting position.

    const rotationSettled =
      Math.abs(
        target.rotateX - current.rotateX,
      ) < CONFIG.rotationThreshold &&
      Math.abs(
        target.rotateY - current.rotateY,
      ) < CONFIG.rotationThreshold;

    const lightSettled =
      Math.abs(
        target.lightX - current.lightX,
      ) < CONFIG.lightThreshold &&
      Math.abs(
        target.lightY - current.lightY,
      ) < CONFIG.lightThreshold;

    // Stop requesting frames once the card
    // has finished moving.

    if (rotationSettled && lightSettled) {

      currentRef.current = {
        ...target,
      };

      applyValues(currentRef.current);

      lastFrameRef.current = 0;

      return;

    }

    // Apply the interpolated visual values.

    applyValues(current);

    // Request another frame only while moving.

    animationRef.current =
      requestAnimationFrame(animate);

  }

  // ==========================================
  // START ANIMATION
  //
  // Prevents duplicate animation loops.
  // ==========================================

  function startAnimation() {

    if (
      animationRef.current ||
      reducedMotionRef.current ||
      !isVisibleRef.current ||
      document.hidden
    ) {
      return;
    }

    animationRef.current =
      requestAnimationFrame(animate);

  }

  // ==========================================
  // POINTER TRACKING
  // ==========================================

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {

    const container = containerRef.current;

    const card = cardRef.current;

    if (!container || !card) return;

    // Ignore touch interactions and devices
    // without a suitable hovering pointer.

    if (
      event.pointerType === "touch" ||
      !pointerEnabledRef.current ||
      reducedMotionRef.current ||
      !isVisibleRef.current ||
      document.hidden
    ) {
      return;
    }

    // Measure the stable outer container,
    // not the rotating card itself.

    const rect =
      container.getBoundingClientRect();

    if (
      rect.width <= 0 ||
      rect.height <= 0
    ) {
      return;
    }

    // Convert pointer coordinates into
    // percentages between zero and one.

    const percentX = Math.max(
      0,
      Math.min(
        1,
        (event.clientX - rect.left) /
          rect.width,
      ),
    );

    const percentY = Math.max(
      0,
      Math.min(
        1,
        (event.clientY - rect.top) /
          rect.height,
      ),
    );

    // Update the desired rotation.
    // The animation loop handles smoothing.

    targetRef.current.rotateY =
      (percentX - 0.5) *
      CONFIG.maxRotation * 2;

    targetRef.current.rotateX =
      (0.5 - percentY) *
      CONFIG.maxRotation * 2;

    // Update the desired reflection position.

    targetRef.current.lightX =
      percentX * 100;

    targetRef.current.lightY =
      percentY * 100;

    card.style.setProperty(
      "--light-opacity",
      "1",
    );

    startAnimation();

  }

  // ==========================================
  // POINTER LEAVE
  //
  // Smoothly returns the card to its
  // original position.
  // ==========================================

  function handlePointerLeave() {

    targetRef.current = {
      ...DEFAULT_VALUES,
    };

    cardRef.current?.style.setProperty(
      "--light-opacity",
      "0",
    );

    startAnimation();

  }

  // ==========================================
  // VISIBILITY AND ACCESSIBILITY MANAGEMENT
  // ==========================================

  useEffect(() => {

    const scene = sceneRef.current;

    const card = cardRef.current;

    if (!scene || !card) return;

    // Detect accessibility preferences once.

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    // Detect whether mouse-style interaction
    // is supported by the current device.

    const pointerQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    // ======================================
    // UPDATE ANIMATION PLAYBACK
    // ======================================

    function updatePlayback() {

      const shouldPause =
        document.hidden ||
        !isVisibleRef.current ||
        reducedMotionRef.current;

      scene?.style.setProperty(
        "--animation-state",
        shouldPause ? "paused" : "running",
      );

      if (shouldPause) {

        cancelAnimationFrame(
          animationRef.current,
        );

        animationRef.current = 0;

        lastFrameRef.current = 0;

        currentRef.current = {
          ...DEFAULT_VALUES,
        };

        targetRef.current = {
          ...DEFAULT_VALUES,
        };

        card?.style.setProperty(
          "--rotate-x",
          "0deg",
        );

        card?.style.setProperty(
          "--rotate-y",
          "0deg",
        );

        card?.style.setProperty(
          "--light-x",
          "50%",
        );

        card?.style.setProperty(
          "--light-y",
          "50%",
        );

        card?.style.setProperty(
          "--light-opacity",
          "0",
        );

      }

    }

    // ======================================
    // UPDATE DEVICE PREFERENCES
    // ======================================

    function updatePreferences() {

      reducedMotionRef.current =
        motionQuery.matches;

      pointerEnabledRef.current =
        pointerQuery.matches;

      if (!pointerEnabledRef.current) {

        cancelAnimationFrame(
          animationRef.current,
        );

        animationRef.current = 0;
        lastFrameRef.current = 0;

        currentRef.current = {
          ...DEFAULT_VALUES,
        };

        targetRef.current = {
          ...DEFAULT_VALUES,
        };

        card?.style.setProperty(
          "--rotate-x",
          "0deg",
        );

        card?.style.setProperty(
          "--rotate-y",
          "0deg",
        );

        card?.style.setProperty(
          "--light-x",
          "50%",
        );

        card?.style.setProperty(
          "--light-y",
          "50%",
        );

        card?.style.setProperty(
          "--light-opacity",
          "0",
        );

      }

      updatePlayback();

    }

    // ======================================
    // INTERSECTION OBSERVER
    //
    // Detects when the card enters or leaves
    // the visible portion of the screen.
    // ======================================

    const observer = new IntersectionObserver(
      ([entry]) => {

        isVisibleRef.current =
          entry.isIntersecting;

        updatePlayback();

      },
      {
        threshold: 0,
      },
    );

    observer.observe(scene);

    // Initialize device preferences.

    updatePreferences();

    // ======================================
    // EVENT LISTENERS
    // ======================================

    document.addEventListener(
      "visibilitychange",
      updatePlayback,
    );

    motionQuery.addEventListener(
      "change",
      updatePreferences,
    );

    pointerQuery.addEventListener(
      "change",
      updatePreferences,
    );

    // ======================================
    // CLEANUP
    //
    // Prevents animation loops and listeners
    // from surviving after navigation.
    // ======================================

    return () => {

      observer.disconnect();

      cancelAnimationFrame(
        animationRef.current,
      );

      animationRef.current = 0;

      lastFrameRef.current = 0;

      document.removeEventListener(
        "visibilitychange",
        updatePlayback,
      );

      motionQuery.removeEventListener(
        "change",
        updatePreferences,
      );

      pointerQuery.removeEventListener(
        "change",
        updatePreferences,
      );

    };

  }, []);

  // ==========================================
  // COMPONENT INTERFACE
  // ==========================================

  return (

    <div
      ref={sceneRef}
      className={styles.scene}
    >

      {/* Decorative background glow */}

      <div
        className={styles.sceneGlow}
        aria-hidden="true"
      />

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

        {/* Stable pointer tracking container */}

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

            {/* Decorative visual layers */}

            <div
              className={styles.cardSurface}
              aria-hidden="true"
            />

            <div
              className={styles.cardGrid}
              aria-hidden="true"
            />

            <div
              className={styles.reflection}
              aria-hidden="true"
            />

            {/* Decorative card corners */}

            <span
              className={styles.cornerTopLeft}
              aria-hidden="true"
            />

            <span
              className={styles.cornerTopRight}
              aria-hidden="true"
            />

            <span
              className={styles.cornerBottomLeft}
              aria-hidden="true"
            />

            <span
              className={styles.cornerBottomRight}
              aria-hidden="true"
            />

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

                <span
                  className={styles.statusDot}
                  aria-hidden="true"
                />

                ONLINE

              </div>

            </header>

            {/* ==================================
                PERSONAL BRANDING
                ================================== */}

            <div className={styles.identity}>

              <div className={styles.logoContainer}>

                <div
                  className={styles.logoRing}
                  aria-hidden="true"
                />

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
                    className={`
                      ${styles.technologyButton}
                      ${
                        activeTechnology.name ===
                        technology.name
                          ? styles.activeTechnology
                          : ""
                      }
                    `}
                    onClick={() =>
                      setActiveTechnology(technology)
                    }
                  >

                    {technology.name}

                  </button>

                ))}

              </div>

              {/* Announces technology changes
                  to assistive technologies. */}

              <div
                className={styles.technologyDetails}
                aria-live="polite"
                aria-atomic="true"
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

              <span>
                BUILD. LEARN. EVOLVE.
              </span>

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
