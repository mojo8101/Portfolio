import Link from "next/link";

// Primary landing-page actions; keep the project anchor and About route in sync with their destinations.
export default function HeroButtons() {
  return (
    <div className="hero-buttons">
      <Link href="#projects" className="btn-primary">
        View Projects <span className="button-arrow">→</span>
      </Link>

      <Link href="/about" className="btn-secondary">
        About Me
      </Link>
    </div>
  );
}
