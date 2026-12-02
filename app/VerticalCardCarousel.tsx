"use client";

import { useEffect, useRef, useState } from "react";

const styles = {
  section: "section",
  showcase: "showcase",
  stats: "stats",
  stat: "stat",
  statValue: "statValue",
  statLabel: "statLabel",
  carouselColumn: "carouselColumn",
  carousel: "carousel",
  cardWrapper: "cardWrapper",
  hidden: "hidden",
  card: "card",
  active: "active",
  flipped: "flipped",
  face: "face",
  front: "front",
  back: "back",
  number: "number",
  technologies: "technologies",
  controls: "controls",
} as const;

type Card = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  href: string;
};

// Edit project names, descriptions, technologies, and destinations here.
// Empty href values disable links; add each real project URL before launch.
const cards: Card[] = [
  {
    id: 1,
    title: "Executive360",
    description: "AI-powered desktop assistant.",
    technologies: ["TypeScript", "AI"],
    href: "",
  },
  {
    id: 2,
    title: "COITB Portal",
    description: "Professional certification platform.",
    technologies: ["React", "API"],
    href: "",
  },
  {
    id: 3,
    title: "Era Academy",
    description: "Technology training platform.",
    technologies: ["React", "Vite"],
    href: "",
  },
  {
    id: 4,
    title: "Project Four",
    description: "Future project showcase.",
    technologies: ["Next.js", "React"],
    href: "",
  },
  {
    id: 5,
    title: "Project Five",
    description: "Future project showcase.",
    technologies: ["Python", "API"],
    href: "",
  },
  {
    id: 6,
    title: "Project Six",
    description: "Future project showcase.",
    technologies: ["SQL", "Node.js"],
    href: "",
  },
];

export default function VerticalCardCarousel() {
  const [activeIndex, setActiveIndex] = useState(3);
  const [flipped, setFlipped] = useState(false);
  const [counts, setCounts] = useState({
    projects: 0,
    customers: 0,
    experience: 0,
  });
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const statsElement = statsRef.current;

    if (!statsElement) return;

    // Displayed portfolio totals; replace these sample figures with accurate numbers before launch.
    const targets = {
      projects: 4,
      customers: 0,
      experience: 1,
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCounts(targets);
      return;
    }

    let animationFrame = 0;
    let startTime: number | null = null;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();

      const animate = (time: number) => {
        if (startTime === null) startTime = time;

        const progress = Math.min((time - startTime) / 1200, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setCounts({
          projects: Math.round(targets.projects * easedProgress),
          customers: Math.round(targets.customers * easedProgress),
          experience: Math.round(targets.experience * easedProgress),
        });

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);
    }, { threshold: 0.35 });

    observer.observe(statsElement);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  const next = () => {
    setFlipped(false);

    setActiveIndex((current) =>
      current === cards.length - 1 ? 0 : current + 1
    );
  };

  const previous = () => {
    setFlipped(false);

    setActiveIndex((current) =>
      current === 0 ? cards.length - 1 : current - 1
    );
  };

  // Mouse wheel / trackpad scrolling
  useEffect(() => {
    let locked = false;

    const handleWheel = (event: WheelEvent) => {
      if (locked) return;

      if (Math.abs(event.deltaY) < 10) return;

      locked = true;

      const direction = event.deltaY > 0 ? 1 : -1;

      setFlipped(false);
      setActiveIndex((current) =>
        (current + direction + cards.length) % cards.length
      );

      setTimeout(() => {
        locked = false;
      }, 650);
    };

    window.addEventListener("wheel", handleWheel, {
      passive: true,
    });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.showcase}>
        <div
          ref={statsRef}
          className={styles.stats}
          aria-label="Portfolio statistics"
        >
          <div className={styles.stat}>
            <span className={styles.statValue}>{counts.projects}</span>
            <span className={styles.statLabel}>Projects completed</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{counts.customers}</span>
            <span className={styles.statLabel}>Customers</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>{counts.experience}+</span>
            <span className={styles.statLabel}>Years of experience</span>
          </div>
        </div>

        <div className={styles.carouselColumn}>
          <div
            className={styles.carousel}
          >
            {cards.map((card, index) => {
              let offset = index - activeIndex;

              // Make the carousel wrap around infinitely
              if (offset > cards.length / 2) {
                offset -= cards.length;
              }

              if (offset < -cards.length / 2) {
                offset += cards.length;
              }

              const distance = Math.abs(offset);

              // Only show cards reasonably close to the center
              const visible = distance <= 3;

              const scale =
                offset === 0
                  ? 1
                  : Math.max(0.55, 1 - distance * 0.12);

              const translateY = offset * 80;

              const isActive = offset === 0;

              return (
                <div
                  key={card.id}
                  className={`${styles.cardWrapper}${
                    visible ? "" : ` ${styles.hidden}`
                  }`}
                  style={{
                    transform: `
                      translateY(${translateY}px)
                      rotateX(${offset * -8}deg)
                      scale(${scale})
                    `,
                    zIndex: 100 - distance,
                  }}
                >
                  <a
                    className={`${styles.card} ${
                      isActive ? styles.active : ""
                    } ${
                      flipped && isActive ? styles.flipped : ""
                    }`}
                    href={card.href || undefined}
                    target={card.href ? "_blank" : undefined}
                    rel={card.href ? "noopener noreferrer" : undefined}
                    aria-label={
                      card.href
                        ? `${card.title} project (opens in a new tab)`
                        : `${card.title} project link (destination not set)`
                    }
                    aria-disabled={!card.href}
                    tabIndex={card.href ? 0 : -1}
                  >
                    {/* FRONT */}
                    <div className={`${styles.face} ${styles.front}`}>
                      <span className={styles.number}>
                        {String(card.id).padStart(2, "0")}
                      </span>

                      <h2>{card.title}</h2>

                      {isActive && (
                        <>
                          <p>{card.description}</p>
                          <div className={styles.technologies}>
                            {card.technologies.map((technology) => (
                              <span key={technology}>{technology}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>

                    {/* BACK */}
                    <div className={`${styles.face} ${styles.back}`}>
                      <span className={styles.number}>
                        {card.id}
                      </span>

                      <h2>Details</h2>

                      <p>
                        {card.title} — {card.description}
                      </p>
                      <div className={styles.technologies}>
                        {card.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>

          <div className={styles.controls}>
            <button onClick={previous}>PREV</button>

            <button
              onClick={() => setFlipped((current) => !current)}
            >
              FLIP
            </button>

            <button onClick={next}>NEXT</button>
          </div>
        </div>
      </div>
    </section>
  );
}
