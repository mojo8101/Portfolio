"use client";

import {
  useCallback,
  useId,
  useRef,
  useState,
} from "react";
import type {
  KeyboardEvent as ReactKeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from "react";

const styles = {
  section: "section",
  container: "container",
  header: "header",
  headerFocus: "headerFocus",
  status: "status",
  main: "main",
  description: "description",
  year: "year",
  actions: "actions",
  primaryButton: "primaryButton",
  secondaryButton: "secondaryButton",
  expandedDetails: "expandedDetails",
  featured: "featured",
  featuredImage: "featuredImage",
  artWave: "artWave",
  featuredLabel: "featuredLabel",
  technologies: "technologies",
  navigation: "navigation",
  navigationHeading: "navigationHeading",
  waveControls: "waveControls",
  stepButton: "stepButton",
  waveArea: "waveArea",
  preview: "preview",
  previewIcon: "previewIcon",
  wave: "wave",
  waveBase: "waveBase",
  waveActive: "waveActive",
  marker: "marker",
  markerCompleted: "markerCompleted",
  markerActive: "markerActive",
  markerDot: "markerDot",
  markerYear: "markerYear",
} as const;

type Milestone = {
  year: number;
  title: string;
  description: string;
  milestone: string;
  details: string;
  skills: string[];
};

// Update this year annually so the matching milestone receives the "Now" label.
const currentYear = 2026;

// Replace these sample entries with accurate career milestones, kept in chronological order.
const milestones: Milestone[] = [
  {
    year: 2026,
    title: "Building the next generation of intelligent applications.",
    description:
      "Combining full stack engineering, artificial intelligence, and modern application architecture.",
    milestone: "AI Platform Development",
    details:
      "Engineering intelligent software solutions for real-world challenges.",
    skills: ["AI/ML", "Full Stack", "Cloud"],
  },
  {
    year: 2027,
    title: "Continuing to build intelligent applications.",
    description:
      "Looking ahead to new challenges in software engineering and AI.",
    milestone: "The Next Chapter",
    details:
      "Continuing to grow through new challenges in software engineering and AI.",
    skills: ["AI/ML", "Full Stack", "Cloud"],
  },
];

export default function CareerTimeline() {
  const lastIndex = milestones.length - 1;
  const currentYearIndex = milestones.findIndex(
    (milestone) => milestone.year === currentYear
  );
  const initialIndex = currentYearIndex >= 0 ? currentYearIndex : lastIndex;
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const waveRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const activeRef = useRef(initialIndex);
  const svgId = useId().replace(/:/g, "");

  const active = milestones[activeIndex];
  const preview = hoverIndex === null ? null : milestones[hoverIndex];
  const progress = (activeIndex / lastIndex) * 100;

  const selectMilestone = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(lastIndex, index));

      if (next === activeRef.current) return;

      activeRef.current = next;
      setActiveIndex(next);
      setShowDetails(false);
    },
    [lastIndex]
  );

  const updateFromPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const wave = waveRef.current;
    if (!wave) return;

    const bounds = wave.getBoundingClientRect();
    if (bounds.width === 0) return;

    const position = (event.clientX - bounds.left) / bounds.width;
    selectMilestone(Math.round(position * lastIndex));
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromPointer(event);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (dragging.current) updateFromPointer(event);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        event.preventDefault();
        selectMilestone(activeIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowDown":
        event.preventDefault();
        selectMilestone(activeIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        selectMilestone(0);
        break;
      case "End":
        event.preventDefault();
        selectMilestone(lastIndex);
        break;
    }
  };

  const wavePath = Array.from({ length: lastIndex }, (_, index) => {
    const start = (index / lastIndex) * 1000;
    const end = ((index + 1) / lastIndex) * 1000;
    const width = end - start;

    return `C ${start + width * 0.25} 10, ${start + width * 0.75} 10, ${end} 50`;
  }).join(" ");

  const path = `M 0 50 ${wavePath}`;

  return (
    <section id="timeline" className={styles.section}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span>Career journey</span>
          <span className={styles.headerFocus}>
            Software engineering · AI · Innovation
          </span>
          <span className={styles.status}>
            <i aria-hidden="true" />
            Active
          </span>
        </header>

        <div className={styles.main}>
          <div
            key={`description-${activeIndex}`}
            className={styles.description}
            aria-live="polite"
          >
            <div className={styles.year}>
              {active.year}
              {active.year === currentYear && " · Now"}
            </div>

            <h2>{active.title}</h2>
            <p>{active.description}</p>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => {
                  waveRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                  });
                  waveRef.current?.focus({ preventScroll: true });
                }}
              >
                Explore timeline
              </button>

              <button
                type="button"
                className={styles.secondaryButton}
                aria-expanded={showDetails}
                onClick={() => setShowDetails((current) => !current)}
              >
                {showDetails ? "Hide details −" : "View details →"}
              </button>
            </div>

            {showDetails && (
              <div className={styles.expandedDetails}>
                <h3>{active.milestone}</h3>
                <p>{active.details}</p>
              </div>
            )}
          </div>

          <aside
            key={`milestone-${activeIndex}`}
            className={styles.featured}
          >
            <div className={styles.featuredImage}>
              <div className={styles.artWave} aria-hidden="true" />
              <span aria-hidden="true">{"</>"}</span>
              <small>{active.year}</small>
            </div>

            <div className={styles.featuredLabel}>Featured milestone</div>
            <h3>{active.milestone}</h3>
            <p>{active.details}</p>

            <div className={styles.technologies}>
              {active.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </aside>
        </div>

        <div className={styles.navigation}>
          <div className={styles.navigationHeading}>
            <span>Drag through the years</span>
            <span>
              {milestones[0].year} → {milestones[lastIndex].year}
            </span>
          </div>

          <div className={styles.waveControls}>
            <button
              type="button"
              className={styles.stepButton}
              disabled={activeIndex === 0}
              onClick={() => selectMilestone(activeIndex - 1)}
              aria-label="Previous milestone"
            >
              ←
            </button>

            <div
              ref={waveRef}
              className={styles.waveArea}
              tabIndex={0}
              role="slider"
              aria-label="Career timeline"
              aria-valuemin={milestones[0].year}
              aria-valuemax={milestones[lastIndex].year}
              aria-valuenow={active.year}
              onKeyDown={handleKeyDown}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={() => {
                dragging.current = false;
              }}
              onPointerCancel={() => {
                dragging.current = false;
              }}
              onLostPointerCapture={() => {
                dragging.current = false;
              }}
            >
              {preview && hoverIndex !== null && (
                <div
                  className={styles.preview}
                  style={{
                    left: `${(hoverIndex / lastIndex) * 100}%`,
                  }}
                >
                  <div className={styles.previewIcon}>{"</>"}</div>
                  <div>
                    <small>
                      {preview.year}
                    </small>
                    <strong>{preview.milestone}</strong>
                    <p>{preview.details}</p>
                  </div>
                </div>
              )}

              <svg
                className={styles.wave}
                viewBox="0 0 1000 100"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id={`${svgId}-gold`}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#0D9488" />
                    <stop offset="60%" stopColor="#2DD4BF" />
                    <stop offset="100%" stopColor="#F8FAFC" />
                  </linearGradient>
                  <filter
                    id={`${svgId}-glow`}
                    x="-20%"
                    y="-100%"
                    width="140%"
                    height="300%"
                  >
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <clipPath id={`${svgId}-progress`}>
                    <rect
                      x="0"
                      y="-30"
                      width={`${progress}%`}
                      height="160"
                    />
                  </clipPath>
                </defs>

                <path
                  d={path}
                  className={styles.waveBase}
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={path}
                  className={styles.waveActive}
                  stroke={`url(#${svgId}-gold)`}
                  filter={`url(#${svgId}-glow)`}
                  clipPath={`url(#${svgId}-progress)`}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {milestones.map((item, index) => (
                <button
                  type="button"
                  key={item.year}
                  className={[
                    styles.marker,
                    index <= activeIndex ? styles.markerCompleted : "",
                    index === activeIndex ? styles.markerActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{ left: `${(index / lastIndex) * 100}%` }}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={() => selectMilestone(index)}
                  onMouseEnter={() => setHoverIndex(index)}
                  onMouseLeave={() => setHoverIndex(null)}
                  onFocus={() => setHoverIndex(index)}
                  onBlur={() => setHoverIndex(null)}
                  aria-label={`Year ${item.year}`}
                  aria-current={index === activeIndex ? "step" : undefined}
                >
                  <span className={styles.markerDot} />
                  <span className={styles.markerYear}>{item.year}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className={styles.stepButton}
              disabled={activeIndex === lastIndex}
              onClick={() => selectMilestone(activeIndex + 1)}
              aria-label="Next milestone"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
