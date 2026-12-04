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
// SHARED VISIBILITY OBSERVER
//
// Detects whether an experiment is visible,
// whether the browser tab is active, and
// whether reduced motion is enabled.
//
// Each experiment can independently manage
// its animation using this helper.
// ==========================================

function observeAnimation(
  element: HTMLElement,
  onChange: (canAnimate: boolean) => void,
) {
  let visible = false;

  const motionQuery = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  );

  function update() {
    onChange(
      visible &&
        !document.hidden &&
        !motionQuery.matches,
    );
  }

  const observer =
    typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            update();
          },
          {
            threshold: 0,
          },
        )
      : null;

  if (observer) {
    observer.observe(element);
  } else {
    visible = true;
  }

  document.addEventListener(
    "visibilitychange",
    update,
  );

  motionQuery.addEventListener(
    "change",
    update,
  );

  update();

  // Remove observers and event listeners
  // when the experiment is unmounted.

  return () => {
    observer?.disconnect();

    document.removeEventListener(
      "visibilitychange",
      update,
    );

    motionQuery.removeEventListener(
      "change",
      update,
    );
  };
}

// ==========================================
// REUSABLE EXPERIMENT CARD
//
// Maintains a consistent appearance across
// all six interactive experiments.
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
      <div className={styles.cardHeader}>
        <span>EXP / {number}</span>

        <span className={styles.status}>
          <span
            className={styles.statusDot}
            aria-hidden="true"
          />

          INTERACTIVE
        </span>
      </div>

      {/* Interactive experiment stage */}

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
          <span
            className={styles.codeIcon}
            aria-hidden="true"
          >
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
// Preserves the smooth movement system
// we previously developed.
//
// No React state updates are required
// while the button follows the mouse.
// ==========================================

function MagneticField() {
  const areaRef = useRef<HTMLDivElement>(null);

  const buttonRef =
    useRef<HTMLButtonElement>(null);

  const [activated, setActivated] =
    useState(false);

  const current = useRef({
    x: 0,
    y: 0,
  });

  const target = useRef({
    x: 0,
    y: 0,
  });

  const animationRef =
    useRef<number | null>(null);

  const canAnimate = useRef(false);

  // Original movement settings.
  // These preserve the existing feel.

  const attractionStrength = 0.45;

  const maxDistanceX = 75;
  const maxDistanceY = 55;

  // ========================================
  // SMOOTH MOVEMENT ENGINE
  // ========================================

  function startAnimation() {
    if (
      animationRef.current !== null ||
      !canAnimate.current ||
      document.hidden
    ) {
      return;
    }

    let previousTime = 0;

    function animate(time: number) {
      animationRef.current = null;

      const button = buttonRef.current;

      if (
        !button ||
        !canAnimate.current ||
        document.hidden
      ) {
        return;
      }

      // Normalize movement across
      // different display refresh rates.

      const delta = previousTime
        ? Math.min(time - previousTime, 50)
        : 16.67;

      previousTime = time;

      // Original exponential smoothing.

      const smoothing =
        1 - Math.exp((-18 * delta) / 1000);

      current.current.x +=
        (target.current.x - current.current.x) *
        smoothing;

      current.current.y +=
        (target.current.y - current.current.y) *
        smoothing;

      const distance = Math.hypot(
        target.current.x - current.current.x,
        target.current.y - current.current.y,
      );

      // Stop requesting frames once
      // the destination has been reached.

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

        return;
      }

      button.style.transform = `
        translate3d(
          ${current.current.x}px,
          ${current.current.y}px,
          0
        )
      `;

      animationRef.current =
        requestAnimationFrame(animate);
    }

    animationRef.current =
      requestAnimationFrame(animate);
  }

  // ========================================
  // POINTER TRACKING
  // ========================================

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    // Touchscreens retain normal scrolling.

    if (
      event.pointerType !== "mouse" ||
      !canAnimate.current
    ) {
      return;
    }

    // Measure the stationary container
    // instead of the moving button.

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const centerX =
      bounds.left + bounds.width / 2;

    const centerY =
      bounds.top + bounds.height / 2;

    const mouseX = event.clientX - centerX;
    const mouseY = event.clientY - centerY;

    // Soft movement boundaries prevent
    // abrupt stops and jumpy behavior.

    target.current = {
      x:
        Math.tanh(
          (mouseX * attractionStrength) /
            maxDistanceX,
        ) * maxDistanceX,

      y:
        Math.tanh(
          (mouseY * attractionStrength) /
            maxDistanceY,
        ) * maxDistanceY,
    };

    startAnimation();
  }

  // Return smoothly to the center.

  function resetPosition() {
    target.current = {
      x: 0,
      y: 0,
    };

    startAnimation();
  }

  // ========================================
  // VISIBILITY AND CLEANUP
  // ========================================

  useEffect(() => {
    const area = areaRef.current;
    const button = buttonRef.current;

    if (!area || !button) return;

    function resetImmediately() {
      if (animationRef.current !== null) {
        cancelAnimationFrame(
          animationRef.current,
        );

        animationRef.current = null;
      }

      current.current = { x: 0, y: 0 };
      target.current = { x: 0, y: 0 };

      if (button) {
        button.style.transform =
          "translate3d(0, 0, 0)";
      }
    }

    const cleanup = observeAnimation(
      area,
      (allowed) => {
        canAnimate.current = allowed;

        if (!allowed) {
          resetImmediately();
        }
      },
    );

    window.addEventListener(
      "blur",
      resetImmediately,
    );

    return () => {
      cleanup();

      window.removeEventListener(
        "blur",
        resetImmediately,
      );

      resetImmediately();
    };
  }, []);

  return (
    <div
      ref={areaRef}
      className={styles.magneticArea}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
    >
      <div
        className={styles.magneticRingOne}
        aria-hidden="true"
      />

      <div
        className={styles.magneticRingTwo}
        aria-hidden="true"
      />

      <div
        className={styles.magneticRingThree}
        aria-hidden="true"
      />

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

      <span className={styles.stageHint}>
        MOVE OR TAP TO INTERACT
      </span>
    </div>
  );
}

