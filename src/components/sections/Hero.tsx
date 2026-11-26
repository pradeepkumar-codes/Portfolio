"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { siteConfig } from "@/data/site";
import { ArrowUpRight, MapPin } from "lucide-react";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(section.querySelectorAll("[data-animate]"), {
        opacity: 1,
        y: 0,
        scale: 1,
        clipPath: "inset(0 0% 0 0)",
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 0.0 - 0.5s: Background atmosphere
      tl.fromTo(
        ".hero-bg-glow",
        { opacity: 0 },
        { opacity: 1, duration: 1.4, ease: "power2.out" },
        0
      );

      // 0.4 - 1.2s: Introduction text & names
      tl.fromTo(
        ".hero-greeting",
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.35
      );

      tl.fromTo(
        ".hero-name-1",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power4.out" },
        0.5
      );

      tl.fromTo(
        ".hero-name-2",
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power4.out" },
        0.65
      );

      tl.fromTo(
        ".hero-subtitle",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7 },
        0.85
      );

      tl.fromTo(
        ".hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        1.05
      );

      // Portrait & rim glow
      tl.fromTo(
        ".hero-portrait",
        { opacity: 0, y: 35, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power3.out" },
        0.85
      );

      tl.fromTo(
        ".hero-rim-glow",
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.inOut" },
        1.05
      );

      // CTA Buttons
      tl.fromTo(
        ".hero-cta",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.4)",
        },
        1.25
      );

      // Stats & badges
      tl.fromTo(
        ".hero-stat",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: "power3.out",
        },
        1.25
      );

      tl.fromTo(
        ".hero-badge",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "back.out(1.7)",
        },
        1.55
      );

      // Footer bar
      tl.fromTo(
        ".hero-footer-bar",
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        1.75
      );

      // Subtle breathing glow animation
      tl.call(() => {
        gsap.to(".hero-breathing-glow", {
          opacity: 0.8,
          duration: 3.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    }, section);

    // Subtle interactive parallax
    const handleMouseMove = (e: MouseEvent) => {
      if (!portraitRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 8;
      const y = (clientY / innerHeight - 0.5) * 8;
      gsap.to(portraitRef.current, {
        x,
        y,
        duration: 0.8,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      ctx.revert();
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen lg:min-h-[90vh] lg:h-[90vh] flex flex-col justify-between overflow-hidden bg-[#050505] pt-20 md:pt-24 lg:pt-[72px] xl:pt-[76px]"
    >
      {/* Background Atmosphere (Pure Black + Soft Red Blur) */}
      <div className="hero-bg-glow absolute inset-0 pointer-events-none" style={{ opacity: 0 }}>
        {/* Soft atmospheric red glow behind center */}
        <div className="hero-breathing-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] bg-[#FF102A]/10 rounded-full blur-[170px]" />
        {/* Subtle bottom gradient glow */}
        <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-[#FF102A]/12 via-[#650008]/5 to-transparent" />
      </div>

      {/* Main 3-Column Hero Content: 5-6% Viewport Horizontal Padding */}
      <div className="relative z-10 w-full max-w-[1520px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24 flex-1 flex items-center py-4 md:py-6 lg:py-2">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-6">
          
          {/* ================= LEFT COLUMN: 31% ================= */}
          <div className="w-full lg:w-[31%] flex flex-col justify-center order-2 lg:order-1 text-left relative">
            {/* Continuous red vertical line ending in glowing red node on far left */}
            <div className="hidden lg:block absolute left-[-20px] top-[148px] bottom-[28px] w-[2px] bg-gradient-to-b from-[#FF102A] via-[#FF102A] to-[#FF102A]/90 pointer-events-none">
              <div className="absolute -bottom-1 -left-[3px] w-2 h-2 rounded-full bg-[#FF102A] shadow-[0_0_10px_#FF102A,0_0_18px_#FF102A]" />
            </div>

            {/* Greeting with brush stroke underline */}
            <div className="hero-greeting mb-2.5 lg:mb-3" style={{ opacity: 0 }}>
              <span className="font-[var(--font-playfair)] italic text-2xl md:text-3xl text-white font-normal tracking-wide">
                Hello, I&apos;m
              </span>
              <div className="mt-1">
                <svg width="44" height="6" viewBox="0 0 44 6" fill="none">
                  <path
                    d="M1 4.5C14 1.5 31 1.5 43 4"
                    stroke="#FF102A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Name */}
            <div className="mb-4 lg:mb-5">
              <h1
                className="hero-name-1 text-5xl sm:text-6xl lg:text-[68px] xl:text-[76px] font-black leading-[0.9] tracking-tight text-white uppercase"
                style={{ clipPath: "inset(0 100% 0 0)" }}
              >
                PRADEEP
              </h1>
              <h1
                className="hero-name-2 text-5xl sm:text-6xl lg:text-[68px] xl:text-[76px] font-black leading-[0.9] tracking-tight text-white uppercase flex items-baseline"
                style={{ clipPath: "inset(0 100% 0 0)" }}
              >
                KUMAR
                <span className="inline-block w-3.5 h-3.5 sm:w-4 sm:h-4 bg-[#FF102A] ml-1.5 mb-1" />
              </h1>
            </div>

            {/* Subtitle with prominent vertical red bar */}
            <div
              className="hero-subtitle border-l-[3.5px] border-[#FF102A] pl-4 my-3 lg:my-3.5"
              style={{ opacity: 0 }}
            >
              <h2 className="text-[#FF102A] font-extrabold text-lg sm:text-xl lg:text-[21px] uppercase tracking-wider leading-tight">
                AI DEVELOPER &<br />
                FULL-STACK ENGINEER
              </h2>
            </div>

            {/* Description */}
            <p
              className="hero-desc text-text-secondary text-sm md:text-base leading-relaxed mb-6 lg:mb-7 max-w-sm"
              style={{ opacity: 0 }}
            >
              {siteConfig.description}
            </p>

            {/* CTA Buttons: Pill shape matching reference */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="hero-cta group inline-flex items-center gap-2.5 px-6 xl:px-7 py-3.5 xl:py-4 bg-[#FF102A] hover:bg-[#ff253c] text-white text-sm md:text-base font-semibold rounded-full shadow-[0_0_28px_rgba(255,16,42,0.55)] hover:shadow-[0_0_40px_rgba(255,16,42,0.8)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                style={{ opacity: 0 }}
              >
                <span>View My Work</span>
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                />
              </a>
              <a
                href="#about"
                className="hero-cta group inline-flex items-center gap-3 px-5.5 xl:px-6 py-3.5 xl:py-4 bg-black/50 hover:bg-white/[0.08] border border-white/20 hover:border-white/40 text-white text-sm md:text-base font-semibold rounded-full hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 backdrop-blur-sm"
                style={{ opacity: 0 }}
              >
                <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center text-black text-[9px] pl-0.5 group-hover:scale-110 transition-transform duration-300 font-bold">
                  ▶
                </span>
                <span>Watch Intro</span>
              </a>
            </div>
          </div>

          {/* ================= CENTER COLUMN: 41% ================= */}
          <div className="w-full lg:w-[41%] flex flex-col items-center justify-center order-1 lg:order-2 relative">
            <div
              ref={portraitRef}
              className="hero-portrait relative flex items-center justify-center w-full max-w-[500px]"
              style={{ opacity: 0 }}
            >
              {/* Atmospheric Red Ambient Light behind portrait */}
              <div
                className="hero-rim-glow absolute inset-0 -z-10 flex items-center justify-center pointer-events-none"
                style={{ opacity: 0 }}
              >
                <div className="w-[420px] h-[420px] rounded-full bg-[#FF102A]/28 blur-[95px]" />
                <div className="absolute bottom-0 w-[300px] h-[400px] bg-gradient-to-t from-[#FF102A]/30 to-transparent blur-[70px]" />
              </div>

              {/* Clean Transparent Grayscale Portrait with Red Rim Glow */}
              <div className="relative w-[320px] sm:w-[390px] md:w-[450px] lg:w-[490px] xl:w-[510px] h-[430px] sm:h-[510px] md:h-[580px] lg:h-[620px] xl:h-[640px]">
                <Image
                  src="/portrait.png"
                  alt="Pradeep Kumar"
                  fill
                  priority
                  className="object-contain object-bottom filter grayscale contrast-[1.1] brightness-[0.98] drop-shadow-[0_0_24px_rgba(255,16,42,0.55)] drop-shadow-[0_0_55px_rgba(255,16,42,0.3)]"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 450px, 510px"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 84%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 84%, transparent 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: 28% ================= */}
          <div className="w-full lg:w-[28%] flex flex-col items-start lg:items-start justify-center order-3 pl-0 lg:pl-4 xl:pl-6">
            {/* Vertically Arranged Statistics with Red Left Accent Bar */}
            <div className="space-y-6 lg:space-y-6.5 xl:space-y-7 mb-7 lg:mb-8 w-full">
              {/* Stat 1 */}
              <div
                className="hero-stat flex items-stretch gap-3.5"
                style={{ opacity: 0 }}
              >
                <div className="w-[3px] bg-[#FF102A] rounded-full shadow-[0_0_8px_rgba(255,16,42,0.6)]" />
                <div>
                  <div className="text-4xl md:text-[42px] lg:text-[45px] xl:text-[48px] font-black text-[#FF102A] leading-none tracking-tight">
                    10+
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold tracking-widest text-white/90 uppercase mt-1 leading-snug">
                    PROJECTS<br />COMPLETED
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div
                className="hero-stat flex items-stretch gap-3.5"
                style={{ opacity: 0 }}
              >
                <div className="w-[3px] bg-[#FF102A] rounded-full shadow-[0_0_8px_rgba(255,16,42,0.6)]" />
                <div>
                  <div className="text-4xl md:text-[42px] lg:text-[45px] xl:text-[48px] font-black text-[#FF102A] leading-none tracking-tight">
                    2+
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold tracking-widest text-white/90 uppercase mt-1 leading-snug">
                    INTERNSHIPS<br />EXPERIENCE
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div
                className="hero-stat flex items-stretch gap-3.5"
                style={{ opacity: 0 }}
              >
                <div className="w-[3px] bg-[#FF102A] rounded-full shadow-[0_0_8px_rgba(255,16,42,0.6)]" />
                <div>
                  <div className="text-4xl md:text-[42px] lg:text-[45px] xl:text-[48px] font-black text-[#FF102A] leading-none tracking-tight">
                    5th
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold tracking-widest text-white/90 uppercase mt-1 leading-snug">
                    SEMESTER<br />BCA @ GU
                  </div>
                </div>
              </div>
            </div>

            {/* 2x2 Tech Badges Grid with colored glow & crisp white labels */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full max-w-[285px]">
              {/* Next.js Badge */}
              <div
                className="hero-badge flex items-center gap-2.5 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-full border border-white/25 bg-black/60 backdrop-blur-sm shadow-[0_0_12px_rgba(255,255,255,0.12)] hover:border-white/50 hover:scale-105 transition-all duration-300 cursor-default"
                style={{ opacity: 0 }}
              >
                <span className="w-5 h-5 rounded-full bg-white text-black font-extrabold text-[10px] flex items-center justify-center">
                  N
                </span>
                <span className="text-xs font-semibold text-white">Next.js</span>
              </div>

              {/* TypeScript Badge */}
              <div
                className="hero-badge flex items-center gap-2.5 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-full border border-[#0091FF]/80 bg-black/60 backdrop-blur-sm shadow-[0_0_16px_rgba(0,145,255,0.45)] hover:border-[#0091FF] hover:scale-105 transition-all duration-300 cursor-default"
                style={{ opacity: 0 }}
              >
                <span className="w-5 h-5 rounded bg-[#007ACC] text-white font-bold text-[9px] flex items-center justify-center">
                  TS
                </span>
                <span className="text-xs font-semibold text-white">TypeScript</span>
              </div>

              {/* AI Agents Badge */}
              <div
                className="hero-badge flex items-center gap-2.5 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-full border border-[#FF9900]/80 bg-black/60 backdrop-blur-sm shadow-[0_0_16px_rgba(255,153,0,0.45)] hover:border-[#FF9900] hover:scale-105 transition-all duration-300 cursor-default"
                style={{ opacity: 0 }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FF9900"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0"
                >
                  <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                  <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                  <path d="M12 5v13" />
                </svg>
                <span className="text-xs font-semibold text-white">AI Agents</span>
              </div>

              {/* Supabase Badge */}
              <div
                className="hero-badge flex items-center gap-2.5 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-full border border-[#00E599]/80 bg-black/60 backdrop-blur-sm shadow-[0_0_16px_rgba(0,229,153,0.45)] hover:border-[#00E599] hover:scale-105 transition-all duration-300 cursor-default"
                style={{ opacity: 0 }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#00E599"
                  className="shrink-0"
                >
                  <path d="M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L.416 13.916a.792.792 0 0 0 .616 1.282H12v8.958a.396.396 0 0 0 .716.233l10.868-13.753a.792.792 0 0 0-.616-1.282Z" />
                </svg>
                <span className="text-xs font-semibold text-white">Supabase</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ================= FOOTER AT BOTTOM OF HERO: 5-6% Viewport Margins ================= */}
      <div
        className="hero-footer-bar w-full max-w-[1520px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24 py-3.5 lg:py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 relative z-10"
        style={{ opacity: 0 }}
      >
        {/* Left: Location & Availability */}
        <div className="flex items-center gap-2 text-xs md:text-sm font-medium tracking-wider text-text-secondary">
          <MapPin size={16} className="text-[#FF102A]" />
          <span>
            BASED IN{" "}
            <span className="text-[#FF102A] font-semibold">
              {siteConfig.location.toUpperCase()}
            </span>
          </span>
          <span className="mx-1 text-white/30">•</span>
          <span>OPEN TO OPPORTUNITIES</span>
        </div>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-3.5">
          {[
            { Icon: GithubIcon, href: siteConfig.social.github, label: "GitHub" },
            { Icon: LinkedinIcon, href: siteConfig.social.linkedin, label: "LinkedIn" },
            { Icon: InstagramIcon, href: siteConfig.social.instagram, label: "Instagram" },
            { Icon: YoutubeIcon, href: siteConfig.social.youtube, label: "YouTube" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-full border border-white/15 bg-black/40 flex items-center justify-center text-white/80 hover:text-white hover:border-[#FF102A] hover:bg-[#FF102A]/10 hover:scale-110 transition-all duration-300"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
