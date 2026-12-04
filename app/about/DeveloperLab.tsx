"use client";

import {
  useState,
  useRef,
  useEffect,
  useMemo,
  type CSSProperties,
  type PointerEvent,
} from "react";

import Image from "next/image";

import {
  FiCode,
  FiCopy,
  FiCheck,
  FiRefreshCw,
  FiSliders,
  FiLayers,
  FiMonitor,
  FiZap,
} from "react-icons/fi";

import styles from "./DeveloperLab.module.css";

// ==========================================
// TYPESCRIPT CONFIGURATION
// Defines every customizable card property.
// ==========================================

type LabSettings = {
  primary: string;
  secondary: string;
  radius: number;
  glow: number;
  rotationX: number;
  rotationY: number;
  floating: boolean;
};

type Tilt = {
  x: number;
  y: number;
};

// ==========================================
// PERFORMANCE CONFIGURATION
// Controls the interactive mouse movement.
// ==========================================

const TILT_CONFIG = {
  strength: 18,
  smoothing: 18,
  threshold: 0.02,
};

// ==========================================
// DEFAULT CONFIGURATION
// ==========================================

const defaultSettings: LabSettings = {
  primary: "#2dd4bf",
  secondary: "#22d3ee",
  radius: 24,
  glow: 35,
  rotationX: 8,
  rotationY: -12,
  floating: true,
};

// ==========================================
// DESIGN PRESETS
// Stored outside the component so they are
// not recreated during React renders.
// ==========================================

const presets: {
  name: string;
  settings: LabSettings;
}[] = [
  {
    name: "Nexus",
    settings: defaultSettings,
  },
  {
    name: "Cyber",
    settings: {
      primary: "#a855f7",
      secondary: "#ec4899",
      radius: 12,
      glow: 55,
      rotationX: 12,
      rotationY: -18,
      floating: true,
    },
  },
  {
    name: "Arctic",
    settings: {
      primary: "#38bdf8",
      secondary: "#e0f2fe",
      radius: 32,
      glow: 25,
      rotationX: 5,
      rotationY: 8,
      floating: true,
    },
  },
  {
    name: "Ember",
    settings: {
      primary: "#f97316",
      secondary: "#ef4444",
      radius: 18,
      glow: 45,
      rotationX: -8,
      rotationY: 12,
      floating: false,
    },
  },
];

// ==========================================
// REUSABLE SLIDER COMPONENT
// Used for radius, glow, and 3D rotation.
// ==========================================

type SliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (value: number) => void;
};

