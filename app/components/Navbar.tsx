"use client";
 
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
 
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Me", href: "/about" },
  { name: "Contact", href: "/contact" },
];
 
export default function Navbar() {
 
  const pathname = usePathname();
 
  const [isVisible, setIsVisible] = useState(false);
 
  const [hoveredIndex, setHoveredIndex] =
    useState<number | null>(null);
 
  // Determine the currently active page
  const activeIndex = Math.max(
    0,
    navLinks.findIndex((link) => link.href === pathname)
  );
 
  // Determine the position of the sliding background
  const sliderIndex = hoveredIndex ?? activeIndex;
 
  // Detect scrolling
  useEffect(() => {
 
    const handleScroll = () => {
      setIsVisible(window.scrollY > 80);
    };
 
    handleScroll();
 
    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });
 
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
 
  }, [pathname]);
 
  return (
<nav
      aria-label="Main navigation"
      className={`floating-navbar ${
        isVisible ? "navbar-visible" : "navbar-hidden"
      }`}
      inert={!isVisible}
      onMouseLeave={() => setHoveredIndex(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHoveredIndex(null);
        }
      }}
>
 
      <div className="navbar-container">
 
        {/* Sliding background */}
<div
          className="nav-slider"
          aria-hidden="true"
          style={{
            transform: `translateX(${sliderIndex * 100}%)`,
          }}
        />
 
        {/* Navigation links */}
        {navLinks.map((link, index) => (
 
          <Link
            key={link.href}
            href={link.href}
            aria-current={
              pathname === link.href ? "page" : undefined
            }
            className={`nav-link ${
              sliderIndex === index ? "nav-link-active" : ""
            }`}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            onClick={() => setHoveredIndex(null)}
>
            {link.name}
</Link>
 
        ))}
 
      </div>
 
    </nav>
  );
}