"use client";

import {
  memo,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import styles from "./DeveloperJourney.module.css";

// ==========================================
// PHASE 08.7 — DEVELOPER JOURNEY
//
// Optimized interactive career timeline.
//
// Features:
// - Stable chapter content layout
// - Keyboard navigation
// - Accessible chapter announcements
// - Transform-based progress animation
// - Off-screen animation management
// - Responsive desktop and mobile layout
// ==========================================

// ==========================================
// CHAPTER DATA
//
// Stored outside the component so the data
// is not recreated during React renders.
// ==========================================

const chapters = [
  {
    id: "01",
    label: "Foundation",
    category: "TECHNICAL FOUNDATIONS",
    title: "Where It All Began.",
    subtitle: "Building a problem-solving mindset.",

    description:
      "My technical journey began in the United States Army, working as a generator mechanic. Maintaining and troubleshooting electrical and mechanical systems taught me the importance of precision, accountability, and understanding how individual components work together.",

    secondary:
      "Working through technical challenges strengthened my ability to approach unfamiliar problems, identify their root causes, and develop practical solutions.",

    skills: [
      "Technical Diagnostics",
      "Problem Solving",
      "Attention to Detail",
      "Accountability",
    ],

    insight:
      "Every complex system becomes easier to understand when you break it down into smaller components.",

    icon: "01",
  },

  {
    id: "02",
    label: "Connection",
    category: "TRANSFERABLE EXPERIENCE",
    title: "Connecting the Systems.",
    subtitle: "Different technology. Same mindset.",

    description:
      "As I began exploring software development, I recognized similarities between troubleshooting mechanical systems and debugging applications. Both require logical thinking, patience, and an understanding of how interconnected components behave.",

    secondary:
      "My technical background continues to influence how I approach development, from identifying unexpected behavior to designing organized and maintainable solutions.",

    skills: [
      "Logical Thinking",
      "Troubleshooting",
      "Systems Thinking",
      "Adaptability",
    ],

    insight:
      "Whether working with hardware or software, understanding why something fails is just as important as fixing it.",

    icon: "02",
  },

  {
    id: "03",
    label: "Evolution",
    category: "SOFTWARE DEVELOPMENT",
    title: "Turning Curiosity Into Code.",
    subtitle: "Learning through building.",

    description:
      "My interest in technology evolved into a passion for web development. I began exploring modern frameworks, responsive design, interactive interfaces, and the logic that connects frontend experiences to backend functionality.",

    secondary:
      "Through personal projects and continuous experimentation, I am developing practical experience with React, Next.js, TypeScript, and modern web development practices.",

    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Responsive Design",
      "Creative Development",
    ],

    insight:
      "The best way to understand a technology is to build something meaningful with it.",

    icon: "03",
  },

  {
    id: "04",
    label: "Future",
    category: "CONTINUOUS DEVELOPMENT",
    title: "Building What Comes Next.",
    subtitle: "The journey is far from finished.",

    description:
      "My goal is to grow into a full-stack developer capable of creating complete, reliable, and meaningful digital experiences. I want to continue expanding my knowledge of backend systems, databases, application architecture, and modern development practices.",

    secondary:
      "I approach every project as an opportunity to learn something new, challenge my abilities, and become a more capable developer.",

    skills: [
      "Full-Stack Development",
      "Backend Systems",
      "Application Architecture",
      "Continuous Learning",
    ],

    insight:
      "Progress is not about knowing everything. It is about remaining willing to learn.",

    icon: "04",
  },
];

// Automatically creates a TypeScript type
// based on the structure of our chapter data.

type Chapter = (typeof chapters)[number];

// ==========================================
// PROFESSIONAL VALUES
// ==========================================

