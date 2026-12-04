"use client";

import { useEffect, useRef } from "react";
import styles from "./AboutBackground.module.css";

// ==========================================
// DIGITAL NEXUS BACKGROUND — OPTIMIZED
//
// Features:
// - Responsive particle network
// - Frame rate limiting
// - Time-based particle movement
// - Batched canvas drawing
// - Optimized mouse tracking
// - Responsive pixel density
// - Debounced resizing
// - Browser visibility detection
// - Reduced-motion accessibility
// - Automatic cleanup
// ==========================================


// ==========================================
// PARTICLE INTERFACE
//
// Defines the information stored for each
// individual particle.
// ==========================================

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}


// ==========================================
// BACKGROUND CONFIGURATION
//
// Adjust these values to customize the
// appearance and performance.
// ==========================================

const CONFIG = {
  // Particle quantities.
  desktopParticles: 65,
  mobileParticles: 24,

  // Maximum rendering frame rates.
  desktopFPS: 60,
  mobileFPS: 30,

  // Canvas resolution limits.
  desktopDPR: 1.5,
  mobileDPR: 1.25,

  // Particle interaction distances.
  connectionDistance: 125,
  mouseDistance: 160,

  // Particle movement speed.
  particleSpeed: 0.25,

  // Particle and connection colors.
  particleColor: "rgba(45, 212, 191, 0.65)",
  lineColor: "45, 212, 191",

  // Wait before resizing the canvas.
  resizeDelay: 150,
};


// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AboutBackground() {

  // Direct references to HTML elements.
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);


  useEffect(() => {

    const canvas = canvasRef.current;
    const background = backgroundRef.current;

    if (!canvas || !background) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;


    // ======================================
    // DEVICE AND ACCESSIBILITY DETECTION
    // ======================================

    const mobileQuery = window.matchMedia(
      "(max-width: 768px)"
    );

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const pointerQuery = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)"
    );


    // ======================================
    // INTERNAL ANIMATION VARIABLES
    //
    // These variables do not use React state.
    // This prevents React from re-rendering
    // the component during every frame.
    // ======================================

    let width = 0;
    let height = 0;

    let animationId = 0;
    let pointerAnimationId = 0;

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;

    let lastFrameTime = 0;

    let particles: Particle[] = [];


    // Precalculate squared distances.
    // Avoids unnecessary square root calculations.

    const connectionDistanceSquared =
      CONFIG.connectionDistance ** 2;

    const mouseDistanceSquared =
      CONFIG.mouseDistance ** 2;


    // Stores the latest pointer position.

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };


    // ======================================
    // CREATE A SINGLE PARTICLE
    // ======================================

    function createParticle(): Particle {
      return {
        x: Math.random() * width,
        y: Math.random() * height,

        vx:
          (Math.random() - 0.5) *
          CONFIG.particleSpeed,

        vy:
          (Math.random() - 0.5) *
          CONFIG.particleSpeed,

        size: Math.random() * 1.6 + 0.5,
      };
    }


    // ======================================
    // UPDATE PARTICLE QUANTITY
    //
    // Keeps existing particles instead of
    // rebuilding everything on resize.
    // ======================================

    function updateParticleCount() {

      const targetCount = mobileQuery.matches
        ? CONFIG.mobileParticles
        : CONFIG.desktopParticles;

      while (particles.length < targetCount) {
        particles.push(createParticle());
      }

      if (particles.length > targetCount) {
        particles.length = targetCount;
      }

    }


    // ======================================
    // RESIZE CANVAS
    //
    // Limits resolution to reduce the number
    // of pixels the browser must render.
    // ======================================

    function resizeCanvas() {

      if (!canvas || !ctx || !background) return;

      const previousWidth = width;
      const previousHeight = height;

      width = background.clientWidth;
      height = background.clientHeight;

      if (width <= 0 || height <= 0) return;


      // Use a lower pixel density on mobile.

      const maxDPR = mobileQuery.matches
        ? CONFIG.mobileDPR
        : CONFIG.desktopDPR;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        maxDPR
      );


      // Calculate actual canvas resolution.

      const canvasWidth = Math.round(width * dpr);
      const canvasHeight = Math.round(height * dpr);


      // Only resize when dimensions change.

      if (canvas.width !== canvasWidth) {
        canvas.width = canvasWidth;
      }

      if (canvas.height !== canvasHeight) {
        canvas.height = canvasHeight;
      }


      // Draw using normal CSS pixel coordinates.

      ctx.setTransform(
        canvasWidth / width,
        0,
        0,
        canvasHeight / height,
        0,
        0
      );


      // Preserve existing particle positions
      // when the screen changes size.

      if (previousWidth > 0 && previousHeight > 0) {

        const scaleX = width / previousWidth;
        const scaleY = height / previousHeight;

        for (const particle of particles) {

          particle.x *= scaleX;
          particle.y *= scaleY;

        }

      }

      updateParticleCount();

    }


    // ======================================
    // APPLY POINTER EFFECTS
    //
    // CSS variables are updated no more than
    // once per browser animation frame.
    // ======================================

    function applyPointerEffects() {

      pointerAnimationId = 0;

      if (!background || !mouse.active) return;

      if (width <= 0 || height <= 0) return;


      // Position the cursor illumination.

      background.style.setProperty(
        "--mouse-x",
        `${mouse.x}px`
      );

      background.style.setProperty(
        "--mouse-y",
        `${mouse.y}px`
      );

      background.style.setProperty(
        "--cursor-opacity",
        "1"
      );


      // Calculate subtle grid movement.

      const offsetX =
        (mouse.x / width - 0.5) * 20;

      const offsetY =
        (mouse.y / height - 0.5) * 12;

      background.style.setProperty(
        "--grid-x",
        `${offsetX}px`
      );

      background.style.setProperty(
        "--grid-y",
        `${offsetY}px`
      );

    }


    // ======================================
    // POINTER TRACKING
    //
    // Store coordinates immediately, but
    // batch visual updates into one frame.
    // ======================================

    function handlePointerMove(event: PointerEvent) {

      if (
        event.pointerType === "touch" ||
        motionQuery.matches ||
        !pointerQuery.matches ||
        document.hidden
      ) {
        return;
      }

      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;


      // Avoid scheduling duplicate updates.

      if (!pointerAnimationId) {

        pointerAnimationId =
          requestAnimationFrame(applyPointerEffects);

      }

    }


    // ======================================
    // RESET POINTER INTERACTION
    // ======================================

    function handlePointerLeave() {

      mouse.active = false;

      cancelAnimationFrame(pointerAnimationId);
      pointerAnimationId = 0;

      background?.style.setProperty(
        "--cursor-opacity",
        "0"
      );

      background?.style.setProperty(
        "--grid-x",
        "0px"
      );

      background?.style.setProperty(
        "--grid-y",
        "0px"
      );

    }


    // ======================================
    // UPDATE PARTICLE MOVEMENT
    //
    // Delta controls movement based on time
    // rather than the display refresh rate.
    //
    // This keeps movement consistent on
    // 30Hz, 60Hz, and 144Hz displays.
    // ======================================

    function updateParticles(delta: number) {

      for (const particle of particles) {

        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;


        // Gently repel nearby particles.

        if (mouse.active) {

          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;

          const distanceSquared =
            dx * dx + dy * dy;


          // Only calculate the square root
          // if the particle is close enough.

          if (
            distanceSquared < mouseDistanceSquared &&
            distanceSquared > 0
          ) {

            const distance =
              Math.sqrt(distanceSquared);

            const force =
              (1 - distance / CONFIG.mouseDistance) *
              0.45 *
              delta;

            particle.x +=
              (dx / distance) * force;

            particle.y +=
              (dy / distance) * force;

          }

        }


        // Keep particles inside the viewport.

        if (particle.x < 0) {

          particle.x = 0;
          particle.vx = Math.abs(particle.vx);

        } else if (particle.x > width) {

          particle.x = width;
          particle.vx = -Math.abs(particle.vx);

        }

        if (particle.y < 0) {

          particle.y = 0;
          particle.vy = Math.abs(particle.vy);

        } else if (particle.y > height) {

          particle.y = height;
          particle.vy = -Math.abs(particle.vy);

        }

      }

    }


    // ======================================
    // DRAW PARTICLE CONNECTIONS
    //
    // Compare squared distances first.
    // This reduces expensive calculations
    // for particles that are far apart.
    // ======================================

    function drawConnections() {

      if (!ctx) return;

      ctx.lineWidth = 0.7;

      for (let i = 0; i < particles.length; i++) {

        const a = particles[i];

        for (let j = i + 1; j < particles.length; j++) {

          const b = particles[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;

          const distanceSquared =
            dx * dx + dy * dy;


          // Skip distant particles immediately.

          if (
            distanceSquared >=
            connectionDistanceSquared
          ) {
            continue;
          }

          const distance =
            Math.sqrt(distanceSquared);

          const opacity =
            (
              1 -
              distance / CONFIG.connectionDistance
            ) * 0.16;

          ctx.beginPath();

          ctx.strokeStyle =
            `rgba(${CONFIG.lineColor}, ${opacity})`;

          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);

          ctx.stroke();

        }

      }

    }


    // ======================================
    // DRAW ALL PARTICLES
    //
    // Draw every particle into one path,
    // then fill the entire path once.
    // ======================================

    function drawParticles() {

      if (!ctx) return;

      ctx.beginPath();

      ctx.fillStyle = CONFIG.particleColor;

      for (const particle of particles) {

        // Move to the next circle without
        // connecting it to the previous one.

        ctx.moveTo(
          particle.x + particle.size,
          particle.y
        );

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2
        );

      }

      // One fill operation for all particles.

      ctx.fill();

    }


    // ======================================
    // DRAW POINTER CONNECTIONS
    // ======================================

    function drawMouseConnections() {

      if (!ctx || !mouse.active) return;

      ctx.lineWidth = 0.8;

      for (const particle of particles) {

        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;

        const distanceSquared =
          dx * dx + dy * dy;

        if (
          distanceSquared >= mouseDistanceSquared
        ) {
          continue;
        }

        const distance =
          Math.sqrt(distanceSquared);

        const opacity =
          (
            1 -
            distance / CONFIG.mouseDistance
          ) * 0.35;

        ctx.beginPath();

        ctx.strokeStyle =
          `rgba(${CONFIG.lineColor}, ${opacity})`;

        ctx.moveTo(mouse.x, mouse.y);
        ctx.lineTo(particle.x, particle.y);

        ctx.stroke();

      }

    }


    // ======================================
    // RENDER A SINGLE CANVAS FRAME
    // ======================================

    function renderFrame() {

      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      drawConnections();
      drawParticles();
      drawMouseConnections();

    }


    // ======================================
    // MAIN ANIMATION LOOP
    //
    // Desktop: approximately 60 FPS maximum.
    // Mobile: approximately 30 FPS maximum.
    //
    // Frames are skipped when necessary.
    // ======================================

    function animate(timestamp: number) {

      animationId = 0;

      if (document.hidden || motionQuery.matches) {
        return;
      }

      animationId =
        requestAnimationFrame(animate);


      const targetFPS = mobileQuery.matches
        ? CONFIG.mobileFPS
        : CONFIG.desktopFPS;

      const frameInterval = 1000 / targetFPS;


      if (!lastFrameTime) {

        lastFrameTime = timestamp;

        return;

      }


      const elapsed = timestamp - lastFrameTime;


      // Skip unnecessary frames.

      if (elapsed < frameInterval - 0.5) {
        return;
      }


      // Normalize movement to a 60 FPS baseline.
      // Cap delta to prevent large movement jumps.

      const delta = Math.min(
        elapsed / (1000 / 60),
        3
      );

      lastFrameTime = timestamp;

      updateParticles(delta);
      renderFrame();

    }


    // ======================================
    // STOP ANIMATION
    // ======================================

    function stopAnimation() {

      cancelAnimationFrame(animationId);

      animationId = 0;
      lastFrameTime = 0;

    }


    // ======================================
    // START OR PAUSE ANIMATION
    //
    // Also controls CSS animation playback.
    // ======================================

    function startAnimation() {

      stopAnimation();

      const shouldPause =
        document.hidden || motionQuery.matches;

      background?.style.setProperty(
        "--animation-state",
        shouldPause ? "paused" : "running"
      );

      if (shouldPause) {

        handlePointerLeave();

        // Reduced-motion users still receive
        // a visible, static particle network.

        if (!document.hidden) {
          renderFrame();
        }

        return;

      }

      renderFrame();

      animationId =
        requestAnimationFrame(animate);

    }


    // ======================================
    // DEBOUNCED RESIZE HANDLER
    //
    // Waits briefly before resizing to avoid
    // rebuilding the canvas repeatedly.
    // ======================================

    function handleResize() {

      clearTimeout(resizeTimer);

      resizeTimer = setTimeout(() => {

        resizeCanvas();
        startAnimation();

      }, CONFIG.resizeDelay);

    }


    // ======================================
    // POINTER CAPABILITY CHANGES
    // ======================================

    function handlePointerChange() {

      if (!pointerQuery.matches) {
        handlePointerLeave();
      }

    }


    // ======================================
    // INITIALIZE BACKGROUND
    // ======================================

    resizeCanvas();
    startAnimation();


    // ======================================
    // EVENT LISTENERS
    // ======================================

    window.addEventListener(
      "resize",
      handleResize,
      { passive: true }
    );

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    window.addEventListener(
      "blur",
      handlePointerLeave
    );

    document.addEventListener(
      "visibilitychange",
      startAnimation
    );

    motionQuery.addEventListener(
      "change",
      startAnimation
    );

    mobileQuery.addEventListener(
      "change",
      handleResize
    );

    pointerQuery.addEventListener(
      "change",
      handlePointerChange
    );


    // ======================================
    // CLEANUP
    //
    // Prevents animations, timers, and event
    // listeners from continuing after the
    // visitor leaves the About Me page.
    // ======================================

    return () => {

      stopAnimation();

      cancelAnimationFrame(pointerAnimationId);

      clearTimeout(resizeTimer);

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      window.removeEventListener(
        "blur",
        handlePointerLeave
      );

      document.removeEventListener(
        "visibilitychange",
        startAnimation
      );

      motionQuery.removeEventListener(
        "change",
        startAnimation
      );

      mobileQuery.removeEventListener(
        "change",
        handleResize
      );

      pointerQuery.removeEventListener(
        "change",
        handlePointerChange
      );

    };

  }, []);


  // ==========================================
  // BACKGROUND VISUAL LAYERS
  // ==========================================

  return (

    <div
      ref={backgroundRef}
      className={styles.background}
      aria-hidden="true"
    >

      {/* Atmospheric lighting */}

      <div className={styles.ambientOne} />

      <div className={styles.ambientTwo} />

      <div className={styles.ambientThree} />


      {/* Futuristic perspective floor */}

      <div className={styles.gridContainer}>

        <div className={styles.grid} />

      </div>


      {/* Interactive particle network */}

      <canvas
        ref={canvasRef}
        className={styles.canvas}
      />


      {/* Mouse-following illumination */}

      <div className={styles.cursorGlow} />


      {/* Cinematic edge shading */}

      <div className={styles.vignette} />

    </div>

  );

}
