import type { Metadata } from "next";
import AboutMe from "../components/AboutMe";

// Route-specific metadata; replace the generic title and description with final public copy.
export const metadata: Metadata = {
  title: "About Me | Developer Portfolio",
  description:
    "Discover my journey, passion for software engineering, and approach to technology.",
};

export default function AboutPage() {
  // The AboutMe component owns the story, scroll behavior, and image gallery.
  return (
    <main>
      <AboutMe />
    </main>
  );
}
