"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

// Keep these route hrefs aligned with the folders under app/.
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const [layoutTransitioning, setLayoutTransitioning] = useState(false);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const navRef = useRef<HTMLDivElement>(null);
  const lastScrolled = useRef(false);
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Me" },
    { href: "/contact", label: "Contact" },
  
  ];
  const activeIndex = navItems.findIndex((item) => item.href === pathname);
  const targetIndex = hoveredItem ?? activeIndex;

  useEffect(() => {
    let frame = 0;

    const updatePill = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const link = linkRefs.current[targetIndex];
        const nav = navRef.current;

        if (!link || !nav) {
          setPill({ left: 0, width: 0, ready: false });
          return;
        }

        const linkRect = link.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();

        setPill({
          left: linkRect.left - navRect.left - nav.clientLeft,
          width: linkRect.width,
          ready: true,
        });
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill);

    const observer = new ResizeObserver(updatePill);
    if (navRef.current) {
      observer.observe(navRef.current);
    }
    linkRefs.current.forEach((link) => {
      if (link) observer.observe(link);
    });

    return () => {
      window.removeEventListener("resize", updatePill);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [targetIndex, scrolled]);

  useEffect(() => {
    let layoutTimer: number | undefined;

    const handleScroll = () => {
      const nextScrolled = window.scrollY > 80;

      if (lastScrolled.current !== nextScrolled) {
        lastScrolled.current = nextScrolled;
        setLayoutTransitioning(true);
        window.clearTimeout(layoutTimer);
        layoutTimer = window.setTimeout(() => {
          setLayoutTransitioning(false);
        }, 500);
      }

      setScrolled(nextScrolled);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(layoutTimer);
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
            ? "left-6 w-full max-w-[240px] justify-center rounded-full px-1 py-1 sm:max-w-[380px]"
            : "left-0 w-full max-w-[100vw] border-b border-[#0D9488]/40 bg-[#06141B]/90 px-4 py-4 backdrop-blur-md sm:px-6 sm:py-5"
        }`}
      >
        <Link
          href="/"
          aria-label="Joseph Beardsley home"
          className={`group flex w-max shrink-0 items-center gap-2 transition-all duration-500 motion-reduce:transition-none ${
            scrolled
              ? "absolute right-full top-1/2 z-20 mr-3 -translate-y-1/2"
              : "relative mr-auto"
          }`}
        >
          <Image
            src="/images/logo.svg"
            alt="JB logo"
            width={80}
            height={47}
            className={`h-auto w-12 transition-all duration-500 motion-reduce:transition-none sm:w-16 ${
              scrolled
                ? "relative scale-100 opacity-100"
                : "pointer-events-none absolute scale-75 opacity-0"
            }`}
            priority
          />
          <span
            className={`hidden whitespace-nowrap text-base font-bold tracking-tight text-[#F0FDFA] transition-all duration-500 motion-reduce:transition-none sm:inline-block sm:text-2xl ${
              scrolled
                ? "pointer-events-none absolute scale-75 opacity-0"
                : "relative scale-100 opacity-100"
            }`}
          >
            Joseph Beardsley
          </span>
        </Link>

        <div
          ref={navRef}
          className={`nav-links relative flex items-center transition-all duration-500 motion-reduce:transition-none ${
            scrolled ? "pill-nav flex-1 gap-0" : "gap-1 sm:gap-4 lg:gap-10"
          }`}
          onMouseLeave={() => setHoveredItem(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoveredItem(null);
            }
          }}
        >
          <div
            aria-hidden="true"
            className={`nav-slider ${
              layoutTransitioning ? "nav-slider-follow-layout" : ""
            } ${scrolled ? "" : "nav-slider-expanded"}`}
            style={{
              left: pill.left,
              width: pill.width,
              opacity: pill.ready ? 1 : 0,
            }}
          />
          {navItems.map((item, index) => (
            <NavLink
              key={item.href}
              ref={(element) => {
                linkRefs.current[index] = element;
              }}
              href={item.href}
              active={pathname === item.href}
              scrolled={scrolled}
              selected={targetIndex === index}
              onFocus={() => setHoveredItem(index)}
              onMouseEnter={() => setHoveredItem(index)}
            >
              {item.label}
            </NavLink>
          ))}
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
  selected,
  onFocus,
  onMouseEnter,
  ref,
}: {
  href: string;
  children: React.ReactNode;
  active: boolean;
  scrolled: boolean;
  selected: boolean;
  onFocus: () => void;
  onMouseEnter: () => void;
  ref: (element: HTMLAnchorElement | null) => void;
}) {
  return (
    <Link
      ref={ref}
      href={href}
      aria-current={active ? "page" : undefined}
      onFocus={onFocus}
      onMouseEnter={onMouseEnter}
      className={`nav-link relative rounded-full font-medium transition-all duration-300 motion-reduce:transition-none ${
        selected ? "is-selected" : ""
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
