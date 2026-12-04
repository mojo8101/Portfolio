"use client";

import {
  useState,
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
// Defines the structure of each technology.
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
// Customize these descriptions to reflect
// your actual experience and learning goals.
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

// Combine every technology into one array.
// This is useful for counting and mobile navigation.

const allTechnologies = orbits.flatMap(
  (orbit) => orbit.technologies,
);

// ==========================================
// MAIN TECHNOLOGY ECOSYSTEM COMPONENT
// ==========================================

export default function TechOrbit() {
  // Next.js is selected when the section first loads.

  const [selected, setSelected] =
    useState<Technology>(orbits[1].technologies[0]);

  // Controls whether orbital animations are paused.

  const [paused, setPaused] = useState(false);

  // Temporarily pauses movement during interaction.

  const [hovered, setHovered] = useState(false);

  // Controls animation speed.

  const [speed, setSpeed] = useState(1);

  // Changing this value recreates the orbital elements,
  // returning them to their original starting positions.

  const [resetKey, setResetKey] = useState(0);

  // Pause if manually stopped or being interacted with.

  const isPaused = paused || hovered;

  // The selected technology's icon component.

  const SelectedIcon = selected.icon;

  // ==========================================
  // TECHNOLOGY SELECTION
  // ==========================================

  function selectTechnology(technology: Technology) {
    setSelected(technology);

    // Pause the system so the visitor can read
    // information without the selected node moving.

    setPaused(true);
  }

  // ==========================================
  // RESET ORBITAL SYSTEM
  // ==========================================

  function resetSystem() {
    setSpeed(1);
    setPaused(false);
    setSelected(orbits[1].technologies[0]);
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

            <span className={styles.labelLine} />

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

              <div className={styles.systemStatus}>

                <span
                  className={
                    isPaused
                      ? styles.pausedDot
                      : styles.activeDot
                  }
                />

                {isPaused ? "PAUSED" : "ACTIVE"}

              </div>

            </div>

            {/* ==================================
                ORBITAL SYSTEM
                ================================== */}

            <div
              className={styles.universe}
              onPointerEnter={(event) => {
                // Touch devices should not trigger
                // desktop hover behavior.

                if (event.pointerType === "mouse") {
                  setHovered(true);
                }
              }}
              onPointerLeave={() => setHovered(false)}
              onFocusCapture={() => setHovered(true)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget as Node | null,
                  )
                ) {
                  setHovered(false);
                }
              }}
            >

              {/* Decorative background elements */}

              <div className={styles.universeGlow} />
              <div className={styles.crosshairHorizontal} />
              <div className={styles.crosshairVertical} />

              {/* ==================================
                  CENTRAL JB LOGO
                  ================================== */}

              <div className={styles.core}>

                <div className={styles.coreRing} />

                {/* IMPORTANT:
                    Replace /jb-logo.svg with the actual
                    path you used in DeveloperCard.tsx. */}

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

                      "--play-state":
                        isPaused
                          ? "paused"
                          : "running",

                    } as CSSProperties
                  }
                >

                  {/* Visible orbital ring */}

                  <div className={styles.orbitTrack} />

                  {/* Rotating container */}

                  <div className={styles.orbitRotation}>

                    {orbit.technologies.map(
                      (technology, index) => {

                        const Icon = technology.icon;

                        // Distribute each technology
                        // evenly around its orbital ring.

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
                                "--angle": `${angle}deg`,
                                "--inverse-angle":
                                  `${-angle}deg`,
                              } as CSSProperties
                            }
                          >

                            {/* Counter rotation keeps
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
                                  selectTechnology(technology)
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

              <button
                type="button"
                className={styles.controlButton}
                onClick={() =>
                  setPaused((previous) => !previous)
                }
              >

                {paused ? <FiPlay /> : <FiPause />}

                {paused ? "Resume" : "Pause"}

              </button>

              <button
                type="button"
                className={styles.controlButton}
                onClick={resetSystem}
              >

                <FiRefreshCw />

                Reset

              </button>

              <label className={styles.speedControl}>

                <span>
                  SPEED / {speed.toFixed(1)}x
                </span>

                <input
                  type="range"
                  min="0.5"
                  max="2"
                  step="0.5"
                  value={speed}
                  onChange={(event) =>
                    setSpeed(Number(event.target.value))
                  }
                />

              </label>

            </div>

          </div>

          {/* ==================================
              RIGHT SIDE — TECHNOLOGY DETAILS
              ================================== */}

          <aside className={styles.detailsPanel}>

            <div className={styles.detailsHeader}>

              <span className={styles.smallLabel}>
                TECHNOLOGY INSPECTOR
              </span>

              <FiCode aria-hidden="true" />

            </div>

            {/* Recreates the information animation
                whenever a different technology
                is selected. */}

            <div
              key={selected.id}
              className={styles.detailsContent}
              aria-live="polite"
              style={
                {
                  "--technology-color": selected.color,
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

                <span />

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

                      <span />

                      {application}

                    </div>

                  ),
                )}

              </div>

            </div>

            {/* ==================================
                TECHNOLOGY QUICK SELECTOR
                Also makes selection easier on mobile.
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

            <FiCode />

            <div>

              <strong>
                {allTechnologies.length}
              </strong>

              <span>TECHNOLOGIES</span>

            </div>

          </div>

          <div className={styles.statCard}>

            <FiServer />

            <div>

              <strong>
                {orbits.length}
              </strong>

              <span>ORBITAL SYSTEMS</span>

            </div>

          </div>

          <div className={styles.statCard}>

            <FiTool />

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
