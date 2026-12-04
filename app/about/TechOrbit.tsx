"use client";

import {
  useState,
  useEffect,
  useRef,
  type CSSProperties,
} from "react";

import Image from "next/image";

import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiGit,
  SiGithub,
  SiVercel,
} from "react-icons/si";

import {
  FiCode,
  FiPause,
  FiPlay,
  FiRefreshCw,
  FiServer,
  FiTool,
} from "react-icons/fi";

import type { IconType } from "react-icons";

import styles from "./TechOrbit.module.css";

// ==========================================
// TYPESCRIPT TYPES
// Defines the structure of each technology
// and orbital system.
// ==========================================

type Technology = {
  id: string;
  name: string;
  category: string;
  color: string;
  icon: IconType;
  description: string;
  applications: string[];
  status: string;
};

type Orbit = {
  id: string;
  label: string;
  duration: number;
  direction: "normal" | "reverse";
  technologies: Technology[];
};

// ==========================================
// TECHNOLOGY DATA
// Stored outside the component so React
// does not recreate this data on every render.
// ==========================================

const orbits: Orbit[] = [
  {
    id: "frontend",
    label: "Frontend",
    duration: 35,
    direction: "normal",

    technologies: [
      {
        id: "react",
        name: "React",
        category: "Frontend Library",
        color: "#61DAFB",
        icon: SiReact,
        description:
          "Creating reusable components and interactive user interfaces through state-driven development.",
        applications: [
          "Reusable components",
          "Interactive interfaces",
          "State management",
        ],
        status: "Building with",
      },

      {
        id: "html",
        name: "HTML",
        category: "Markup Language",
        color: "#E34F26",
        icon: SiHtml5,
        description:
          "Structuring accessible and meaningful content for modern web applications.",
        applications: [
          "Semantic markup",
          "Accessibility",
          "Page structure",
        ],
        status: "Building with",
      },

      {
        id: "css",
        name: "CSS",
        category: "Interface Styling",
        color: "#38BDF8",
        icon: SiCss,
        description:
          "Designing responsive layouts, interactive animations, and immersive visual experiences.",
        applications: [
          "Responsive design",
          "3D transformations",
          "Custom animations",
        ],
        status: "Building with",
      },

      {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "CSS Framework",
        color: "#06B6D4",
        icon: SiTailwindcss,
        description:
          "Building responsive and maintainable interfaces using utility-based styling.",
        applications: [
          "Responsive layouts",
          "Utility classes",
          "Design consistency",
        ],
        status: "Building with",
      },
    ],
  },

  {
    id: "development",
    label: "Application Development",
    duration: 48,
    direction: "reverse",

    technologies: [
      {
        id: "nextjs",
        name: "Next.js",
        category: "Full-Stack Framework",
        color: "#F8FAFC",
        icon: SiNextdotjs,
        description:
          "Building modern web applications with the App Router, server components, client components, and API routes.",
        applications: [
          "App Router",
          "API routes",
          "Server rendering",
        ],
        status: "Building with",
      },

      {
        id: "typescript",
        name: "TypeScript",
        category: "Programming Language",
        color: "#3178C6",
        icon: SiTypescript,
        description:
          "Creating structured and maintainable applications using static typing and reusable interfaces.",
        applications: [
          "Type safety",
          "Component interfaces",
          "Application logic",
        ],
        status: "Building with",
      },

      {
        id: "javascript",
        name: "JavaScript",
        category: "Programming Language",
        color: "#F7DF1E",
        icon: SiJavascript,
        description:
          "Developing interactive functionality, handling browser events, and connecting applications to external services.",
        applications: [
          "Event handling",
          "Asynchronous functions",
          "Interactive features",
        ],
        status: "Building with",
      },

      {
        id: "node",
        name: "Node.js",
        category: "JavaScript Runtime",
        color: "#5FA04E",
        icon: SiNodedotjs,
        description:
          "Exploring server-side JavaScript and the backend systems that support full-stack applications.",
        applications: [
          "Server-side logic",
          "Backend development",
          "API integration",
        ],
        status: "Currently learning",
      },
    ],
  },

  {
    id: "tools",
    label: "Development Tools",
    duration: 65,
    direction: "normal",

    technologies: [
      {
        id: "git",
        name: "Git",
        category: "Version Control",
        color: "#F05032",
        icon: SiGit,
        description:
          "Tracking code changes and maintaining organized development workflows.",
        applications: [
          "Version control",
          "Change tracking",
          "Repository management",
        ],
        status: "Building with",
      },

      {
        id: "github",
        name: "GitHub",
        category: "Development Platform",
        color: "#F8FAFC",
        icon: SiGithub,
        description:
          "Managing project repositories and connecting development workflows to deployment platforms.",
        applications: [
          "Code repositories",
          "Project management",
          "Deployment workflows",
        ],
        status: "Building with",
      },

      {
        id: "vercel",
        name: "Vercel",
        category: "Deployment Platform",
        color: "#F8FAFC",
        icon: SiVercel,
        description:
          "Deploying modern web applications and managing production websites.",
        applications: [
          "Production deployment",
          "Custom domains",
          "Continuous deployment",
        ],
        status: "Building with",
      },
    ],
  },
];

