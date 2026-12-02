"use client";
 
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
 
/* ========================================
   PROJECT DATA
======================================== */
 
const projects = [
  // Keep image/video paths aligned with files placed under public/.
  {
    id: 1,
    title: "Executive360",
    description: "AI-powered desktop assistant.",
    image: "/images/projects/executive360.jpg",
    video: "/videos/projects/executive360.mp4",
    technologies: ["TypeScript", "AI"],
  },
  {
    id: 2,
    title: "COITB Portal",
    description: "Professional certification platform.",
    image: "/images/projects/coitb.jpg",
    video: "/videos/projects/coitb.mp4",
    technologies: ["React", "API"],
  },
  {
    id: 3,
    title: "Era Academy",
    description: "Technology training platform.",
    image: "/images/projects/academy.jpg",
    video: "/videos/projects/academy.mp4",
    technologies: ["React", "Vite"],
  },
  {
    id: 4,
    title: "Project Four",
    description: "Future project showcase.",
    image: "/images/projects/project4.jpg",
    video: "/videos/projects/project4.mp4",
    technologies: ["Next.js", "React"],
  },
  {
    id: 5,
    title: "Project Five",
    description: "Future project showcase.",
    image: "/images/projects/project5.jpg",
    video: "/videos/projects/project5.mp4",
    technologies: ["Python", "API"],
  },
  {
    id: 6,
    title: "Project Six",
    description: "Future project showcase.",
    image: "/images/projects/project6.jpg",
    video: "/videos/projects/project6.mp4",
    technologies: ["SQL", "Node.js"],
  },
  {
    id: 7,
    title: "Project Seven",
    description: "Future project showcase.",
    image: "/images/projects/project7.jpg",
    video: "/videos/projects/project7.mp4",
    technologies: ["React", "CSS"],
  },
  {
    id: 8,
    title: "Project Eight",
    description: "Future project showcase.",
    image: "/images/projects/project8.jpg",
    video: "/videos/projects/project8.mp4",
    technologies: ["Next.js", "AI"],
  },
];
 
/* ========================================
   INDIVIDUAL PROJECT CARD
======================================== */
 
