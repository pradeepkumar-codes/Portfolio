"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { siteConfig } from "@/data/site";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Entrance animation
    gsap.fromTo(
      nav,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );

    // Scroll & active section detection
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 40);

      // If near the top, highlight Home
      if (scrollY < 100) {
        setActiveLink("Home");
        return;
      }

      const targetY = 200; // Trigger line 200px from top of viewport
      for (const link of siteConfig.navLinks) {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= targetY && rect.bottom > targetY) {
            setActiveLink(link.label);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#050505]/90 backdrop-blur-md border-b border-white/5 py-3.5"
          : "bg-transparent py-6"
      }`}
      style={{ opacity: 0 }}
    >
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24 flex items-center justify-between">
        {/* Left: Logo & Name */}
        <a href="#home" className="flex items-center gap-2.5 group cursor-pointer">
          <span className="text-[#FF102A] font-black text-xl tracking-tighter">&lt;/&gt;</span>
          <span className="font-semibold text-base md:text-lg tracking-tight text-white group-hover:text-[#FF102A] transition-colors">
            Pradeep Kumar
          </span>
        </a>

        {/* Center: Navigation Links with generous horizontal spacing */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9">
          {siteConfig.navLinks.map((link) => {
            const isActive = activeLink === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "px-6 py-2 rounded-full bg-[#FF102A] text-white shadow-[0_0_22px_rgba(255,16,42,0.55)] font-semibold"
                    : "text-text-secondary hover:text-white px-2.5 py-2"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Available for Freelance */}
        <div className="hidden md:flex items-center gap-2.5 px-4.5 py-2 rounded-full border border-white/15 bg-black/50 backdrop-blur-sm text-xs font-medium text-white/95 shadow-sm">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shadow-[0_0_10px_#10B981] animate-pulse" />
          <span>{siteConfig.availability}</span>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/10 px-6 py-5 mt-3 space-y-3">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeLink === link.label
                  ? "bg-[#FF102A] text-white"
                  : "text-text-secondary hover:text-white hover:bg-white/5"
              }`}
              onClick={() => {
                setActiveLink(link.label);
                setMobileOpen(false);
              }}
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex items-center gap-2 text-xs text-white/90">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
            <span>{siteConfig.availability}</span>
          </div>
        </div>
      )}
    </header>
  );
}
