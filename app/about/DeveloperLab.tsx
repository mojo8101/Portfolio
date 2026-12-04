"use client";

import {
  useState,
  useRef,
  useEffect,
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
// CONFIGURATION TYPE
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

// ==========================================
// DEFAULT CONFIGURATION
// Matches the existing portfolio theme.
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
// Each preset changes multiple settings
// at the same time.
// ==========================================

const presets = [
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
// Prevents us from repeating the same
// input structure for every control.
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
        onChange={(event) =>
          onChange(Number(event.target.value))
        }
      />

    </label>
  );
}

// ==========================================
// MAIN DEVELOPER LAB COMPONENT
// ==========================================

export default function DeveloperLab() {

  // Stores all customizable properties.

  const [settings, setSettings] =
    useState<LabSettings>(defaultSettings);

  // Tracks the currently selected preset.

  const [activePreset, setActivePreset] =
    useState("Nexus");

  // Tracks clipboard feedback.

  const [copied, setCopied] = useState(false);

  const [copyError, setCopyError] = useState(false);

  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  // Stores the clipboard feedback timer.

  const copyTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  // Clean up the timer when the component unmounts.

  useEffect(() => {
    return () => {
      if (copyTimer.current) {
        clearTimeout(copyTimer.current);
      }
    };
  }, []);

  // ==========================================
  // UPDATE INDIVIDUAL SETTINGS
  //
  // The generic type ensures each property
  // receives the correct type of value.
  // ==========================================

  function updateSetting<K extends keyof LabSettings>(
    key: K,
    value: LabSettings[K],
  ) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setActivePreset("Custom");
  }

  // ==========================================
  // APPLY A DESIGN PRESET
  // ==========================================

  function applyPreset(
    name: string,
    newSettings: LabSettings,
  ) {
    setSettings({ ...newSettings });
    setActivePreset(name);
  }

  // ==========================================
  // RESET THE LAB
  // ==========================================

  function resetLab() {
    setSettings({ ...defaultSettings });
    setActivePreset("Nexus");
    setMouseTilt({ x: 0, y: 0 });
  }

  // ==========================================
  // INTERACTIVE MOUSE TILT
  //
  // Calculates the mouse position relative
  // to the center of the preview area.
  // ==========================================

  function handlePointerMove(
    event: PointerEvent<HTMLDivElement>,
  ) {
    // Prevent mouse-based movement on touchscreens.

    if (event.pointerType !== "mouse") {
      return;
    }

    // Respect reduced-motion preferences.

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches
    ) {
      setMouseTilt({ x: 0, y: 0 });
      return;
    }

    const bounds =
      event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - bounds.left) / bounds.width;

    const y =
      (event.clientY - bounds.top) / bounds.height;

    setMouseTilt({
      x: (0.5 - y) * 18,
      y: (x - 0.5) * 18,
    });
  }

  // ==========================================
  // GENERATE LIVE CSS
  //
  // Template literals insert the current
  // settings directly into valid CSS.
  // ==========================================

  const generatedCSS = `.component {
  background: linear-gradient(
    135deg,
    ${settings.primary}30,
    ${settings.secondary}10,
    #07111f
  );

  border: 1px solid ${settings.primary}80;

  border-radius: ${settings.radius}px;

  box-shadow:
    0 0 ${settings.glow}px ${settings.primary}45;

  transform:
    perspective(1000px)
    rotateX(${settings.rotationX}deg)
    rotateY(${settings.rotationY}deg);

  animation: ${
    settings.floating
      ? "float 7s ease-in-out infinite"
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
    translate: 0 -12px;
  }
}

`
    : ""
}@media (prefers-reduced-motion: reduce) {
  .component {
    animation: none;
  }
}`;

  // ==========================================
  // COPY GENERATED CSS
  // ==========================================

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(
        generatedCSS,
      );

      setCopied(true);
      setCopyError(false);

      if (copyTimer.current) {
        clearTimeout(copyTimer.current);
      }

      copyTimer.current = setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch {
      setCopyError(true);
    }
  }

  // ==========================================
  // DYNAMIC CSS VARIABLES
  //
  // React sends the current settings to
  // our CSS module using custom properties.
  // ==========================================

  const previewStyles = {
    "--lab-primary": settings.primary,
    "--lab-secondary": settings.secondary,
    "--lab-radius": `${settings.radius}px`,
    "--lab-glow": `${settings.glow}px`,

    "--lab-rotate-x":
      `${settings.rotationX + mouseTilt.x}deg`,

    "--lab-rotate-y":
      `${settings.rotationY + mouseTilt.y}deg`,

  } as CSSProperties;

  return (
    <section
      id="developer-lab"
      className={styles.section}
      aria-labelledby="lab-heading"
    >

      <div className={styles.container}>

        {/* ==================================
            SECTION INTRODUCTION
            ================================== */}

        <header className={styles.sectionHeader}>

          <div className={styles.sectionLabel}>

            <span />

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

        {/* ==================================
            MAIN LAB WORKSPACE
            ================================== */}

        <div className={styles.lab}>

          {/* Workspace header */}

          <div className={styles.labHeader}>

            <div className={styles.environmentStatus}>

              <span className={styles.statusDot} />

              LIVE ENVIRONMENT

            </div>

            <div className={styles.labIdentifier}>
              LAB / 001
            </div>

          </div>

          <div className={styles.workspace}>

            {/* ==================================
                LEFT PANEL — CONFIGURATION
                ================================== */}

            <aside className={styles.controlsPanel}>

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
                        className={styles.presetSwatch}
                        style={{
                          background:
                            `linear-gradient(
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

              {/* ANIMATION TOGGLE */}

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

              {/* RESET BUTTON */}

              <button
                type="button"
                className={styles.resetButton}
                onClick={resetLab}
              >

                <FiRefreshCw aria-hidden="true" />

                Reset Configuration

              </button>

            </aside>

            {/* ==================================
                RIGHT SIDE — PREVIEW AND CODE
                ================================== */}

            <div className={styles.outputPanel}>

              {/* LIVE PREVIEW HEADER */}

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

              {/* ==================================
                  INTERACTIVE PREVIEW STAGE
                  ================================== */}

              <div
                className={styles.previewStage}
                style={previewStyles}
                onPointerMove={handlePointerMove}
                onPointerLeave={() =>
                  setMouseTilt({ x: 0, y: 0 })
                }
              >

                {/* Decorative lighting */}

                <div className={styles.stageGlow} />

                <div className={styles.stageGrid} />

                <div className={styles.stageRing} />

                {/* Floating animation wrapper */}

                <div
                  className={`${styles.cardWrapper} ${
                    settings.floating
                      ? styles.floating
                      : ""
                  }`}
                >

                  {/* Main customizable component */}

                  <div className={styles.previewCard}>

                    <div className={styles.cardTop}>

                      <span>COMPONENT / 001</span>

                      <FiLayers aria-hidden="true" />

                    </div>

                    {/* Your existing custom JB logo */}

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

                      <span />

                      <p>BUILD / LEARN / CREATE</p>

                    </div>

                  </div>

                </div>

                <span className={styles.stageInstruction}>
                  MOVE YOUR CURSOR TO INTERACT
                </span>

              </div>

              {/* ==================================
                  GENERATED CSS OUTPUT
                  ================================== */}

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

                    {copied
                      ? <FiCheck />
                      : <FiCopy />
                    }

                    {copied ? "Copied!" : "Copy Code"}

                  </button>

                </div>

                <div className={styles.codeWindow}>

                  {/* Generate a numbered line
                      for every line of CSS. */}

                  {generatedCSS
                    .split("\n")
                    .map((line, index) => (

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

                  <span aria-live="polite">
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

        {/* ==================================
            DEVELOPMENT CONCEPTS
            ================================== */}

        <div className={styles.concepts}>

          <div className={styles.conceptCard}>

            <FiCode />

            <div>
              <strong>React State</strong>
              <span>REAL-TIME UPDATES</span>
            </div>

          </div>

          <div className={styles.conceptCard}>

            <FiLayers />

            <div>
              <strong>CSS Variables</strong>
              <span>DYNAMIC STYLING</span>
            </div>

          </div>

          <div className={styles.conceptCard}>

            <FiSliders />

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