// ==========================================
// COMBINED TECHNOLOGY DATA
// Used by the quick selector and statistics.
// ==========================================

const allTechnologies = orbits.flatMap(
  (orbit) => orbit.technologies,
);

// Default technology displayed on page load.

const defaultTechnology =
  orbits[1].technologies[0];

// ==========================================
// MAIN TECHNOLOGY ECOSYSTEM COMPONENT
// ==========================================

export default function TechOrbit() {
  // Reference to the animated orbital area.

  const universeRef =
    useRef<HTMLDivElement>(null);

  // Currently selected technology.

  const [selected, setSelected] =
    useState<Technology>(defaultTechnology);

  // Manual pause and resume control.

  const [paused, setPaused] = useState(false);

  // Separate mouse and keyboard interaction.
  // This prevents one interaction from
  // accidentally overriding the other.

  const [hovered, setHovered] = useState(false);

  const [focused, setFocused] = useState(false);

  // Determines whether the orbital system
  // is currently visible on the screen.

  const [visible, setVisible] = useState(false);

  // Determines whether the browser tab is active.

  const [tabVisible, setTabVisible] =
    useState(true);

  // Accessibility preference.

  const [reducedMotion, setReducedMotion] =
    useState(false);

  // Orbital animation speed.

  const [speed, setSpeed] = useState(1);

  // Changing this key restarts the orbital
  // animations from their original positions.

  const [resetKey, setResetKey] = useState(0);

  // ==========================================
  // PERFORMANCE OPTIMIZATION
  // VISIBILITY AND ACCESSIBILITY MONITORING
  // ==========================================

  useEffect(() => {
    const element = universeRef.current;

    if (!element) return;

    // Detect whether the visitor prefers
    // reduced animations.

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function updateMotion() {
      setReducedMotion(motionQuery.matches);
    }

    // Detect whether the browser tab
    // is currently visible.

    function updateTabVisibility() {
      setTabVisible(!document.hidden);
    }

    // Set the initial browser preferences.

    updateMotion();
    updateTabVisibility();

    // Listen for changes to those preferences.

    motionQuery.addEventListener(
      "change",
      updateMotion,
    );

    document.addEventListener(
      "visibilitychange",
      updateTabVisibility,
    );

    // ======================================
    // INTERSECTION OBSERVER
    //
    // Automatically detects whether the
    // orbital visualization is on-screen.
    //
    // This avoids running animations while
    // visitors explore other sections.
    // ======================================

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              setVisible(entry.isIntersecting);
            },
            {
              threshold: 0,
            },
          )
        : null;

    if (observer) {
      observer.observe(element);
    } else {
      // Fallback for unsupported browsers.

      setVisible(true);
    }

    // ======================================
    // CLEANUP
    //
    // Removes observers and event listeners
    // when navigating away from the page.
    // ======================================

    return () => {
      observer?.disconnect();

      motionQuery.removeEventListener(
        "change",
        updateMotion,
      );

      document.removeEventListener(
        "visibilitychange",
        updateTabVisibility,
      );
    };
  }, []);

  // ==========================================
  // CENTRAL ANIMATION STATE
  //
  // Every continuous orbital animation uses
  // this combined pause state.
  // ==========================================

  const isPaused =
    paused ||
    hovered ||
    focused ||
    !visible ||
    !tabVisible ||
    reducedMotion;

  // Pass the animation state to CSS.

  const animationState = isPaused
    ? "paused"
    : "running";

  // The selected technology's icon.

  const SelectedIcon = selected.icon;

  // ==========================================
  // TECHNOLOGY SELECTION
  // ==========================================

  function selectTechnology(
    technology: Technology,
  ) {
    setSelected(technology);

    // Pause the orbital system so visitors
    // can comfortably read the information.

    setPaused(true);
  }

  // ==========================================
  // RESET ORBITAL SYSTEM
  // ==========================================

  function resetSystem() {
    setSpeed(1);

    setPaused(false);

    setSelected(defaultTechnology);

    // Recreate the orbital rings to restart
    // their CSS animations.

    setResetKey((previous) => previous + 1);
  }

  return (
    <section
      id="workspace"
      className={styles.section}
      aria-labelledby="ecosystem-heading"
    >
      <div className={styles.container}>

        {/* ==================================
            SECTION INTRODUCTION
            ================================== */}

        <header className={styles.sectionHeader}>

          <div className={styles.sectionLabel}>

            <span
              className={styles.labelLine}
              aria-hidden="true"
            />

            02 / TECHNOLOGY ECOSYSTEM

          </div>

          <h2
            id="ecosystem-heading"
            className={styles.heading}
          >
            My Digital{" "}
            <span>Universe.</span>
          </h2>

          <p className={styles.description}>
            An evolving ecosystem of technologies,
            frameworks, and tools that power my
            development journey.
          </p>

        </header>

        {/* ==================================
            MAIN WORKSPACE
            ================================== */}

        <div className={styles.workspace}>

          {/* LEFT SIDE — ORBITAL VISUALIZATION */}

          <div className={styles.orbitPanel}>

            <div className={styles.panelHeader}>

              <div>

                <p className={styles.smallLabel}>
                  TECHNOLOGY NETWORK
                </p>

                <p className={styles.panelSubtitle}>
                  INTERACTIVE ORBITAL SYSTEM
                </p>

              </div>

              {/* Displays the current system state */}

              <div className={styles.systemStatus}>

                <span
                  aria-hidden="true"
                  className={
                    isPaused
                      ? styles.pausedDot
                      : styles.activeDot
                  }
                />

                {reducedMotion
                  ? "STATIC"
                  : isPaused
                    ? "PAUSED"
                    : "ACTIVE"}

              </div>

            </div>

            {/* ==================================
                ORBITAL SYSTEM
                ================================== */}

            <div
              ref={universeRef}
              className={styles.universe}
              style={
                {
                  "--play-state": animationState,
                } as CSSProperties
              }

              // Pause when a desktop mouse
              // enters the orbital visualization.

              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setHovered(true);
                }
              }}

              onPointerLeave={() =>
                setHovered(false)
              }

              onPointerCancel={() =>
                setHovered(false)
              }

              // Pause during keyboard navigation.

              onFocusCapture={() =>
                setFocused(true)
              }

              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setFocused(false);
                }
              }}
            >

              {/* Decorative background elements */}

              <div
                className={styles.universeGlow}
                aria-hidden="true"
              />

              <div
                className={styles.crosshairHorizontal}
                aria-hidden="true"
              />

              <div
                className={styles.crosshairVertical}
                aria-hidden="true"
              />

              {/* ==================================
                  CENTRAL JB LOGO
                  ================================== */}

              <div className={styles.core}>

                <div
                  className={styles.coreRing}
                  aria-hidden="true"
                />

                <Image
                  src="/images/logo.svg"
                  alt="JB developer logo"
                  width={90}
                  height={90}
                  className={styles.coreLogo}
                />

              </div>

              {/* ==================================
                  GENERATE ALL THREE ORBITAL RINGS
                  ================================== */}

              {orbits.map((orbit, orbitIndex) => (

                <div
                  key={`${orbit.id}-${resetKey}`}
                  className={`${styles.orbit} ${
                    styles[orbit.id]
                  }`}
                  style={
                    {
                      "--orbit-duration":
                        `${orbit.duration / speed}s`,

                      "--orbit-direction":
                        orbit.direction,

                      "--counter-direction":
                        orbit.direction === "normal"
                          ? "reverse"
                          : "normal",
                    } as CSSProperties
                  }
                >

                  {/* Visible orbital ring */}

                  <div
                    className={styles.orbitTrack}
                    aria-hidden="true"
                  />

                  {/* Rotating container */}

                  <div className={styles.orbitRotation}>

                    {orbit.technologies.map(
                      (technology, index) => {
                        const Icon = technology.icon;

                        // Distribute technologies evenly
                        // around their orbital ring.

                        const angle =
                          (360 /
                            orbit.technologies.length) *
                            index +
                          orbitIndex * 22;

                        const isSelected =
                          selected.id === technology.id;

                        return (
                          <div
                            key={technology.id}
                            className={styles.nodePosition}
                            style={
                              {
                                "--angle":
                                  `${angle}deg`,

                                "--inverse-angle":
                                  `${-angle}deg`,
                              } as CSSProperties
                            }
                          >

                            {/* Counter-rotation keeps
                                technology icons upright. */}

                            <div
                              className={styles.nodeUpright}
                            >

                              <button
                                type="button"
                                title={technology.name}
                                aria-label={
                                  `Explore ${technology.name}`
                                }
                                aria-pressed={isSelected}
                                onClick={() =>
                                  selectTechnology(
                                    technology,
                                  )
                                }
                                className={`${styles.node} ${
                                  isSelected
                                    ? styles.selectedNode
                                    : ""
                                }`}
                                style={
                                  {
                                    "--technology-color":
                                      technology.color,
                                  } as CSSProperties
                                }
                              >

                                <Icon aria-hidden="true" />

                                <span>
                                  {technology.name}
                                </span>

                              </button>

                            </div>

                          </div>
                        );
                      },
                    )}

                  </div>

                </div>

              ))}

            </div>

            {/* ==================================
                ORBIT CATEGORY LEGEND
                ================================== */}

            <div className={styles.legend}>

              <span>
                <i className={styles.frontendDot} />
                Frontend
              </span>

              <span>
                <i className={styles.developmentDot} />
                Development
              </span>

              <span>
                <i className={styles.toolsDot} />
                Tools
              </span>

            </div>

            {/* ==================================
                ANIMATION CONTROLS
                ================================== */}

            <div className={styles.controls}>

              {/* Pause and resume */}

              <button
                type="button"
                className={styles.controlButton}
                disabled={reducedMotion}
                onClick={() =>
                  setPaused((previous) => !previous)
                }
              >

                {paused
                  ? <FiPlay aria-hidden="true" />
                  : <FiPause aria-hidden="true" />}

                {paused ? "Resume" : "Pause"}

              </button>

              {/* Reset the orbital system */}

              <button
                type="button"
                className={styles.controlButton}
                onClick={resetSystem}
              >

                <FiRefreshCw aria-hidden="true" />

                Reset

              </button>

              {/* Orbital speed slider */}

              <label className={styles.speedControl}>

                <span>
                  ORBIT SPEED / {speed.toFixed(1)}x
                </span>

                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.1"
                  value={speed}
                  disabled={reducedMotion}
                  aria-label="Orbital animation speed"
                  onChange={(event) =>
                    setSpeed(Number(event.target.value))
                  }
                />

              </label>

            </div>

          </div>

          {/* ==================================
              RIGHT SIDE — TECHNOLOGY INSPECTOR
              ================================== */}

          <aside
            className={styles.detailsPanel}
            aria-label="Technology inspector"
          >

            <div className={styles.detailsHeader}>

              <p className={styles.smallLabel}>
                TECHNOLOGY INSPECTOR
              </p>

              <FiCode aria-hidden="true" />

            </div>

            {/* Persistent live region allows
                assistive technology to announce
                changes to the selected technology. */}

            <div
              className={styles.detailsRegion}
              aria-live="polite"
              aria-atomic="true"
            >

              <div
                key={selected.id}
                className={styles.detailsContent}
                style={
                  {
                    "--technology-color":
                      selected.color,
                  } as CSSProperties
                }
              >

                {/* Large technology icon */}

                <div className={styles.selectedIcon}>

                  <SelectedIcon aria-hidden="true" />

                </div>

                <p className={styles.category}>
                  {selected.category}
                </p>

                <h3 className={styles.technologyName}>
                  {selected.name}
                </h3>

                <div className={styles.learningStatus}>

                  <span aria-hidden="true" />

                  {selected.status}

                </div>

                <p className={styles.technologyDescription}>
                  {selected.description}
                </p>

                {/* Technology applications */}

                <div className={styles.applications}>

                  <p className={styles.smallLabel}>
                    APPLICATIONS
                  </p>

                  {selected.applications.map(
                    (application) => (

                      <div
                        key={application}
                        className={styles.application}
                      >

                        <span aria-hidden="true" />

                        {application}

                      </div>

                    ),
                  )}

                </div>

              </div>

            </div>

            {/* ==================================
                TECHNOLOGY QUICK SELECTOR

                Provides an easier way to select
                technologies on mobile devices.
                ================================== */}

            <div className={styles.quickSelect}>

              <p className={styles.smallLabel}>
                EXPLORE TECHNOLOGIES
              </p>

              <div className={styles.quickGrid}>

                {allTechnologies.map((technology) => {
                  const Icon = technology.icon;

                  return (
                    <button
                      key={technology.id}
                      type="button"
                      title={technology.name}
                      aria-label={technology.name}
                      aria-pressed={
                        selected.id === technology.id
                      }
                      className={`${styles.quickButton} ${
                        selected.id === technology.id
                          ? styles.quickActive
                          : ""
                      }`}
                      onClick={() =>
                        selectTechnology(technology)
                      }
                    >

                      <Icon
                        aria-hidden="true"
                        style={{
                          color: technology.color,
                        }}
                      />

                    </button>
                  );
                })}

              </div>

            </div>

          </aside>

        </div>

        {/* ==================================
            ECOSYSTEM STATISTICS
            ================================== */}

        <div className={styles.statistics}>

          <div className={styles.statCard}>

            <FiCode aria-hidden="true" />

            <div>

              <strong>
                {allTechnologies.length}
              </strong>

              <span>TECHNOLOGIES</span>

            </div>

          </div>

          <div className={styles.statCard}>

            <FiServer aria-hidden="true" />

            <div>

              <strong>
                {orbits.length}
              </strong>

              <span>ORBITAL SYSTEMS</span>

            </div>

          </div>

          <div className={styles.statCard}>

            <FiTool aria-hidden="true" />

            <div>

              <strong>∞</strong>

              <span>LEARNING POTENTIAL</span>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