const values = [
  {
    number: "01",
    icon: "◎",
    title: "Problem Solving",
    description:
      "Approaching complex challenges with logic, patience, and purpose.",
  },
  {
    number: "02",
    icon: "↗",
    title: "Continuous Learning",
    description:
      "Remaining curious and constantly expanding my technical abilities.",
  },
  {
    number: "03",
    icon: "◇",
    title: "Adaptability",
    description:
      "Applying existing knowledge while embracing unfamiliar technologies.",
  },
];

// ==========================================
// PROFESSIONAL VALUES COMPONENT
//
// React.memo prevents these static cards
// from unnecessarily re-rendering whenever
// a visitor changes chapters.
// ==========================================

const ProfessionalValues = memo(
  function ProfessionalValues() {
    return (
      <div className={styles.valuesGrid}>
        {values.map((value) => (
          <article
            key={value.number}
            className={styles.valueCard}
          >
            <div className={styles.valueTop}>
              <span
                className={styles.valueIcon}
                aria-hidden="true"
              >
                {value.icon}
              </span>

              <span className={styles.valueNumber}>
                VALUE / {value.number}
              </span>
            </div>

            <h3>{value.title}</h3>

            <p>{value.description}</p>
          </article>
        ))}
      </div>
    );
  },
);

// ==========================================
// REUSABLE CHAPTER CONTENT
//
// Each chapter uses the same structure.
//
// Keeping all four chapters inside a shared
// CSS grid allows the tallest chapter to
// determine the inspector's height.
//
// This prevents the navigation buttons and
// sections below from jumping around.
// ==========================================

type ChapterContentProps = {
  chapter: Chapter;
  index: number;
  active: boolean;
};

