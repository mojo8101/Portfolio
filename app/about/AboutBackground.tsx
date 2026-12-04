"use client";

import { useEffect, useRef } from "react";
import styles from "./AboutBackground.module.css";

// Defines the properties that every particle contains.
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export default function AboutBackground() {
  // References allow us to access HTML elements directly.
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const background = backgroundRef.current;

    // Stop if the elements are not available.
    if (!canvas || !background) return;

    // Canvas rendering context used to draw particles.
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // ==========================================
    // CONFIGURATION
    // Change these values to customize the effect.
    // ==========================================

    const config = {
      desktopParticles: 65,
      mobileParticles: 24,
      connectionDistance: 125,
      mouseDistance: 160,
      particleSpeed: 0.25,
      particleColor: "rgba(45, 212, 191, 0.65)",
      lineColor: "45, 212, 191",
    };

    // Detect mobile devices and accessibility preferences.
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let width = 0;
    let height = 0;
    let animationId = 0;

    let particles: Particle[] = [];

    // Stores the current mouse position.
    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    // ==========================================
    // CREATE PARTICLES
    // ==========================================

    function createParticles() {
      const particleCount = mobileQuery.matches
        ? config.mobileParticles
        : config.desktopParticles;

      particles = Array.from(
        { length: particleCount },
        () => ({
          // Random starting position.
          x: Math.random() * width,
          y: Math.random() * height,

          // Random movement direction.
          vx: (Math.random() - 0.5) * config.particleSpeed,
          vy: (Math.random() - 0.5) * config.particleSpeed,

          // Random particle size.
          size: Math.random() * 1.6 + 0.5,
        }),
      );
    }

    // ==========================================
    // RESIZE CANVAS
    // Keeps the canvas responsive and sharp.
    // ==========================================

    function resizeCanvas() {
      if (!canvas || !ctx) return;

      width = window.innerWidth;
      height = window.innerHeight;

      // Limit pixel density to improve performance.
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    }

    // ==========================================
    // MOUSE TRACKING
    // Updates CSS variables and particle positions.
    // ==========================================

    function handlePointerMove(event: PointerEvent) {
      if (
        !background ||
        event.pointerType === "touch" ||
        motionQuery.matches
      ) {
        return;
      }

      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;

      // These variables control the cursor glow.
      background.style.setProperty(
        "--mouse-x",
        `${mouse.x}px`,
      );

      background.style.setProperty(
        "--mouse-y",
        `${mouse.y}px`,
      );

      background.style.setProperty(
        "--cursor-opacity",
        "1",
      );

      // Calculate how far the mouse is from the center.
      const offsetX = (mouse.x / width - 0.5) * 20;
      const offsetY = (mouse.y / height - 0.5) * 12;

      // Move the perspective grid slightly.
      background.style.setProperty(
        "--grid-x",
        `${offsetX}px`,
      );

      background.style.setProperty(
        "--grid-y",
        `${offsetY}px`,
      );
    }

    // Reset mouse interaction when the pointer leaves.
    function handlePointerLeave() {
      mouse.active = false;

      background?.style.setProperty(
        "--cursor-opacity",
        "0",
      );

      background?.style.setProperty("--grid-x", "0px");
      background?.style.setProperty("--grid-y", "0px");
    }

    // ==========================================
    // DRAW PARTICLES
    // ==========================================

    function drawParticles() {
      if (!ctx) return;

      particles.forEach((particle) => {
        ctx.beginPath();

        ctx.arc(
          particle.x,
          particle.y,
          particle.size,
          0,
          Math.PI * 2,
        );

        ctx.fillStyle = config.particleColor;
        ctx.fill();
      });
    }

    // ==========================================
    // UPDATE PARTICLE MOVEMENT
    // ==========================================

    function updateParticles() {
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce particles off the screen boundaries.
        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
          particle.x = Math.max(0, Math.min(width, particle.x));
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
          particle.y = Math.max(0, Math.min(height, particle.y));
        }

        // Gently push nearby particles away from the mouse.
        if (mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (
            distance < config.mouseDistance &&
            distance > 0
          ) {
            const force =
              (1 - distance / config.mouseDistance) * 0.45;

            particle.x += (dx / distance) * force;
            particle.y += (dy / distance) * force;
          }
        }
      });
    }

    // ==========================================
    // CONNECT NEARBY PARTICLES
    // Creates the neural network appearance.
    // ==========================================

    function drawConnections() {
      if (!ctx) return;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;

          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < config.connectionDistance) {
            // Connections become more transparent
            // as the particles move farther apart.
            const opacity =
              (1 - distance / config.connectionDistance) *
              0.16;

            ctx.beginPath();

            ctx.strokeStyle =
              `rgba(${config.lineColor}, ${opacity})`;

            ctx.lineWidth = 0.7;

            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    // ==========================================
    // CONNECT PARTICLES TO THE MOUSE
    // ==========================================

    function drawMouseConnections() {
      if (!ctx || !mouse.active) return;

      particles.forEach((particle) => {
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.mouseDistance) {
          const opacity =
            (1 - distance / config.mouseDistance) * 0.35;

          ctx.beginPath();

          ctx.strokeStyle =
            `rgba(${config.lineColor}, ${opacity})`;

          ctx.lineWidth = 0.8;

          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(particle.x, particle.y);
          ctx.stroke();
        }
      });
    }

    // ==========================================
    // RENDER A SINGLE FRAME
    // ==========================================

    function renderFrame() {
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      drawConnections();
      drawParticles();
      drawMouseConnections();
    }

    // ==========================================
    // MAIN ANIMATION LOOP
    // requestAnimationFrame synchronizes with
    // the browser's refresh cycle.
    // ==========================================

    function animate() {
      updateParticles();
      renderFrame();

      animationId = requestAnimationFrame(animate);
    }

    // Start or stop animation depending on preferences.
    function startAnimation() {
      cancelAnimationFrame(animationId);

      if (motionQuery.matches || document.hidden) {
        handlePointerLeave();
        renderFrame();
        return;
      }

      animate();
    }

    // Rebuild the canvas when the screen size changes.
    function handleResize() {
      resizeCanvas();
      startAnimation();
    }

    // ==========================================
    // INITIALIZE BACKGROUND
    // ==========================================

    resizeCanvas();
    startAnimation();

    window.addEventListener("resize", handleResize);

    window.addEventListener(
      "pointermove",
      handlePointerMove,
    );

    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave,
    );

    window.addEventListener("blur", handlePointerLeave);

    document.addEventListener(
      "visibilitychange",
      startAnimation,
    );

    motionQuery.addEventListener("change", startAnimation);

    // ==========================================
    // CLEANUP
    // Prevents animations and event listeners
    // from continuing after leaving the page.
    // ==========================================

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", handleResize);

      window.removeEventListener(
        "pointermove",
        handlePointerMove,
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );

      window.removeEventListener("blur", handlePointerLeave);

      document.removeEventListener(
        "visibilitychange",
        startAnimation,
      );

      motionQuery.removeEventListener(
        "change",
        startAnimation,
      );
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className={styles.background}
      aria-hidden="true"
    >
      {/* Animated atmospheric lighting */}
      <div className={styles.ambientOne} />
      <div className={styles.ambientTwo} />
      <div className={styles.ambientThree} />

      {/* Futuristic perspective grid */}
      <div className={styles.gridContainer}>
        <div className={styles.grid} />
      </div>

      {/* Interactive neural particle network */}
      <canvas
        ref={canvasRef}
        className={styles.canvas}
      />

      {/* Mouse-following illumination */}
      <div className={styles.cursorGlow} />

      {/* Darkens the edges for a cinematic appearance */}
      <div className={styles.vignette} />
    </div>
  );
}
