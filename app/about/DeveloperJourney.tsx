"use client";

import { useState } from "react";
import styles from "./DeveloperJourney.module.css";

// ==========================================
// DEVELOPER JOURNEY
//
// Interactive career timeline.
// Connects military technical experience
// with software development.
//
// Features:
// - Interactive chapter navigation
// - Dynamic chapter content
// - Animated progress indicator
// - Responsive layout
// - Accessible keyboard navigation
// ==========================================


// ==========================================
// CHAPTER DATA
//
// Keeping the content separate from the
// interface makes it easier to update later.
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


// ==========================================
// PROFESSIONAL VALUES
//
// These cards remain visible regardless
// of which chapter is currently selected.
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
// MAIN COMPONENT
// ==========================================

export default function DeveloperJourney() {

  // Stores the currently selected chapter.
  const [activeChapter, setActiveChapter] = useState(0);

  // Retrieves the selected chapter's information.
  const chapter = chapters[activeChapter];

  // Calculates how far through the story
  // the visitor has navigated.
  const progress =
    ((activeChapter + 1) / chapters.length) * 100;


  // ==========================================
  // CHAPTER NAVIGATION
  // ==========================================

  function nextChapter() {
    setActiveChapter((previous) =>
      Math.min(previous + 1, chapters.length - 1)
    );
  }

  function previousChapter() {
    setActiveChapter((previous) =>
      Math.max(previous - 1, 0)
    );
  }


  // ==========================================
  // SECTION INTERFACE
  // ==========================================

  return (
    <section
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
            <span className={styles.labelLine} />
            05 / THE HUMAN ELEMENT
          </div>

          <h2 id="journey-heading">
            Built Through{" "}
            <span>Experience.</span>
          </h2>

          <p>
            From troubleshooting mechanical systems
            to developing digital experiences, my
            journey is driven by curiosity,
            adaptability, and a passion for
            solving problems.
          </p>

        </header>


        {/* ==================================
            MAIN JOURNEY INTERFACE
            ================================== */}

        <div className={styles.journeyPanel}>

          {/* Interface status bar */}

          <div className={styles.panelHeader}>

            <div className={styles.status}>
              <span className={styles.statusDot} />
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
                    type="button"
                    onClick={() => setActiveChapter(index)}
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

                    <span className={styles.timelineNode}>
                      <span />
                    </span>

                    <span className={styles.chapterText}>

                      <span className={styles.chapterNumber}>
                        CHAPTER / {item.id}
                      </span>

                      <span className={styles.chapterName}>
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
                <span className={styles.statusDot} />
                ALWAYS EVOLVING
              </div>

            </nav>


            {/* ==============================
                RIGHT CHAPTER INSPECTOR
                ============================== */}

            <div className={styles.inspector}>

              <div
                className={styles.chapterContent}
                key={chapter.id}
                aria-live="polite"
              >

                {/* Chapter watermark */}

                <span
                  className={styles.watermark}
                  aria-hidden="true"
                >
                  {chapter.icon}
                </span>


                {/* Chapter metadata */}

                <div className={styles.chapterMeta}>
                  <span>
                    CHAPTER / {chapter.id}
                  </span>

                  <span>
                    {chapter.category}
                  </span>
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


                {/* Transferable skills */}

                <div className={styles.skillsSection}>

                  <h4>
                    {activeChapter >= 2
                      ? "DEVELOPMENT FOCUS"
                      : "TRANSFERABLE SKILLS"}
                  </h4>

                  <div className={styles.skills}>

                    {chapter.skills.map((skill) => (

                      <span
                        key={skill}
                        className={styles.skill}
                      >
                        <span />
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


              {/* ==============================
                  PREVIOUS / NEXT CONTROLS
                  ============================== */}

              <div className={styles.navigation}>

                <button
                  type="button"
                  onClick={previousChapter}
                  disabled={activeChapter === 0}
                >
                  <span>←</span>
                  Previous
                </button>

                <span className={styles.chapterCounter}>
                  {chapter.id} / 0{chapters.length}
                </span>

                <button
                  type="button"
                  onClick={nextChapter}
                  disabled={
                    activeChapter === chapters.length - 1
                  }
                >
                  Next Chapter
                  <span>→</span>
                </button>

              </div>

            </div>

          </div>


          {/* ==================================
              JOURNEY PROGRESS BAR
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
            >

              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              />

            </div>

            <strong>{progress}%</strong>

          </div>

        </div>


        {/* ==================================
            PROFESSIONAL VALUES
            ================================== */}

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

      </div>
    </section>
  );
}
