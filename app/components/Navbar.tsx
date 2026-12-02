"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Keep these route hrefs aligned with the folders under app/.
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ease-in-out motion-reduce:transition-none ${
        scrolled ? "pt-5" : "pt-0"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`relative mx-auto flex items-center transition-all duration-500 ease-in-out motion-reduce:transition-none ${
          scrolled
            ? "left-6 w-fit min-w-[260px] justify-center rounded-full border border-[#1E4754] bg-[#020617]/90 px-4 py-3 shadow-[0_10px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:min-w-[380px]"
            : "w-full border-b border-[#0D9488]/40 bg-[#06141B]/90 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5"
        }`}
      >
        <Link
          href="/"
          aria-label="Joseph Beardsley home"
          className={`group flex items-center transition-all duration-500 motion-reduce:transition-none ${
            scrolled
              ? "absolute right-full top-1/2 mr-3 -translate-y-1/2"
              : "relative mr-auto"
          }`}
        >
          {/* Full-name wordmark is visible at the top; update this text if the display name changes. */}
          <span
            className={`whitespace-nowrap text-base font-bold tracking-tight text-[#F0FDFA] transition-all duration-500 motion-reduce:transition-none sm:text-2xl ${
              scrolled
                ? "pointer-events-none absolute scale-75 opacity-0"
                : "relative scale-100 opacity-100"
            }`}
          >
            Joseph Beardsley
          </span>
          {/* Compact initials show after scrolling; the link stays outside the pill. */}
          <span
            className={`whitespace-nowrap text-3xl font-black italic leading-none tracking-[-0.18em] text-[#2DD4BF] drop-shadow-[0_0_8px_rgba(45,212,191,0.35)] transition-all duration-500 motion-reduce:transition-none sm:text-4xl ${
              scrolled
                ? "relative scale-100 opacity-100"
                : "pointer-events-none absolute scale-75 opacity-0"
            }`}
          >
            J<span className="text-[#F0FDFA]">B</span>
          </span>
        </Link>

        <div
          className={`flex items-center transition-all duration-500 motion-reduce:transition-none ${
            scrolled ? "gap-1 sm:gap-2" : "gap-1 sm:gap-4 lg:gap-10"
          }`}
        >
          <NavLink href="/" active={pathname === "/"} scrolled={scrolled}>
            Home
          </NavLink>
          <NavLink
            href="/about"
            active={pathname === "/about"}
            scrolled={scrolled}
          >
            About Me
          </NavLink>
          <NavLink
            href="/contact"
            active={pathname === "/contact"}
            scrolled={scrolled}
          >
            Contact
          </NavLink>
        </div>

        <Link
          href="/contact"
          className={`ml-auto hidden rounded-full border border-[#2DD4BF] px-3 py-2 text-xs font-medium text-[#F0FDFA] transition-all duration-500 motion-reduce:transition-none sm:px-5 sm:py-2.5 sm:text-sm ${
            scrolled
              ? "sm:hidden"
              : "sm:block sm:hover:bg-[#2DD4BF] sm:hover:text-[#06141B] sm:hover:shadow-[0_0_25px_rgba(45,212,191,0.4)]"
          }`}
        >
          Let&apos;s Talk →
        </Link>
      </nav>
    </header>
  );
}

function NavLink({
  href,
  children,
  active,
  scrolled,
}: {
  href: string;
  children: React.ReactNode;
  active: boolean;
  scrolled: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative rounded-full font-medium transition-all duration-300 motion-reduce:transition-none ${
        active
          ? "bg-[#2DD4BF] text-[#06141B] shadow-[0_0_25px_rgba(45,212,191,0.25)]"
          : "text-[#F0FDFA] hover:bg-[#0D9488]/20 hover:text-[#2DD4BF]"
      } ${
        scrolled
          ? "px-2 py-3 text-[11px] sm:px-5 sm:text-sm"
          : "px-1 py-3 text-[10px] sm:px-4 sm:text-sm lg:px-6"
      }`}
    >
      {children}
    </Link>
  );
}
