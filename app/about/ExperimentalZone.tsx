"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
} from "react";

import styles from "./ExperimentalZone.module.css";

// ==========================================
// EXPERIMENT CARD
//
// Reusable container for all six experiments.
// Keeps the gallery visually consistent.
// ==========================================

type ExperimentCardProps = {
  number: string;
  title: string;
  category: string;
  description: string;
  technology: string;
  children: ReactNode;
};

function ExperimentCard({
  number,
  title,
  category,
  description,
  technology,
  children,
}: ExperimentCardProps) {
  return (
    <article className={styles.card}>
      {/* Experiment identification */}
      <div className={styles.cardHeader}>
        <span>EXP / {number}</span>

        <span className={styles.status}>
          <span className={styles.statusDot} />
          INTERACTIVE
        </span>
      </div>

      {/* Interactive experiment area */}
      <div className={styles.stage}>
        {children}
      </div>

      {/* Experiment information */}
      <div className={styles.cardContent}>
        <span className={styles.category}>
          {category}
        </span>

        <h3>{title}</h3>

        <p>{description}</p>

        <div className={styles.technology}>
          <span className={styles.codeIcon}>
            {"</>"}
          </span>

          {technology}
        </div>
      </div>
    </article>
  );
}

// ==========================================
// EXPERIMENT 01 — MAGNETIC FIELD
//
// Uses requestAnimationFrame and linear
// interpolation for smooth cursor tracking.
//
// Updates the DOM directly to avoid unnecessary
// React re-renders during mouse movement.
//
// Mobile compatible and respects reduced motion.
// ==========================================

function MagneticField() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [activated, setActivated] = useState(false);

  // ==========================================
  // MOVEMENT REFERENCES
  //
  // Current = where the button currently is.
  // Target = where the button wants to move.
  // ==========================================

  const current = useRef({
    x: 0,
    y: 0,
  });

  const target = useRef({
    x: 0,
    y: 0,
  });

  const animationRef = useRef<number | null>(null);

  // ==========================================
  // ANIMATION SETTINGS
  // ==========================================

  const attractionStrength = 0.45;

  const maxDistanceX = 75;
  const maxDistanceY = 55;

  // ==========================================
  // SMOOTH ANIMATION ENGINE
  // ==========================================

  function startAnimation() {
    // Prevent multiple animation loops from
    // running at the same time.

    if (animationRef.current !== null) return;

    let previousTime = 0;

    function animate(time: number) {
      const button = buttonRef.current;

      if (!button) {
        animationRef.current = null;
        return;
      }

      // Normalize animation speed across
      // different monitor refresh rates.

      const delta = previousTime
        ? Math.min(time - previousTime, 50)
        : 16.67;

      previousTime = time;

      // Higher values create faster tracking.
      // Lower values create softer movement.

      const smoothing = 1 - Math.exp(-18 * delta / 1000);

      // Linear interpolation:
      // Gradually move toward the target position.

      current.current.x +=
        (target.current.x - current.current.x) *
        smoothing;

      current.current.y +=
        (target.current.y - current.current.y) *
        smoothing;

      // Calculate the remaining distance.

      const distance = Math.hypot(
        target.current.x - current.current.x,
        target.current.y - current.current.y,
      );

      // Stop the animation once the button
      // has reached its destination.

      if (distance < 0.05) {
        current.current = {
          ...target.current,
        };

        button.style.transform = `
          translate3d(
            ${current.current.x}px,
            ${current.current.y}px,
            0
          )
        `;

        animationRef.current = null;

        return;
      }

      // Apply movement directly to the button.

      button.style.transform = `
        translate3d(
          ${current.current.x}px,
          ${current.current.y}px,
          0
        )
      `;

      // Continue on the next animation frame.

      animationRef.current =
        requestAnimationFrame(animate);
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
    // Disable magnetic movement on touchscreens
    // so it does not interfere with scrolling.

    if (event.pointerType !== "mouse") return;

    // Respect accessibility preferences.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      resetPosition();
      return;
    }

    // Measure the stationary experiment area,
    // NOT the moving button.
    //
    // This prevents unstable position calculations.

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    // Calculate the mouse position relative
    // to the center of the magnetic field.

    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;

    // Use a soft movement limit instead of
    // abruptly stopping at a hard boundary.

    target.current = {
      x:
        Math.tanh(
          (mouseX * attractionStrength) / maxDistanceX,
        ) * maxDistanceX,

      y:
        Math.tanh(
          (mouseY * attractionStrength) / maxDistanceY,
        ) * maxDistanceY,
    };

    startAnimation();
  }

  // ==========================================
  // RETURN TO CENTER
  // ==========================================

  function resetPosition() {
    target.current = {
      x: 0,
      y: 0,
    };

    // Immediately reset for reduced-motion users.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

      current.current = { x: 0, y: 0 };

      if (buttonRef.current) {
        buttonRef.current.style.transform =
          "translate3d(0, 0, 0)";
      }

      return;
    }

    // Smoothly return to the original position.

    startAnimation();
  }

  // ==========================================
  // ANIMATION CLEANUP
  //
  // Prevents animation loops from continuing
  // after leaving the About Me page.
  // ==========================================

  useEffect(() => {
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, []);

  // ==========================================
  // MAGNETIC FIELD INTERFACE
  // ==========================================

  return (
    <div
      className={styles.magneticArea}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
    >
      {/* Decorative magnetic field rings */}

      <div className={styles.magneticRingOne} />
      <div className={styles.magneticRingTwo} />
      <div className={styles.magneticRingThree} />

      {/* Interactive magnetic button */}

      <button
        ref={buttonRef}
        type="button"
        aria-pressed={activated}
        className={styles.magneticButton}
        onClick={() =>
          setActivated((previous) => !previous)
        }
      >
        {activated ? "FIELD ACTIVE" : "ATTRACT"}
      </button>

      {/* Desktop and mobile instructions */}

      <span className={styles.stageHint}>
        MOVE OR TAP TO INTERACT
      </span>
    </div>
  );
}