const ChapterContent = memo(
  function ChapterContent({
    chapter,
    index,
    active,
  }: ChapterContentProps) {
    return (
      <div
        className={`
          ${styles.chapterContent}
          ${active ? styles.visibleChapter : ""}
        `}
        aria-hidden={!active}
      >
        {/* Decorative chapter watermark */}

        <span
          className={styles.watermark}
          aria-hidden="true"
        >
          {chapter.icon}
        </span>

        {/* Chapter metadata */}

        <div className={styles.chapterMeta}>
          <span>CHAPTER / {chapter.id}</span>

          <span>{chapter.category}</span>
        </div>

        {/* Chapter story */}

        <h3 className={styles.chapterTitle}>
          {chapter.title}
        </h3>

        <p className={styles.subtitle}>
          {chapter.subtitle}
        </p>

        <div className={styles.description}>
          <p>{chapter.description}</p>

          <p>{chapter.secondary}</p>
        </div>

        {/* Skills and development focus */}

        <div className={styles.skillsSection}>
          <h4>
            {index >= 2
              ? "DEVELOPMENT FOCUS"
              : "TRANSFERABLE SKILLS"}
          </h4>

          <div className={styles.skills}>
            {chapter.skills.map((skill) => (
              <span
                key={skill}
                className={styles.skill}
              >
                <span aria-hidden="true" />

                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Personal insight */}

        <div className={styles.insight}>
          <span
            className={styles.quoteMark}
            aria-hidden="true"
          >
            “
          </span>

          <div>
            <span className={styles.insightLabel}>
              PERSONAL INSIGHT
            </span>

            <p>{chapter.insight}</p>
          </div>
        </div>
      </div>
    );
  },
);

// ==========================================
// MAIN DEVELOPER JOURNEY COMPONENT
// ==========================================

export default function DeveloperJourney() {
  // Stores the currently selected chapter.

  const [activeChapter, setActiveChapter] =
    useState(0);

  // References provide direct access to
  // elements without triggering React renders.

  const sectionRef =
    useRef<HTMLElement>(null);

  const chapterButtons =
    useRef<(HTMLButtonElement | null)[]>([]);

  // Retrieve the currently selected chapter.

  const chapter = chapters[activeChapter];

  // Progress represents the current chapter's
  // position within the four-part journey.
  //
  // Chapter 01 = 25%
  // Chapter 02 = 50%
  // Chapter 03 = 75%
  // Chapter 04 = 100%

  const progress =
    ((activeChapter + 1) / chapters.length) *
    100;

  // ========================================
  // AUTOMATIC ANIMATION MANAGEMENT
  //
  // Pause decorative animations when:
  //
  // - The section is outside the viewport.
  // - The browser tab is hidden.
  // - Reduced motion is enabled.
  //
  // CSS variables avoid unnecessary
  // React state updates.
  // ========================================

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let visible = false;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function updateAnimationState() {
      const canAnimate =
        visible &&
        !document.hidden &&
        !motionQuery.matches;

      section?.style.setProperty(
        "--journey-animation-state",
        canAnimate ? "running" : "paused",
      );
    }

    // Observe whether the section is visible.

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              visible = entry.isIntersecting;

              updateAnimationState();
            },
            {
              threshold: 0,
            },
          )
        : null;

    if (observer) {
      observer.observe(section);
    } else {
      visible = true;
    }

    // Detect browser tab visibility changes.

    document.addEventListener(
      "visibilitychange",
      updateAnimationState,
    );

    // Detect changes to motion preferences.

    motionQuery.addEventListener(
      "change",
      updateAnimationState,
    );

    updateAnimationState();

    // Remove observers and event listeners
    // when the component is unmounted.

    return () => {
      observer?.disconnect();

      document.removeEventListener(
        "visibilitychange",
        updateAnimationState,
      );

      motionQuery.removeEventListener(
        "change",
        updateAnimationState,
      );
    };
  }, []);

  // ========================================
  // CHAPTER NAVIGATION
  // ========================================

  function nextChapter() {
    setActiveChapter((previous) =>
      Math.min(
        previous + 1,
        chapters.length - 1,
      ),
    );
  }

  function previousChapter() {
    setActiveChapter((previous) =>
      Math.max(previous - 1, 0),
    );
  }

  // ========================================
  // KEYBOARD NAVIGATION
  //
  // Arrow Right / Down = Next chapter
  // Arrow Left / Up    = Previous chapter
  // Home               = First chapter
  // End                = Last chapter
  //
  // Normal Tab and Enter navigation
  // remains available.
  // ========================================

  function handleChapterKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex = index;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = Math.min(
          index + 1,
          chapters.length - 1,
        );

        break;

      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = Math.max(index - 1, 0);

        break;

      case "Home":
        nextIndex = 0;

        break;

      case "End":
        nextIndex = chapters.length - 1;

        break;

      default:
        return;
    }

    // Prevent arrow keys from scrolling
    // the page while navigating chapters.

    event.preventDefault();

    setActiveChapter(nextIndex);

    // Move keyboard focus to the new chapter.

    chapterButtons.current[nextIndex]?.focus({
      preventScroll: true,
    });
  }

  // ========================================
  // SECTION INTERFACE
  // ========================================

  return (
    <section
      ref={sectionRef}
      id="journey"
      className={styles.section}
      aria-labelledby="journey-heading"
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

            05 / THE HUMAN ELEMENT
          </div>

          <h2 id="journey-heading">
            Built Through{" "}
            <span>Experience.</span>
          </h2>

          <p>
            From troubleshooting mechanical
            systems to developing digital
            experiences, my journey is driven by
            curiosity, adaptability, and a passion
            for solving problems.
          </p>
        </header>

        {/* ==================================
            MAIN JOURNEY PANEL
            ================================== */}

        <div className={styles.journeyPanel}>
          {/* Interface status bar */}

          <div className={styles.panelHeader}>
            <div className={styles.status}>
              <span
                className={styles.statusDot}
                aria-hidden="true"
              />

              CAREER JOURNEY
            </div>

            <span className={styles.panelId}>
              LOG / 001
            </span>
          </div>

          <div className={styles.panelBody}>
            {/* ==============================
                LEFT TIMELINE NAVIGATION
                ============================== */}

            <nav
              className={styles.timeline}
              aria-label="Career journey chapters"
            >
              <div className={styles.timelineHeading}>
                DEVELOPMENT PATH
              </div>

              <div className={styles.chapterList}>
                {chapters.map((item, index) => (
                  <button
                    key={item.id}
                    ref={(element) => {
                      chapterButtons.current[index] =
                        element;
                    }}
                    type="button"
                    onClick={() =>
                      setActiveChapter(index)
                    }
                    onKeyDown={(event) =>
                      handleChapterKeyDown(
                        event,
                        index,
                      )
                    }
                    aria-controls="journey-inspector"
                    aria-current={
                      activeChapter === index
                        ? "step"
                        : undefined
                    }
                    className={`
                      ${styles.chapterButton}

                      ${
                        activeChapter === index
                          ? styles.activeChapter
                          : ""
                      }

                      ${
                        index < activeChapter
                          ? styles.completedChapter
                          : ""
                      }
                    `}
                  >
                    <span
                      className={styles.timelineNode}
                      aria-hidden="true"
                    >
                      <span />
                    </span>

                    <span className={styles.chapterText}>
                      <span
                        className={styles.chapterNumber}
                      >
                        CHAPTER / {item.id}
                      </span>

                      <span
                        className={styles.chapterName}
                      >
                        {item.label}
                      </span>
                    </span>

                    <span
                      className={styles.chapterArrow}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </button>
                ))}
              </div>

              <div className={styles.timelineFooter}>
                <span
                  className={styles.statusDot}
                  aria-hidden="true"
                />

                ALWAYS EVOLVING
              </div>
            </nav>

            {/* ==============================
                RIGHT CHAPTER INSPECTOR
                ============================== */}

            <div
              id="journey-inspector"
              className={styles.inspector}
            >
              {/* Screen reader announcement.

                  This element remains mounted
                  when chapters change, allowing
                  assistive technology to announce
                  the newly selected chapter. */}

              <div
                className={styles.screenReaderOnly}
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                Chapter {activeChapter + 1} of{" "}
                {chapters.length}: {chapter.label}.{" "}
                {chapter.title}
              </div>

              {/* All chapters share one grid cell.

                  Invisible chapters still contribute
                  to the layout height, but cannot
                  receive pointer interaction and
                  are hidden from screen readers. */}

              <div className={styles.chapterStack}>
                {chapters.map((item, index) => (
                  <ChapterContent
                    key={item.id}
                    chapter={item}
                    index={index}
                    active={activeChapter === index}
                  />
                ))}
              </div>

              {/* ============================
                  PREVIOUS / NEXT CONTROLS
                  ============================ */}

              <div className={styles.navigation}>
                <button
                  type="button"
                  onClick={previousChapter}
                  disabled={activeChapter === 0}
                  aria-controls="journey-inspector"
                >
                  <span aria-hidden="true">←</span>

                  Previous
                </button>

                <span className={styles.chapterCounter}>
                  {chapter.id} / 0{chapters.length}
                </span>

                <button
                  type="button"
                  onClick={nextChapter}
                  disabled={
                    activeChapter ===
                    chapters.length - 1
                  }
                  aria-controls="journey-inspector"
                >
                  Next Chapter

                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>

          {/* ==================================
              JOURNEY PROGRESS BAR

              Uses scaleX instead of width.

              Transform animations avoid changing
              the element's layout on every frame.
              ================================== */}

          <div className={styles.progressSection}>
            <span>JOURNEY PROGRESS</span>

            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Journey progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuetext={
                `Chapter ${activeChapter + 1} ` +
                `of ${chapters.length}`
              }
            >
              <div
                className={styles.progressFill}
                style={{
                  transform: `scaleX(${progress / 100})`,
                }}
              />
            </div>

            <strong>{progress}%</strong>
          </div>
        </div>

        {/* ==================================
            PROFESSIONAL VALUES

            Memoized because these cards do not
            depend on the selected chapter.
            ================================== */}

        <ProfessionalValues />
      </div>
    </section>
  );
}
