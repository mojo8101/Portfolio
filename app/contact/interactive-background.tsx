"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  size: number;
  depth: number;
  opacity: number;
  phase: number;
  twinkleSpeed: number;
};

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const smoothMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];
    let animationFrame: number | undefined;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const createParticles = () => {
      const count = width < 768 ? 35 : 100;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.2 + 0.4,
        depth: Math.random() * 0.9 + 0.1,
        opacity: Math.random() * 0.65 + 0.15,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: Math.random() * 0.003 + 0.001,
      }));
    };

    const drawParticles = (time: number) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        const x = particle.x - smoothMouse.current.x * 45 * particle.depth;
        const y = particle.y - smoothMouse.current.y * 30 * particle.depth;
        const opacity =
          particle.opacity *
          (0.65 +
            Math.sin(time * particle.twinkleSpeed + particle.phase) * 0.35);
        const glowSize = particle.size * 8;
        const gradient = context.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          glowSize,
        );

        gradient.addColorStop(0, `rgba(45, 212, 191, ${opacity})`);
        gradient.addColorStop(1, "rgba(45, 212, 191, 0)");
        context.fillStyle = gradient;
        context.beginPath();
        context.arc(x, y, glowSize, 0, Math.PI * 2);
        context.fill();

        context.beginPath();
        context.arc(x, y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(150, 255, 245, ${opacity})`;
        context.fill();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      createParticles();
      drawParticles(0);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = (event.clientX / width) * 2 - 1;
      mouse.current.y = (event.clientY / height) * 2 - 1;
    };

    const animate = (time: number) => {
      smoothMouse.current.x +=
        (mouse.current.x - smoothMouse.current.x) * 0.035;
      smoothMouse.current.y +=
        (mouse.current.y - smoothMouse.current.y) * 0.035;

      drawParticles(time);
      animationFrame = window.requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    window.addEventListener("mousemove", handleMouseMove);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationFrame !== undefined) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#020617]" />
      <div className="absolute -left-[15%] -top-[20%] h-[750px] w-[750px] rounded-full bg-[#0D9488]/25 blur-[170px]" />
      <div className="absolute -right-[15%] -top-[5%] h-[700px] w-[700px] rounded-full bg-[#38BDF8]/20 blur-[160px]" />
      <div className="absolute left-[20%] top-[25%] h-[500px] w-[800px] rounded-full bg-[#0D9488]/10 blur-[180px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#38BDF8_1px,transparent_1px),linear-gradient(to_bottom,#38BDF8_1px,transparent_1px)] opacity-[0.04] [background-size:50px_50px]" />
      <div className="absolute bottom-[25%] left-1/2 h-[3px] w-[65%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#2DD4BF]/40 to-transparent blur-[4px]" />
      <div className="absolute bottom-[8%] left-1/2 h-[220px] w-[120%] -translate-x-1/2 rounded-full bg-[#94A3B8]/5 blur-[90px]" />

      <svg
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[300px] w-[55%] opacity-95"
        viewBox="0 0 800 300"
        preserveAspectRatio="none"
      >
        <path
          d="M0 300 L0 210 L90 145 L150 190 L245 75 L310 150 L400 45 L470 135 L560 90 L650 170 L720 120 L800 175 L800 300 Z"
          fill="#020B12"
        />
      </svg>

      <svg
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-[320px] w-[55%] opacity-95"
        viewBox="0 0 800 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 300 L0 175 L80 120 L155 180 L240 80 L320 145 L420 40 L500 135 L580 90 L660 160 L730 110 L800 150 L800 300 Z"
          fill="#020B12"
        />
      </svg>

      <div className="absolute bottom-[105px] left-1/2 h-px w-[75%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#0D9488]/40 to-transparent blur-[2px]" />
      <div className="absolute bottom-0 left-0 h-[28%] w-full bg-gradient-to-t from-[#020617] via-[#06141B]/80 to-transparent" />
      <div className="absolute bottom-[5%] left-1/2 h-[100px] w-[45%] -translate-x-1/2 rounded-full bg-[#2DD4BF]/10 blur-[50px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_10%,rgba(2,6,23,0.15)_55%,rgba(2,6,23,0.85)_100%)]" />
    </div>
  );
}
