"use client";

import { useEffect } from "react";

// Adds a mouse-position fill effect to selected buttons; visual styling lives in globals.css.
const interactiveSelector =
  "button:not(.deck-card-hitbox):not(.marker), a.btn-primary, a.btn-secondary";

export default function PointerFillEffect() {
  useEffect(() => {
    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) {
        return;
      }

      const button = event.target.closest<HTMLElement>(interactiveSelector);
      if (
        !button ||
        button.matches(":disabled") ||
        (event.relatedTarget instanceof Node &&
          button.contains(event.relatedTarget))
      ) {
        return;
      }

      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const radius = Math.hypot(
        Math.max(x, rect.width - x),
        Math.max(y, rect.height - y)
      );

      button.style.setProperty("--mouse-x", `${x}px`);
      button.style.setProperty("--mouse-y", `${y}px`);
      button.style.setProperty("--fill-radius", `${radius + 2}px`);
      button.classList.add("cursor-fill-button");
    };

    document.addEventListener("pointerover", handlePointerOver);
    return () => {
      document.removeEventListener("pointerover", handlePointerOver);
    };
  }, []);

  return null;
}