function ProjectCard({
  project,
  active,
}: {
  project: (typeof projects)[number];
  active: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
 
  const [videoPlaying, setVideoPlaying] = useState(false);
 
  useEffect(() => {
    const video = videoRef.current;
 
    if (!video) return;
 
    if (active) {
      video.play().catch(() => {
        setVideoPlaying(false);
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [active]);
 
  return (
<article className="project-card">
 
      {/* PROJECT NUMBER */}
<div className="project-card-number">
        {String(project.id).padStart(2, "0")}
</div>
 
      {/* THUMBNAIL */}
<div
        className="project-thumbnail"
        style={{
          backgroundImage: `url("${project.image}"), linear-gradient(135deg, #06141B, #0D9488)`,
        }}
>
 
        <span className="project-placeholder">
          {"</>"}
</span>
 
        {active && (
<video
            ref={videoRef}
            className={`project-video ${
              videoPlaying ? "video-playing" : ""
            }`}
            src={project.video}
            muted
            loop
            playsInline
            preload="none"
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoPlaying(false)}
          />
        )}
 
      </div>
 
      {/* PROJECT INFORMATION */}
<div className="project-card-content">
 
        <h3>{project.title}</h3>
 
        <p>{project.description}</p>
 
        <div className="project-technologies">
          {project.technologies.map((technology) => (
<span key={technology}>
              {technology}
</span>
          ))}
</div>
 
      </div>
 
    </article>
  );
}
 
/* ========================================
   ROTARY PROJECT DECK
======================================== */
 
// This alternate gallery is not currently mounted by app/page.tsx; import it there if you choose this design.
export default function ProjectDeck() {
 
  const sectionRef = useRef<HTMLElement>(null);
  const activeRef = useRef<number | null>(null);
 
  const [activeCard, setActiveCard] =
    useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
 
  const [isVisible, setIsVisible] = useState(false);
 
  // Degrees between each card
  const angleStep = 360 / projects.length;

  const selectCard = (index: number | null) => {
    activeRef.current = index;
    setActiveCard(index);
  };
 
  /* ========================================
     SCROLL ROTATION
  ======================================== */
 
  useEffect(() => {
 
    let previousScroll = window.scrollY;
    let currentRotation = 0;
    let animationFrame = 0;
 
    const handleScroll = () => {
 
      const currentScroll = window.scrollY;
 
      const difference =
        currentScroll - previousScroll;
 
      previousScroll = currentScroll;
 
      if (!sectionRef.current) return;
 
      const bounds =
        sectionRef.current.getBoundingClientRect();
 
      const sectionInView =
        bounds.top < window.innerHeight &&
        bounds.bottom > 0;
 
      if (
        activeRef.current !== null ||
        !sectionInView ||
        window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches
      ) {
        return;
      }
 
      // Adjust this number to change rotation speed
      currentRotation += difference * 0.18;
 
      cancelAnimationFrame(animationFrame);
 
      animationFrame = requestAnimationFrame(() => {
        setRotation(currentRotation);
      });
 
    };
 
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
 
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrame);
    };
 
  }, []);
 
  /* ========================================
     FADE SECTION INTO VIEW
  ======================================== */
 
  useEffect(() => {
 
    const section = sectionRef.current;
 
    if (!section) return;
 
    const observer = new IntersectionObserver(
      ([entry]) => {
 
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
 
      },
      {
        threshold: 0.1,
      }
    );
 
    observer.observe(section);
 
    return () => observer.disconnect();
 
  }, []);
 
  return (
<section
      id="projects"
      ref={sectionRef}
      className={`project-deck-section ${
        isVisible ? "project-section-visible" : ""
      }`}
>
 
      <div className="project-deck-container">
 
        {/* LEFT SIDE - INTRODUCTION */}
<div className="project-deck-intro">
 
          <div className="project-deck-label">
<span></span>
            PORTFOLIO
</div>
 
          <h2>
            Selected
<br />
<span>Projects.</span>
</h2>
 
          <p>
            A collection of applications demonstrating
            modern software development, creative
            problem-solving, and real-world solutions.
</p>
 
          <div className="project-scroll-indicator">
<span>↕</span>
            Scroll to explore
</div>
 
          <div className="deck-controls">
 
            <button
              type="button"
              aria-label="Rotate projects backward"
              onClick={() => {
                selectCard(null);
                setRotation((value) => value - angleStep);
              }}
>
              ←
</button>
 
            <button
              type="button"
              aria-label="Rotate projects forward"
              onClick={() => {
                selectCard(null);
                setRotation((value) => value + angleStep);
              }}
>
              →
</button>
 
          </div>
 
        </div>
 
        {/* RIGHT SIDE - 3D ROTARY DECK */}
<div
          className="project-deck-stage"
          onMouseLeave={() => selectCard(null)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              selectCard(null);
            }
          }}
>
 
          {/* 45 DEGREE AXIS */}
<div className="project-deck-axis">

            {projects.map((project, index) => {
              const angle = index * angleStep + rotation;
              const selected = activeCard === index;

              return (
<div
                  key={project.id}
                  className={`deck-card-position ${
                    selected ? "deck-card-selected" : ""
                  }`}
                  style={{
                    "--card-angle": `${angle}deg`,
                  } as CSSProperties}
>
<button
                    type="button"
                    className="deck-card-hitbox"
                    aria-label={`Preview ${project.title}`}
                    aria-pressed={selected}
                    onMouseEnter={() => selectCard(index)}
                    onFocus={(event) => {
                      if (
                        event.currentTarget.matches(
                          ":focus-visible"
                        )
                      ) {
                        selectCard(index);
                      }
                    }}
                    onBlur={() => selectCard(null)}
                    onClick={() => selectCard(index)}
                  />
<div className="deck-card-face">
  <ProjectCard
    key={`${project.id}-${selected}`}
    project={project}
    active={selected}
  />
</div>
</div>
              );
            })}

</div>
</div>
 
      </div>
 
    </section>
  );
}