// ==========================================
// EXPERIMENT 02 — PARTICLE ENGINE
//
// Uses the HTML Canvas API to draw particles
// and connections between nearby particles.
//
// requestAnimationFrame creates the animation.
// ResizeObserver maintains mobile compatibility.
// ==========================================

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

function ParticleEngine() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pointer = useRef({
    x: -1000,
    y: -1000,
  });

  const [running, setRunning] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;

    let particles: Particle[] = [];

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    // Resize the canvas without making it blurry
    // on high-resolution mobile screens.
    function resize() {
      if (!canvas || !ctx) return;

      const bounds = canvas.getBoundingClientRect();

      width = bounds.width;
      height = bounds.height;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2,
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer particles on smaller screens.
      const count = width < 350 ? 24 : 36;

      particles = Array.from(
        { length: count },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.5) * 0.65,
        }),
      );

      draw();
    }

    // Draw particles and connecting lines.
    function draw() {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          2,
          0,
          Math.PI * 2,
        );

        ctx.fillStyle = "#2dd4bf";
        ctx.fill();

        // Connect particles that are close together.
        for (
          let i = index + 1;
          i < particles.length;
          i++
        ) {
          const other = particles[i];

          const distance = Math.hypot(
            particle.x - other.x,
            particle.y - other.y,
          );

          if (distance < 75) {
            ctx.beginPath();

            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle =
              `rgba(45, 212, 191, ${
                (1 - distance / 75) * 0.35
              })`;

            ctx.stroke();
          }
        }
      });
    }

    function animate() {
      if (running && !motionPreference.matches) {
        particles.forEach((particle) => {
          // Calculate distance from the pointer.
          const dx = particle.x - pointer.current.x;
          const dy = particle.y - pointer.current.y;

          const distance = Math.hypot(dx, dy);

          // Repel nearby particles.
          if (distance < 65 && distance > 0) {
            particle.x +=
              (dx / distance) * 1.5;

            particle.y +=
              (dy / distance) * 1.5;
          }

          particle.x += particle.vx;
          particle.y += particle.vy;

          // Bounce off canvas boundaries.
          if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
          }

          if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
          }

          particle.x = Math.max(
            0,
            Math.min(width, particle.x),
          );

          particle.y = Math.max(
            0,
            Math.min(height, particle.y),
          );
        });

        draw();
      }

      frame = requestAnimationFrame(animate);
    }

    const observer = new ResizeObserver(resize);

    observer.observe(canvas);

    resize();

    frame = requestAnimationFrame(animate);

    // Cleanup prevents memory leaks when
    // navigating away from the About page.
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running]);

  function handlePointerMove(
    event: PointerEvent<HTMLCanvasElement>,
  ) {
    const bounds =
      event.currentTarget.getBoundingClientRect();

    pointer.current = {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    };
  }

  function clearPointer() {
    pointer.current = {
      x: -1000,
      y: -1000,
    };
  }

  return (
    <div className={styles.particleArea}>
      <canvas
        ref={canvasRef}
        className={styles.particleCanvas}
        aria-label="Animated interactive particle network"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={clearPointer}
        onPointerUp={clearPointer}
        onPointerCancel={clearPointer}
      />

      <button
        type="button"
        className={styles.smallButton}
        onClick={() => setRunning(!running)}
      >
        {running ? "Ⅱ Pause" : "▷ Resume"}
      </button>
    </div>
  );
}