// ==========================================
// EXPERIMENT 02 — PARTICLE ENGINE
//
// PERFORMANCE IMPROVEMENTS:
//
// - No animation frames while paused.
// - Preserves existing particle positions.
// - Automatically pauses off-screen.
// - Reduced mobile rendering resolution.
// - Batched particle drawing.
// - Squared-distance calculations.
// - Time-based movement.
// ==========================================

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const PARTICLE_CONFIG = {
  desktopCount: 36,
  mobileCount: 24,

  connectionDistance: 75,
  pointerDistance: 65,

  speed: 0.65,
  repulsion: 1.5,

  desktopDPR: 1.5,
  mobileDPR: 1.25,

  desktopFPS: 60,
  mobileFPS: 30,

  radius: 2,
};

function ParticleEngine() {
  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const pointer = useRef({
    x: -1000,
    y: -1000,
  });

  const [running, setRunning] =
    useState(true);

  // References allow the animation engine
  // to remain independent of React renders.

  const runningRef = useRef(true);

  const playbackRef = useRef<
    (() => void) | null
  >(null);

  // ========================================
  // PARTICLE ANIMATION ENGINE
  //
  // This effect initializes only once.
  // Pausing no longer recreates particles.
  // ========================================

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let width = 0;
    let height = 0;

    let frame: number | null = null;

    let lastFrameTime = 0;
    let accumulatedTime = 0;

    let canAnimate = false;

    let particles: Particle[] = [];

    const mobileQuery = window.matchMedia(
      "(max-width: 640px), (pointer: coarse)",
    );

    // Squared distances avoid unnecessary
    // square-root calculations.

    const connectionDistanceSquared =
      PARTICLE_CONFIG.connectionDistance ** 2;

    const pointerDistanceSquared =
      PARTICLE_CONFIG.pointerDistance ** 2;

    // ======================================
    // CREATE INDIVIDUAL PARTICLES
    // ======================================

    function createParticle(): Particle {
      return {
        x: Math.random() * width,
        y: Math.random() * height,

        vx:
          (Math.random() - 0.5) *
          PARTICLE_CONFIG.speed,

        vy:
          (Math.random() - 0.5) *
          PARTICLE_CONFIG.speed,
      };
    }

    // ======================================
    // DRAW PARTICLE CONNECTIONS
    // ======================================

    function drawConnections() {
      if (!ctx) return;

      ctx.lineWidth = 1;

      for (
        let i = 0;
        i < particles.length;
        i++
      ) {
        const particle = particles[i];

        for (
          let j = i + 1;
          j < particles.length;
          j++
        ) {
          const other = particles[j];

          const dx = particle.x - other.x;
          const dy = particle.y - other.y;

          const distanceSquared =
            dx * dx + dy * dy;

          // Only calculate the actual distance
          // when particles are close enough.

          if (
            distanceSquared >=
            connectionDistanceSquared
          ) {
            continue;
          }

          const distance =
            Math.sqrt(distanceSquared);

          const opacity =
            (1 -
              distance /
                PARTICLE_CONFIG.connectionDistance) *
            0.35;

          ctx.beginPath();

          ctx.moveTo(
            particle.x,
            particle.y,
          );

          ctx.lineTo(
            other.x,
            other.y,
          );

          ctx.strokeStyle =
            `rgba(45, 212, 191, ${opacity})`;

          ctx.stroke();
        }
      }
    }

    // ======================================
    // DRAW ALL PARTICLES IN ONE PATH
    //
    // Instead of calling fill() for every
    // particle, draw them together.
    // ======================================

    function drawParticles() {
      if (!ctx) return;

      ctx.beginPath();

      for (const particle of particles) {
        ctx.moveTo(
          particle.x +
            PARTICLE_CONFIG.radius,
          particle.y,
        );

        ctx.arc(
          particle.x,
          particle.y,
          PARTICLE_CONFIG.radius,
          0,
          Math.PI * 2,
        );
      }

      ctx.fillStyle = "#2dd4bf";

      ctx.fill();
    }

    function draw() {
      if (!ctx || !width || !height) return;

      ctx.clearRect(
        0,
        0,
        width,
        height,
      );

      drawConnections();
      drawParticles();
    }

    // ======================================
    // RESPONSIVE CANVAS RESIZING
    //
    // Preserve existing particle positions
    // instead of generating a new network
    // whenever the screen changes size.
    // ======================================

    function resize() {
      if (!canvas || !ctx) return;

      const bounds =
        canvas.getBoundingClientRect();

      if (!bounds.width || !bounds.height) {
        return;
      }

      const previousWidth = width;
      const previousHeight = height;

      width = bounds.width;
      height = bounds.height;

      const maximumDPR = mobileQuery.matches
        ? PARTICLE_CONFIG.mobileDPR
        : PARTICLE_CONFIG.desktopDPR;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        maximumDPR,
      );

      const pixelWidth = Math.round(
        width * dpr,
      );

      const pixelHeight = Math.round(
        height * dpr,
      );

      // Only resize the drawing buffer
      // when its dimensions actually change.

      if (canvas.width !== pixelWidth) {
        canvas.width = pixelWidth;
      }

      if (canvas.height !== pixelHeight) {
        canvas.height = pixelHeight;
      }

      ctx.setTransform(
        pixelWidth / width,
        0,
        0,
        pixelHeight / height,
        0,
        0,
      );

      // Scale existing particle positions
      // to match the resized canvas.

      if (previousWidth && previousHeight) {
        for (const particle of particles) {
          particle.x *=
            width / previousWidth;

          particle.y *=
            height / previousHeight;
        }
      }

      const count =
        mobileQuery.matches || width < 350
          ? PARTICLE_CONFIG.mobileCount
          : PARTICLE_CONFIG.desktopCount;

      // Add or remove particles only
      // when the required count changes.

      while (particles.length < count) {
        particles.push(createParticle());
      }

      if (particles.length > count) {
        particles.length = count;
      }

      draw();
    }

    // ======================================
    // UPDATE PARTICLE PHYSICS
    // ======================================

    function updateParticles(delta: number) {
      for (const particle of particles) {
        const dx =
          particle.x - pointer.current.x;

        const dy =
          particle.y - pointer.current.y;

        const distanceSquared =
          dx * dx + dy * dy;

        // Repel particles near the pointer.

        if (
          distanceSquared <
            pointerDistanceSquared &&
          distanceSquared > 0
        ) {
          const distance =
            Math.sqrt(distanceSquared);

          particle.x +=
            (dx / distance) *
            PARTICLE_CONFIG.repulsion *
            delta;

          particle.y +=
            (dy / distance) *
            PARTICLE_CONFIG.repulsion *
            delta;
        }

        // Time-based movement keeps particle
        // speed consistent at different FPS.

        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        // Bounce off the canvas boundaries.

        if (particle.x < 0) {
          particle.x = 0;

          particle.vx =
            Math.abs(particle.vx);
        } else if (particle.x > width) {
          particle.x = width;

          particle.vx =
            -Math.abs(particle.vx);
        }

        if (particle.y < 0) {
          particle.y = 0;

          particle.vy =
            Math.abs(particle.vy);
        } else if (particle.y > height) {
          particle.y = height;

          particle.vy =
            -Math.abs(particle.vy);
        }
      }
    }

    // ======================================
    // FRAME-RATE CONTROL
    //
    // Desktop targets 60 FPS.
    // Mobile targets 30 FPS.
    //
    // Accumulated time helps maintain
    // consistent movement across displays.
    // ======================================

    function animate(timestamp: number) {
      frame = null;

      if (
        !runningRef.current ||
        !canAnimate ||
        document.hidden
      ) {
        return;
      }

      const fps = mobileQuery.matches
        ? PARTICLE_CONFIG.mobileFPS
        : PARTICLE_CONFIG.desktopFPS;

      const interval = 1000 / fps;

      if (!lastFrameTime) {
        lastFrameTime = timestamp;
      }

      const elapsed = Math.min(
        timestamp - lastFrameTime,
        50,
      );

      lastFrameTime = timestamp;

      accumulatedTime += elapsed;

      if (
        accumulatedTime >= interval - 0.5
      ) {
        const delta = Math.min(
          accumulatedTime / (1000 / 60),
          3,
        );

        accumulatedTime = 0;

        updateParticles(delta);
        draw();
      }

      frame = requestAnimationFrame(
        animate,
      );
    }

    // ======================================
    // START AND STOP ANIMATION
    // ======================================

    function stopAnimation() {
      if (frame !== null) {
        cancelAnimationFrame(frame);

        frame = null;
      }

      lastFrameTime = 0;
      accumulatedTime = 0;
    }

    function updatePlayback() {
      if (
        !runningRef.current ||
        !canAnimate ||
        document.hidden
      ) {
        stopAnimation();

        pointer.current = {
          x: -1000,
          y: -1000,
        };

        return;
      }

      // Prevent duplicate animation loops.

      if (frame === null) {
        frame = requestAnimationFrame(
          animate,
        );
      }
    }

    playbackRef.current = updatePlayback;

    // Automatically manage visibility.

    const cleanupVisibility =
      observeAnimation(
        canvas,
        (allowed) => {
          canAnimate = allowed;

          updatePlayback();
        },
      );

    // Responsive canvas sizing.

    const resizeObserver =
      new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    mobileQuery.addEventListener(
      "change",
      resize,
    );

    resize();

    // ======================================
    // CLEANUP
    // ======================================

    return () => {
      stopAnimation();

      cleanupVisibility();

      resizeObserver.disconnect();

      mobileQuery.removeEventListener(
        "change",
        resize,
      );

      playbackRef.current = null;

      particles = [];
    };
  }, []);

  // ========================================
  // PAUSE AND RESUME
  //
  // Updates the animation engine without
  // destroying the canvas or its particles.
  // ========================================

  function togglePlayback() {
    const nextRunning =
      !runningRef.current;

    runningRef.current = nextRunning;

    setRunning(nextRunning);

    playbackRef.current?.();
  }

  // ========================================
  // POINTER INTERACTION
  // ========================================

  function handlePointerMove(
    event: PointerEvent<HTMLCanvasElement>,
  ) {
    if (!runningRef.current) return;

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
        aria-label="Interactive particle network"
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={clearPointer}
        onPointerUp={clearPointer}
        onPointerCancel={clearPointer}
      />

      <button
        type="button"
        className={styles.smallButton}
        onClick={togglePlayback}
      >
        {running ? "Ⅱ Pause" : "▷ Resume"}
      </button>
    </div>
  );
}

