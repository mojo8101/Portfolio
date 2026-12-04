import Link from "next/link";

import DeveloperCard from "./DeveloperCard";
import styles from "./AboutHero.module.css";

// ==========================================
// ABOUT ME HERO SECTION
// Introduces the developer and displays
// the interactive identity card.
// ==========================================

export default function AboutHero() {
  return (
    <section
      className={styles.hero}
      aria-labelledby="about-heading"
    >

      <div className={styles.container}>

        {/* ==================================
            LEFT SIDE — INTRODUCTION
            ================================== */}

        <div className={styles.content}>

          {/* Online status indicator */}

          <div className={styles.statusBadge}>

            {/* Decorative status light — ignored by screen readers */}

            <span
              className={styles.statusDot}
               aria-hidden="true"
            />

            SYSTEM ONLINE

          </div>

          {/* Small introductory label */}

          <p className={styles.eyebrow}>
            // BEHIND THE CODE
          </p>

          {/* Main heading */}

          <h1
            id="about-heading"
            className={styles.heading}
          >

            Beyond the

            <span className={styles.gradientText}>
              Interface.
            </span>

          </h1>

          {/* Personal introduction */}

          <div className={styles.introduction}>

            <p className={styles.introName}>
              I&apos;m Joseph Beardsley.
            </p>

            <p className={styles.description}>

              An aspiring full-stack developer with
              a background in technical problem-solving
              and a passion for creating meaningful
              digital experiences.

            </p>

            <p className={styles.description}>

              From interactive interfaces to the systems
              behind them, I&apos;m continuously exploring
              how creativity and technology can work
              together.

            </p>

          </div>

          {/* ==================================
              HERO ACTION BUTTONS
              ================================== */}

          <div className={styles.actions}>

            {/* Scroll to the developer workspace */}

            <a
              href="#workspace"
              className={styles.primaryButton}
            >

              Explore My Skills

              <span aria-hidden="true">↓</span>

            </a>

            {/* Navigate back to homepage projects */}

            <Link
              href="/"
              className={styles.secondaryButton}
            >

              View My Work

              <span aria-hidden="true">↗</span>

            </Link>

          </div>

          {/* Decorative professional focus labels */}

          <div className={styles.focusAreas}>

            <span>DESIGN</span>

            {/* Decorative separator between professional focus areas */}

            <span
            className={styles.separator}
            aria-hidden="true"
            />

            <span>DEVELOPMENT</span>

            <span
              className={styles.separator}
              aria-hidden="true"
            />

            <span>INNOVATION</span>

          </div>

        </div>

        {/* ==================================
            RIGHT SIDE — DEVELOPER IDENTITY
            ================================== */}

        <div className={styles.visual}>

          <DeveloperCard />

        </div>

      </div>

      {/* Decorative bottom section indicator */}

      <div
        className={styles.scrollIndicator}
        aria-hidden="true"
      >

        <span>SCROLL TO EXPLORE</span>

        <div className={styles.scrollLine} />

      </div>

    </section>
  );
}