// ==========================================
// EXPERIMENT 03 — TYPOGRAPHY ENGINE
//
// React state controls which animation
// is applied to the displayed text.
// ==========================================

function TypographyEngine() {
  const effects = [
    "Pulse",
    "Wave",
    "Glitch",
  ] as const;

  type Effect = (typeof effects)[number];

  const [effect, setEffect] =
    useState<Effect>("Wave");

  return (
    <div className={styles.typographyArea}>
      <div
        className={`
          ${styles.experimentalText}
          ${styles[effect.toLowerCase()]}
        `}
      >
        {"CREATE".split("").map((letter, index) => (
          <span
            key={index}
            style={{
              animationDelay: `${index * 0.09}s`,
            }}
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Animation selection buttons */}
      <div className={styles.controlRow}>
        {effects.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={effect === item}
            className={`
              ${styles.controlButton}
              ${effect === item ? styles.selected : ""}
            `}
            onClick={() => setEffect(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// EXPERIMENT 04 — GRAVITY SANDBOX
//
// Simulates gravity, velocity, and bouncing.
//
// The animation only runs while the object
// is moving, reducing unnecessary processing.
// ==========================================

function GravitySandbox() {
  const ballRef = useRef<HTMLDivElement>(null);

  const areaRef = useRef<HTMLDivElement>(null);

  const animationRef = useRef<number | null>(null);

  function launchBall() {
    const ball = ballRef.current;
    const area = areaRef.current;

    if (!ball || !area) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      return;
    }

    // Stop the previous animation before
    // launching the ball again.
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
    }

    let position = 0;
    let velocity = -12;

    const gravity = 0.42;
    const bounce = 0.72;

    let previousTime = 0;

    function animate(time: number) {
      if (!ball || !area) return;

      // Normalize movement across refresh rates.
      const delta = previousTime
        ? Math.min((time - previousTime) / 16.67, 2)
        : 1;

      previousTime = time;

      velocity += gravity * delta;
      position += velocity * delta;

      // Prevent the ball from leaving the stage.
      const ceiling = Math.max(
        0,
        area.clientHeight - ball.offsetHeight,
      );

      if (position < -ceiling) {
        position = -ceiling;
        velocity = Math.abs(velocity) * bounce;
      }

      // Simulate impact with the floor.
      if (position >= 0) {
        position = 0;
        velocity = -Math.abs(velocity) * bounce;

        // Stop once the bounce becomes negligible.
        if (Math.abs(velocity) < 0.8) {
          ball.style.transform = "translateY(0)";
          animationRef.current = null;
          return;
        }
      }

      ball.style.transform =
        `translateY(${position}px)`;

      animationRef.current =
        requestAnimationFrame(animate);
    }

    animationRef.current =
      requestAnimationFrame(animate);
  }

  // Cleanup when the component unmounts.
  useEffect(() => {
    return () => {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className={styles.gravityArea}>
      <div
        ref={areaRef}
        className={styles.gravityChamber}
      >
        <div
          ref={ballRef}
          className={styles.gravityBall}
        />

        <div className={styles.gravityFloor} />
      </div>

      <button
        type="button"
        className={styles.smallButton}
        onClick={launchBall}
      >
        ↑ Launch Object
      </button>
    </div>
  );
}

// ==========================================
// EXPERIMENT 05 — SPATIAL GEOMETRY
//
// Creates a cube using six individual faces.
//
// Buttons control the cube's rotation.
// Works with both mouse and touch input.
// ==========================================

function SpatialGeometry() {
  const [rotation, setRotation] = useState({
    x: -25,
    y: 35,
  });

  const faces = [
    "front",
    "back",
    "left",
    "right",
    "top",
    "bottom",
  ];

  return (
    <div className={styles.geometryArea}>
      <div className={styles.cubeScene}>
        <div
          className={styles.cube}
          style={{
            transform: `
              rotateX(${rotation.x}deg)
              rotateY(${rotation.y}deg)
            `,
          }}
        >
          {faces.map((face, index) => (
            <div
              key={face}
              className={`
                ${styles.cubeFace}
                ${styles[face]}
              `}
            >
              0{index + 1}
            </div>
          ))}
        </div>
      </div>

      <div className={styles.controlRow}>
        <button
          type="button"
          aria-label="Rotate cube left"
          className={styles.controlButton}
          onClick={() =>
            setRotation((previous) => ({
              ...previous,
              y: previous.y - 45,
            }))
          }
        >
          ←
        </button>

        <button
          type="button"
          aria-label="Rotate cube upward"
          className={styles.controlButton}
          onClick={() =>
            setRotation((previous) => ({
              ...previous,
              x: previous.x + 45,
            }))
          }
        >
          ↑
        </button>

        <button
          type="button"
          className={styles.controlButton}
          onClick={() =>
            setRotation({
              x: -25,
              y: 35,
            })
          }
        >
          Reset
        </button>

        <button
          type="button"
          aria-label="Rotate cube right"
          className={styles.controlButton}
          onClick={() =>
            setRotation((previous) => ({
              ...previous,
              y: previous.y + 45,
            }))
          }
        >
          →
        </button>
      </div>
    </div>
  );
}

// ==========================================
// EXPERIMENT 06 — INTERFACE MORPHING
//
// Demonstrates how React state can change
// the geometry of a component while CSS
// handles smooth transitions.
// ==========================================

function InterfaceMorphing() {
  const shapes = [
    "Circle",
    "Square",
    "Pill",
  ] as const;

  type Shape = (typeof shapes)[number];

  const [shape, setShape] =
    useState<Shape>("Circle");

  return (
    <div className={styles.morphArea}>
      <div
        className={`
          ${styles.morphObject}
          ${styles[shape.toLowerCase()]}
        `}
      >
        <span>{"</>"}</span>
      </div>

      <div className={styles.controlRow}>
        {shapes.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={shape === item}
            className={`
              ${styles.controlButton}
              ${shape === item ? styles.selected : ""}
            `}
            onClick={() => setShape(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// MAIN EXPERIMENTAL ZONE SECTION
//
// Combines all six experiments into a
// responsive gallery.
// ==========================================

export default function ExperimentalZone() {
  return (
    <section
      id="experiments"
      className={styles.section}
      aria-labelledby="experiments-heading"
    >
      <div className={styles.container}>

        {/* Section introduction */}
        <header className={styles.sectionHeader}>
          <div className={styles.eyebrow}>
            <span />
            04 / CREATIVE EXPERIMENTATION
          </div>

          <h2 id="experiments-heading">
            The Experimental{" "}
            <span>Zone.</span>
          </h2>

          <p>
            A collection of interactive experiments
            exploring the possibilities of code,
            motion, logic, and digital creativity.
          </p>
        </header>

        {/* Gallery identification */}
        <div className={styles.galleryHeader}>
          <div className={styles.galleryStatus}>
            <span className={styles.statusDot} />
            EXPERIMENTAL SYSTEMS ONLINE
          </div>

          <span>06 MODULES AVAILABLE</span>
        </div>

        {/* Responsive experiment gallery */}
        <div className={styles.grid}>
          <ExperimentCard
            number="01"
            title="Magnetic Field"
            category="POINTER INTERACTION"
            description="Exploring spatial awareness through reactive pointer tracking and dynamic movement."
            technology="Pointer Events"
          >
            <MagneticField />
          </ExperimentCard>

          <ExperimentCard
            number="02"
            title="Particle Engine"
            category="GENERATIVE GRAPHICS"
            description="A dynamic network of particles that respond to movement within their environment."
            technology="Canvas API"
          >
            <ParticleEngine />
          </ExperimentCard>

          <ExperimentCard
            number="03"
            title="Typography Engine"
            category="MOTION DESIGN"
            description="Transforming static typography into expressive and animated digital experiences."
            technology="CSS Animations"
          >
            <TypographyEngine />
          </ExperimentCard>

          <ExperimentCard
            number="04"
            title="Gravity Sandbox"
            category="PHYSICS SIMULATION"
            description="Simulating gravity, velocity, momentum, and energy loss through mathematical logic."
            technology="JavaScript Physics"
          >
            <GravitySandbox />
          </ExperimentCard>

          <ExperimentCard
            number="05"
            title="Spatial Geometry"
            category="THREE-DIMENSIONAL SPACE"
            description="Exploring perspective, rotation, and spatial relationships through interactive geometry."
            technology="CSS 3D Transforms"
          >
            <SpatialGeometry />
          </ExperimentCard>

          <ExperimentCard
            number="06"
            title="Interface Morphing"
            category="DYNAMIC COMPONENTS"
            description="Creating fluid transformations between interface states using reusable component logic."
            technology="React State"
          >
            <InterfaceMorphing />
          </ExperimentCard>
        </div>

        {/* Section footer */}
        <div className={styles.sectionFooter}>
          <span>
            <span className={styles.statusDot} />
            ALL EXPERIMENTS OPERATIONAL
          </span>

          <span>
            EXPERIMENT. BUILD. EVOLVE.
          </span>
        </div>

      </div>
    </section>
  );
}