// ==========================================
// EXPERIMENT 03 — TYPOGRAPHY ENGINE
//
// CSS handles the animations.
//
// IntersectionObserver pauses the animation
// when the experiment is outside the viewport.
// ==========================================

const typographyEffects = [
  "Pulse",
  "Wave",
  "Glitch",
] as const;

type TypographyEffect =
  (typeof typographyEffects)[number];

function TypographyEngine() {
  const areaRef =
    useRef<HTMLDivElement>(null);

  const [effect, setEffect] =
    useState<TypographyEffect>("Wave");

  useEffect(() => {
    const area = areaRef.current;

    if (!area) return;

    return observeAnimation(
      area,
      (allowed) => {
        area.style.setProperty(
          "--experiment-animation-state",
          allowed ? "running" : "paused",
        );
      },
    );
  }, []);

  return (
    <div
      ref={areaRef}
      className={styles.typographyArea}
    >
      <div
        aria-label="Create"
        className={`
          ${styles.experimentalText}
          ${styles[effect.toLowerCase()]}
        `}
      >
        {"CREATE".split("").map(
          (letter, index) => (
            <span
              key={index}
              aria-hidden="true"
              style={{
                animationDelay:
                  `${index * 0.09}s`,
              }}
            >
              {letter}
            </span>
          ),
        )}
      </div>

      <div className={styles.controlRow}>
        {typographyEffects.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={effect === item}
            className={`
              ${styles.controlButton}
              ${
                effect === item
                  ? styles.selected
                  : ""
              }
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
// PERFORMANCE:
//
// Chamber dimensions are measured once
// before launching instead of every frame.
//
// The simulation stops when the ball settles,
// leaves the viewport, or the tab is hidden.
// ==========================================

function GravitySandbox() {
  const ballRef =
    useRef<HTMLDivElement>(null);

  const areaRef =
    useRef<HTMLDivElement>(null);

  const animationRef =
    useRef<number | null>(null);

  const canAnimate = useRef(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  // ========================================
  // LAUNCH THE BALL
  // ========================================

  function launchBall() {
    const ball = ballRef.current;
    const area = areaRef.current;

    if (
      !ball ||
      !area ||
      !canAnimate.current ||
      document.hidden
    ) {
      return;
    }

    // Cancel any previous simulation.

    if (animationRef.current !== null) {
      cancelAnimationFrame(
        animationRef.current,
      );

      animationRef.current = null;
    }

    // Measure the chamber once.
    // Avoid layout measurements every frame.

    const ceiling = Math.max(
      0,
      area.clientHeight - ball.offsetHeight,
    );

    if (!ceiling) return;

    let position = 0;
    let velocity = -12;

    const gravity = 0.42;
    const bounce = 0.72;

    let previousTime = 0;

    // Return to the starting position.

    ball.style.transform =
      "translate3d(0, 0, 0)";

    // Only request a dedicated rendering
    // layer while the ball is moving.

    ball.style.willChange = "transform";

    function animate(time: number) {
      animationRef.current = null;

      if (
        !ball ||
        !canAnimate.current ||
        document.hidden
      ) {
        if (ball) {
          ball.style.transform =
            "translate3d(0, 0, 0)";

          ball.style.willChange = "auto";
        }

        return;
      }

      const delta = previousTime
        ? Math.min(
            (time - previousTime) / 16.67,
            2,
          )
        : 1;

      previousTime = time;

      // Update velocity and position.

      velocity += gravity * delta;

      position += velocity * delta;

      // Bounce against the ceiling.

      if (position < -ceiling) {
        position = -ceiling;

        velocity =
          Math.abs(velocity) * bounce;
      }

      // Bounce against the floor.

      if (position >= 0) {
        position = 0;

        velocity =
          -Math.abs(velocity) * bounce;

        // Stop when the remaining movement
        // is too small to be noticeable.

        if (Math.abs(velocity) < 0.8) {
          ball.style.transform =
            "translate3d(0, 0, 0)";

          ball.style.willChange = "auto";

          return;
        }
      }

      ball.style.transform =
        `translate3d(0, ${position}px, 0)`;

      animationRef.current =
        requestAnimationFrame(animate);
    }

    animationRef.current =
      requestAnimationFrame(animate);
  }

  // ========================================
  // VISIBILITY AND MOTION PREFERENCES
  // ========================================

  useEffect(() => {
    const area = areaRef.current;
    const ball = ballRef.current;

    if (!area || !ball) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    function updateMotionPreference() {
      setReducedMotion(
        motionQuery.matches,
      );
    }

    function stopSimulation() {
      if (animationRef.current !== null) {
        cancelAnimationFrame(
          animationRef.current,
        );

        animationRef.current = null;
      }

      if (ball) {
        ball.style.transform =
          "translate3d(0, 0, 0)";

        ball.style.willChange = "auto";
      }
    }

    const cleanup = observeAnimation(
      area,
      (allowed) => {
        canAnimate.current = allowed;

        if (!allowed) {
          stopSimulation();
        }
      },
    );

    updateMotionPreference();

    motionQuery.addEventListener(
      "change",
      updateMotionPreference,
    );

    // Reset if the chamber changes size
    // during an active simulation.

    const resizeObserver =
      new ResizeObserver(() => {
        if (animationRef.current !== null) {
          stopSimulation();
        }
      });

    resizeObserver.observe(area);

    return () => {
      cleanup();

      resizeObserver.disconnect();

      motionQuery.removeEventListener(
        "change",
        updateMotionPreference,
      );

      stopSimulation();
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
          aria-hidden="true"
        />

        <div
          className={styles.gravityFloor}
          aria-hidden="true"
        />
      </div>

      <button
        type="button"
        className={styles.smallButton}
        onClick={launchBall}
        disabled={reducedMotion}
      >
        {reducedMotion
          ? "Motion Disabled"
          : "↑ Launch Object"}
      </button>
    </div>
  );
}

// ==========================================
// EXPERIMENT 05 — SPATIAL GEOMETRY
//
// This experiment already performs well.
//
// It only updates when a visitor presses
// one of the rotation controls.
//
// No continuous animation loop is needed.
// ==========================================

const cubeFaces = [
  "front",
  "back",
  "left",
  "right",
  "top",
  "bottom",
];

const defaultRotation = {
  x: -25,
  y: 35,
};

function SpatialGeometry() {
  const [rotation, setRotation] =
    useState(defaultRotation);

  return (
    <div className={styles.geometryArea}>
      <div
        className={styles.cubeScene}
        aria-hidden="true"
      >
        <div
          className={styles.cube}
          style={{
            transform: `
              rotateX(${rotation.x}deg)
              rotateY(${rotation.y}deg)
            `,
          }}
        >
          {cubeFaces.map((face, index) => (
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
          aria-label="Reset cube rotation"
          className={styles.controlButton}
          onClick={() =>
            setRotation({
              ...defaultRotation,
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
// CSS handles the shape transitions.
//
// React only updates when a visitor selects
// a different shape.
//
// No continuous animation is required.
// ==========================================

const interfaceShapes = [
  "Circle",
  "Square",
  "Pill",
] as const;

type InterfaceShape =
  (typeof interfaceShapes)[number];

function InterfaceMorphing() {
  const [shape, setShape] =
    useState<InterfaceShape>("Circle");

  return (
    <div className={styles.morphArea}>
      <div
        aria-hidden="true"
        className={`
          ${styles.morphObject}
          ${styles[shape.toLowerCase()]}
        `}
      >
        <span>{"</>"}</span>
      </div>

      <div className={styles.controlRow}>
        {interfaceShapes.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={shape === item}
            className={`
              ${styles.controlButton}
              ${
                shape === item
                  ? styles.selected
                  : ""
              }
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
// MAIN EXPERIMENTAL ZONE
//
// Combines all six independent experiments
// into the original responsive gallery.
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
            <span aria-hidden="true" />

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
            <span
              className={styles.statusDot}
              aria-hidden="true"
            />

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
            <span
              className={styles.statusDot}
              aria-hidden="true"
            />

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