function Slider({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: SliderProps) {
  return (
    <label className={styles.sliderControl}>
      <div className={styles.sliderHeader}>
        <span>{label}</span>

        <strong>
          {value}
          {unit}
        </strong>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        aria-label={label}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
      />
    </label>
  );
}

// ==========================================
// CSS GENERATOR
//
// Kept outside the main component to separate
// code generation from interface rendering.
//
// The exported values match the preview's
// gradient, border, glow, and floating motion.
// ==========================================

function generateCSS(settings: LabSettings) {
  return `.component {
  background: linear-gradient(
    135deg,
    color-mix(in srgb, ${settings.primary} 19%, transparent),
    color-mix(in srgb, ${settings.secondary} 6%, transparent),
    #07111f
  );

  border: 1px solid
    color-mix(in srgb, ${settings.primary} 50%, transparent);

  border-radius: ${settings.radius}px;

  box-shadow:
    0 0 ${settings.glow}px
    color-mix(in srgb, ${settings.primary} 27%, transparent);

  transform:
    perspective(1000px)
    rotateX(${settings.rotationX}deg)
    rotateY(${settings.rotationY}deg);

  animation: ${
    settings.floating
      ? "float 5s ease-in-out infinite"
      : "none"
  };
}

${
  settings.floating
    ? `@keyframes float {
  0%, 100% {
    translate: 0 0;
  }

  50% {
    translate: 0 -8px;
  }
}

`
    : ""
}@media (prefers-reduced-motion: reduce) {
  .component {
    animation: none;
    transition: none;
  }
}`;
}

// ==========================================
// MAIN DEVELOPER LAB COMPONENT
// ==========================================

export default function DeveloperLab() {
  // ========================================
  // REACT STATE
  //
  // Only information that affects the actual
  // interface needs to be stored in state.
  // ========================================

  const [settings, setSettings] =
    useState<LabSettings>(defaultSettings);

  const [activePreset, setActivePreset] =
    useState("Nexus");

  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] =
    useState(false);

  // ========================================
  // DOM REFERENCES
  //
  // References allow us to update the preview
  // without re-rendering the entire lab.
  // ========================================

  const previewStageRef =
    useRef<HTMLDivElement>(null);

  const previewCardRef =
    useRef<HTMLDivElement>(null);

  const codeWindowRef =
    useRef<HTMLDivElement>(null);

  // ========================================
  // ANIMATION REFERENCES
  //
  // Unlike React state, changing a ref does
  // not trigger a component re-render.
  // ========================================

  const currentTilt = useRef<Tilt>({
    x: 0,
    y: 0,
  });

  const targetTilt = useRef<Tilt>({
    x: 0,
    y: 0,
  });

  const animationFrame = useRef(0);

  const lastFrameTime = useRef(0);

  const isVisible = useRef(false);

  const reducedMotion = useRef(false);

  const pointerEnabled = useRef(false);

  // Clipboard references.

  const copyTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  const copyRequest = useRef(0);

  // ========================================
  // MEMOIZED CSS OUTPUT
  //
  // Only regenerate the CSS when the actual
  // configuration changes.
  //
  // Mouse movement no longer affects this.
  // ========================================

  const generatedCSS = useMemo(
    () => generateCSS(settings),
    [settings],
  );

  const codeLines = useMemo(
    () => generatedCSS.split("\n"),
    [generatedCSS],
  );

  // ========================================
  // APPLY MOUSE TILT DIRECTLY TO THE CARD
  //
  // Updates two CSS variables instead of
  // triggering a React state update.
  // ========================================

  function applyTilt(tilt: Tilt) {
    const card = previewCardRef.current;

    if (!card) return;

    card.style.setProperty(
      "--mouse-rotate-x",
      `${tilt.x.toFixed(3)}deg`,
    );

    card.style.setProperty(
      "--mouse-rotate-y",
      `${tilt.y.toFixed(3)}deg`,
    );
  }

  // ========================================
  // STOP THE MOUSE ANIMATION
  // ========================================

  function stopTiltAnimation() {
    if (animationFrame.current) {
      cancelAnimationFrame(
        animationFrame.current,
      );
    }

    animationFrame.current = 0;
    lastFrameTime.current = 0;
  }

  // ========================================
  // RESET THE MOUSE TILT IMMEDIATELY
  //
  // Used when the preview leaves the screen,
  // the browser tab closes, or motion is
  // disabled.
  // ========================================

  function resetTiltImmediately() {
    stopTiltAnimation();

    currentTilt.current = {
      x: 0,
      y: 0,
    };

    targetTilt.current = {
      x: 0,
      y: 0,
    };

    applyTilt(currentTilt.current);
  }

  // ========================================
  // SMOOTH MOUSE ANIMATION
  //
  // requestAnimationFrame synchronizes the
  // movement with the browser's refresh rate.
  //
  // Time-based smoothing keeps the movement
  // consistent across different displays.
  // ========================================

  function animateTilt(timestamp: number) {
    animationFrame.current = 0;

    if (
      document.hidden ||
      !isVisible.current ||
      reducedMotion.current ||
      !pointerEnabled.current
    ) {
      resetTiltImmediately();
      return;
    }

    // Calculate the time since the last frame.

    const delta = lastFrameTime.current
      ? Math.min(
          timestamp - lastFrameTime.current,
          50,
        )
      : 1000 / 60;

    lastFrameTime.current = timestamp;

    // Exponential interpolation creates
    // smooth movement without overshooting.

    const smoothing =
      1 -
      Math.exp(
        (-TILT_CONFIG.smoothing * delta) /
          1000,
      );

    const current = currentTilt.current;
    const target = targetTilt.current;

    current.x +=
      (target.x - current.x) * smoothing;

    current.y +=
      (target.y - current.y) * smoothing;

    // Stop requesting animation frames once
    // the card reaches its target position.

    const finished =
      Math.abs(target.x - current.x) <
        TILT_CONFIG.threshold &&
      Math.abs(target.y - current.y) <
        TILT_CONFIG.threshold;

    if (finished) {
      current.x = target.x;
      current.y = target.y;

      applyTilt(current);

      lastFrameTime.current = 0;

      return;
    }

    applyTilt(current);

    animationFrame.current =
      requestAnimationFrame(animateTilt);
  }

  // ========================================
  // START THE ANIMATION ONLY WHEN NEEDED
  //
  // Prevents multiple animation loops from
  // running at the same time.
  // ========================================

  function startTiltAnimation() {
    if (
      animationFrame.current ||
      document.hidden ||
      !isVisible.current ||
      reducedMotion.current ||
      !pointerEnabled.current
    ) {
      return;
    }

    animationFrame.current =
      requestAnimationFrame(animateTilt);
  }

  // ========================================
  // INTERACTIVE MOUSE TRACKING
  //
  // Uses the stationary preview stage rather
  // than the moving card to calculate position.
  // ========================================

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    // Touchscreens do not need mouse tilt.

    if (
      event.pointerType !== "mouse" ||
      !pointerEnabled.current ||
      reducedMotion.current ||
      !isVisible.current ||
      document.hidden
    ) {
      return;
    }

    const bounds =
      event.currentTarget.getBoundingClientRect();

    if (!bounds.width || !bounds.height) {
      return;
    }

    // Normalize and limit the mouse position.

    const x = Math.max(
      0,
      Math.min(
        1,
        (event.clientX - bounds.left) /
          bounds.width,
      ),
    );

    const y = Math.max(
      0,
      Math.min(
        1,
        (event.clientY - bounds.top) /
          bounds.height,
      ),
    );

    targetTilt.current = {
      x: (0.5 - y) * TILT_CONFIG.strength,
      y: (x - 0.5) * TILT_CONFIG.strength,
    };

    startTiltAnimation();
  }

  // ========================================
  // RETURN TO THE CONFIGURED CARD ROTATION
  // when the mouse leaves the preview.
  // ========================================

  function handlePointerLeave() {
    targetTilt.current = {
      x: 0,
      y: 0,
    };

    startTiltAnimation();
  }

  // ========================================
  // VISIBILITY AND MOTION OPTIMIZATION
  //
  // Monitors:
  // - Whether the preview is on-screen.
  // - Whether the browser tab is active.
  // - Reduced-motion preferences.
  // - Mouse and touchscreen capabilities.
  // ========================================

  useEffect(() => {
    const stage = previewStageRef.current;
    const card = previewCardRef.current;

    if (!stage || !card) return;

    const motionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const pointerQuery = window.matchMedia(
      "(any-hover: hover) and (any-pointer: fine)",
    );

    // Reset animation references without
    // depending on React component renders.

    function resetAnimation() {
      if (animationFrame.current) {
        cancelAnimationFrame(
          animationFrame.current,
        );
      }

      animationFrame.current = 0;
      lastFrameTime.current = 0;

      currentTilt.current = { x: 0, y: 0 };
      targetTilt.current = { x: 0, y: 0 };

      card?.style.setProperty(
        "--mouse-rotate-x",
        "0deg",
      );

      card?.style.setProperty(
        "--mouse-rotate-y",
        "0deg",
      );
    }

    // Controls the continuous CSS animation.

    function updatePlayback() {
      const shouldAnimate =
        isVisible.current &&
        !document.hidden &&
        !reducedMotion.current;

      stage?.style.setProperty(
        "--lab-animation-state",
        shouldAnimate ? "running" : "paused",
      );

      if (
        !shouldAnimate ||
        !pointerEnabled.current
      ) {
        resetAnimation();
      }
    }

    // Cache browser preferences instead of
    // checking matchMedia on every mouse event.

    function updatePreferences() {
      reducedMotion.current =
        motionQuery.matches;

      pointerEnabled.current =
        pointerQuery.matches;

      updatePlayback();
    }

    updatePreferences();

    // Observe only the animated preview.
    // The rest of the lab remains interactive.

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible.current =
                entry.isIntersecting;

              updatePlayback();
            },
            {
              threshold: 0,
            },
          )
        : null;

    if (observer) {
      observer.observe(stage);
    } else {
      isVisible.current = true;
      updatePlayback();
    }

    motionQuery.addEventListener(
      "change",
      updatePreferences,
    );

    pointerQuery.addEventListener(
      "change",
      updatePreferences,
    );

    document.addEventListener(
      "visibilitychange",
      updatePlayback,
    );

    window.addEventListener(
      "blur",
      resetAnimation,
    );

    // ======================================
    // CLEANUP
    //
    // Prevents animations and listeners from
    // continuing after leaving the About page.
    // ======================================

    return () => {
      observer?.disconnect();

      motionQuery.removeEventListener(
        "change",
        updatePreferences,
      );

      pointerQuery.removeEventListener(
        "change",
        updatePreferences,
      );

      document.removeEventListener(
        "visibilitychange",
        updatePlayback,
      );

      window.removeEventListener(
        "blur",
        resetAnimation,
      );

      resetAnimation();
    };
  }, []);

  // ========================================
  // CLIPBOARD CLEANUP
  // ========================================

  useEffect(() => {
    return () => {
      // Invalidate unfinished clipboard requests.

      copyRequest.current += 1;

      if (copyTimer.current) {
        clearTimeout(copyTimer.current);
      }
    };
  }, []);

  // ========================================
  // CLEAR OLD CLIPBOARD FEEDBACK
  //
  // Prevents "Copied!" from remaining visible
  // after the configuration has changed.
  // ========================================

  function clearCopyFeedback() {
    copyRequest.current += 1;

    if (copyTimer.current) {
      clearTimeout(copyTimer.current);

      copyTimer.current = null;
    }

    setCopied(false);
    setCopyError(false);
  }

  // ========================================
  // UPDATE INDIVIDUAL SETTINGS
  // ========================================

  function updateSetting<
    K extends keyof LabSettings,
  >(
    key: K,
    value: LabSettings[K],
  ) {
    if (settings[key] === value) {
      return;
    }

    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setActivePreset("Custom");

    clearCopyFeedback();
  }

  // ========================================
  // APPLY A DESIGN PRESET
  // ========================================

  function applyPreset(
    name: string,
    newSettings: LabSettings,
  ) {
    setSettings({ ...newSettings });

    setActivePreset(name);

    clearCopyFeedback();
  }

  // ========================================
  // RESET THE LAB
  // ========================================

  function resetLab() {
    setSettings({ ...defaultSettings });

    setActivePreset("Nexus");

    resetTiltImmediately();

    clearCopyFeedback();
  }

  // ========================================
  // COPY GENERATED CSS
  //
  // Includes error handling for browsers
  // that restrict clipboard access.
  // ========================================

  async function copyCode() {
    clearCopyFeedback();

    const requestId = copyRequest.current;

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error(
          "Clipboard API unavailable",
        );
      }

      await navigator.clipboard.writeText(
        generatedCSS,
      );

      // Ignore outdated clipboard requests.

      if (
        requestId !== copyRequest.current
      ) {
        return;
      }

      setCopied(true);

      copyTimer.current = setTimeout(() => {
        setCopied(false);

        copyTimer.current = null;
      }, 2000);
    } catch {
      if (
        requestId !== copyRequest.current
      ) {
        return;
      }

      setCopied(false);
      setCopyError(true);

      // Select the generated code as a fallback
      // so visitors can copy it manually.

      const codeWindow = codeWindowRef.current;
      const selection = window.getSelection();

      if (codeWindow && selection) {
        const range = document.createRange();

        range.selectNodeContents(codeWindow);

        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }

  // ========================================
  // DYNAMIC CSS VARIABLES
  //
  // These represent the actual configuration.
  //
  // Mouse rotation is handled separately
  // through the preview card's DOM reference.
  // ========================================

  const previewStyles = {
    "--lab-primary": settings.primary,
    "--lab-secondary": settings.secondary,
    "--lab-radius": `${settings.radius}px`,
    "--lab-glow": `${settings.glow}px`,
    "--lab-rotate-x": `${settings.rotationX}deg`,
    "--lab-rotate-y": `${settings.rotationY}deg`,
  } as CSSProperties;

  return (
    <section
      id="developer-lab"
      className={styles.section}
      aria-labelledby="lab-heading"
    >
      <div className={styles.container}>
        {/* ================================
            SECTION INTRODUCTION
            ================================ */}

        <header className={styles.sectionHeader}>
          <div className={styles.sectionLabel}>
            <span aria-hidden="true" />

            03 / INTERACTIVE DEVELOPMENT
          </div>

          <h2
            id="lab-heading"
            className={styles.heading}
          >
            The Developer <span>Lab.</span>
          </h2>

          <p className={styles.description}>
            A space where design, logic, and
            experimentation come together.
            Customize a component and watch
            the code evolve in real time.
          </p>
        </header>

        {/* ================================
            MAIN LAB WORKSPACE
            ================================ */}

        <div className={styles.lab}>
          <div className={styles.labHeader}>
            <div className={styles.environmentStatus}>
              <span
                className={styles.statusDot}
                aria-hidden="true"
              />

              LIVE ENVIRONMENT
            </div>

            <div className={styles.labIdentifier}>
              LAB / 001
            </div>
          </div>

          <div className={styles.workspace}>
            {/* ==============================
                CONFIGURATION PANEL
                ============================== */}

            <aside
              className={styles.controlsPanel}
              aria-label="Component configuration"
            >
              <div className={styles.panelHeading}>
                <FiSliders aria-hidden="true" />

                CONFIGURATION
              </div>

              {/* DESIGN PRESETS */}

              <div className={styles.controlGroup}>
                <p className={styles.smallLabel}>
                  DESIGN PRESETS
                </p>

                <div className={styles.presetGrid}>
                  {presets.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      aria-pressed={
                        activePreset === preset.name
                      }
                      className={`${styles.presetButton} ${
                        activePreset === preset.name
                          ? styles.activePreset
                          : ""
                      }`}
                      onClick={() =>
                        applyPreset(
                          preset.name,
                          preset.settings,
                        )
                      }
                    >
                      <span
                        aria-hidden="true"
                        className={styles.presetSwatch}
                        style={{
                          background: `linear-gradient(
                            135deg,
                            ${preset.settings.primary},
                            ${preset.settings.secondary}
                          )`,
                        }}
                      />

                      {preset.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* COLOR CUSTOMIZATION */}

              <div className={styles.controlGroup}>
                <p className={styles.smallLabel}>
                  COLOR SYSTEM
                </p>

                <label className={styles.colorControl}>
                  <div>
                    <span>Primary Color</span>

                    <small>{settings.primary}</small>
                  </div>

                  <input
                    type="color"
                    aria-label="Primary color"
                    value={settings.primary}
                    onChange={(event) =>
                      updateSetting(
                        "primary",
                        event.target.value,
                      )
                    }
                  />
                </label>

                <label className={styles.colorControl}>
                  <div>
                    <span>Secondary Color</span>

                    <small>{settings.secondary}</small>
                  </div>

                  <input
                    type="color"
                    aria-label="Secondary color"
                    value={settings.secondary}
                    onChange={(event) =>
                      updateSetting(
                        "secondary",
                        event.target.value,
                      )
                    }
                  />
                </label>
              </div>

              {/* COMPONENT GEOMETRY */}

              <div className={styles.controlGroup}>
                <p className={styles.smallLabel}>
                  COMPONENT GEOMETRY
                </p>

                <Slider
                  label="Border Radius"
                  value={settings.radius}
                  min={0}
                  max={60}
                  unit="px"
                  onChange={(value) =>
                    updateSetting("radius", value)
                  }
                />

                <Slider
                  label="Glow Intensity"
                  value={settings.glow}
                  min={0}
                  max={80}
                  unit="px"
                  onChange={(value) =>
                    updateSetting("glow", value)
                  }
                />
              </div>

              {/* 3D TRANSFORMATIONS */}

              <div className={styles.controlGroup}>
                <p className={styles.smallLabel}>
                  3D TRANSFORMATION
                </p>

                <Slider
                  label="Rotation X"
                  value={settings.rotationX}
                  min={-35}
                  max={35}
                  unit="°"
                  onChange={(value) =>
                    updateSetting("rotationX", value)
                  }
                />

                <Slider
                  label="Rotation Y"
                  value={settings.rotationY}
                  min={-35}
                  max={35}
                  unit="°"
                  onChange={(value) =>
                    updateSetting("rotationY", value)
                  }
                />
              </div>

              {/* FLOATING ANIMATION TOGGLE */}

              <div className={styles.controlGroup}>
                <p className={styles.smallLabel}>
                  MOTION SYSTEM
                </p>

                <label className={styles.toggleControl}>
                  <span>Floating Animation</span>

                  <input
                    type="checkbox"
                    checked={settings.floating}
                    onChange={(event) =>
                      updateSetting(
                        "floating",
                        event.target.checked,
                      )
                    }
                  />

                  <span
                    className={styles.toggleTrack}
                    aria-hidden="true"
                  />
                </label>
              </div>

              {/* RESET CONFIGURATION */}

              <button
                type="button"
                className={styles.resetButton}
                onClick={resetLab}
              >
                <FiRefreshCw aria-hidden="true" />

                Reset Configuration
              </button>
            </aside>

            {/* ==============================
                LIVE PREVIEW AND CODE OUTPUT
                ============================== */}

            <div className={styles.outputPanel}>
              <div className={styles.previewHeader}>
                <div className={styles.panelHeading}>
                  <FiMonitor aria-hidden="true" />

                  LIVE PREVIEW
                </div>

                <span className={styles.renderBadge}>
                  <FiZap aria-hidden="true" />

                  REAL-TIME
                </span>
              </div>

              {/* ============================
                  INTERACTIVE PREVIEW STAGE
                  ============================ */}

              <div
                ref={previewStageRef}
                className={styles.previewStage}
                style={previewStyles}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                onPointerCancel={handlePointerLeave}
              >
                {/* Decorative background layers */}

                <div
                  className={styles.stageGlow}
                  aria-hidden="true"
                />

                <div
                  className={styles.stageGrid}
                  aria-hidden="true"
                />

                <div
                  className={styles.stageRing}
                  aria-hidden="true"
                />

                {/* Floating animation wrapper */}

                <div
                  className={`${styles.cardWrapper} ${
                    settings.floating
                      ? styles.floating
                      : ""
                  }`}
                >
                  {/* Customizable 3D component */}

                  <div
                    ref={previewCardRef}
                    className={styles.previewCard}
                  >
                    <div className={styles.cardTop}>
                      <span>COMPONENT / 001</span>

                      <FiLayers aria-hidden="true" />
                    </div>

                    {/* Existing custom JB logo */}

                    <div className={styles.logoContainer}>
                      <Image
                        src="/images/logo.svg"
                        alt="JB developer logo"
                        width={100}
                        height={100}
                        className={styles.logo}
                      />
                    </div>

                    <p className={styles.cardLabel}>
                      INTERACTIVE COMPONENT
                    </p>

                    <h3>Digital Lab</h3>

                    <p className={styles.cardDescription}>
                      Designed to evolve.
                    </p>

                    <div className={styles.cardBottom}>
                      <span aria-hidden="true" />

                      <p>BUILD / LEARN / CREATE</p>
                    </div>
                  </div>
                </div>

                <span className={styles.stageInstruction}>
                  MOVE YOUR CURSOR TO INTERACT
                </span>
              </div>

              {/* ============================
                  GENERATED CSS OUTPUT
                  ============================ */}

              <div className={styles.codePanel}>
                <div className={styles.codeHeader}>
                  <div className={styles.panelHeading}>
                    <FiCode aria-hidden="true" />

                    GENERATED CSS
                  </div>

                  <button
                    type="button"
                    className={styles.copyButton}
                    onClick={copyCode}
                  >
                    {copied ? (
                      <FiCheck aria-hidden="true" />
                    ) : (
                      <FiCopy aria-hidden="true" />
                    )}

                    {copied ? "Copied!" : "Copy Code"}
                  </button>
                </div>

                {/* Numbered and scrollable code */}

                <div
                  ref={codeWindowRef}
                  className={styles.codeWindow}
                  role="region"
                  aria-label="Generated CSS code"
                  tabIndex={0}
                >
                  {codeLines.map((line, index) => (
                    <div
                      key={index}
                      className={styles.codeLine}
                    >
                      <span
                        className={styles.lineNumber}
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>

                      <code>{line || " "}</code>
                    </div>
                  ))}
                </div>

                <div className={styles.codeFooter}>
                  <span>CSS / LIVE OUTPUT</span>

                  <span
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {copyError
                      ? "Copy unavailable — select code manually."
                      : copied
                        ? "Copied to clipboard"
                        : "Ready to export"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================
            DEVELOPMENT CONCEPTS
            ================================ */}

        <div className={styles.concepts}>
          <div className={styles.conceptCard}>
            <FiCode aria-hidden="true" />

            <div>
              <strong>React State</strong>

              <span>REAL-TIME UPDATES</span>
            </div>
          </div>

          <div className={styles.conceptCard}>
            <FiLayers aria-hidden="true" />

            <div>
              <strong>CSS Variables</strong>

              <span>DYNAMIC STYLING</span>
            </div>
          </div>

          <div className={styles.conceptCard}>
            <FiSliders aria-hidden="true" />

            <div>
              <strong>3D Transforms</strong>

              <span>INTERACTIVE DESIGN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
