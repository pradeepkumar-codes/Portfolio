"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const galleryItems = [
  {
    id: "gyanix-ai",
    title: "Gyanix AI Student Dashboard",
    category: "AI Learning Ecosystem",
    image: "/images/gallery/gyanix-ai.png",
    href: "/work/gyanix-ai",
    tagline: "Blue & Black Multi-Tool Student Workspace & Productivity Engine",
  },
  {
    id: "human-os",
    title: "Human OS STONIC Command Center",
    category: "Autonomous Agent Environment",
    image: "/images/gallery/human-os.png",
    href: "/work/human-os",
    tagline: "Crimson STONIC Multi-Agent Command & Authority Engine",
  },
  {
    id: "4design",
    title: "4Design CAD Workspace",
    category: "Spatial Design Architecture",
    image: "/images/gallery/4design.png",
    href: "/work/4design",
    tagline: "Simultaneous 2D Orthographic Floor Plan & 3D Spatial Room Studio",
  },
  {
    id: "campusrag",
    title: "CampusRAG Executive Dashboard",
    category: "University Operations Console",
    image: "/images/gallery/campusrag.png",
    href: "/work/campusrag",
    tagline: "Purple & Black Institutional Health, Governance & Audit Platform",
  },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(section.querySelectorAll(".gallery-heading, .gallery-item"), {
        opacity: 1,
        y: 0,
        clipPath: "none",
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Oversized heading reveal
      gsap.fromTo(
        ".gallery-heading",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".gallery-heading",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Gallery items with scroll-driven reveal and parallax
      const items = section.querySelectorAll(".gallery-item");
      items.forEach((item, i) => {
        const inner = item.querySelector(".gallery-inner");

        // Subtle lift-up on scroll
        gsap.from(item, {
          y: 40,
          opacity: 0.8,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            toggleActions: "play none none none",
          },
          delay: i * 0.05,
        });

        // Subtle inner parallax without clipping content
        if (inner) {
          gsap.fromTo(
            inner,
            { y: "-1%" },
            {
              y: "1%",
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section-padding relative overflow-hidden bg-[#050505]"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[#FF102A]/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-[#FF102A]" />
          <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#FF102A] uppercase font-mono">
            VISUAL ARCHIVE / PROJECT GALLERY
          </span>
        </div>

        {/* Oversized heading */}
        <h2
          className="gallery-heading text-[clamp(3.5rem,13vw,12rem)] font-black leading-[0.85] tracking-[-0.04em] text-white/30 hover:text-white/45 transition-colors uppercase mb-10 md:mb-16 select-none"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          GALLERY
        </h2>

        {/* Gallery Grid */}
        <div className="space-y-12 md:space-y-20">
          {galleryItems.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              className="gallery-item block relative w-full rounded-2xl overflow-hidden group cursor-pointer border border-white/10 hover:border-[#FF102A]/60 transition-all duration-500 bg-[#080808] shadow-[0_20px_50px_rgba(0,0,0,0.9)] opacity-100"
            >
              {/* Header Bar: Category, Title, Tagline, Index & Link Icon */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-5 sm:px-8 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF102A] shadow-[0_0_8px_#FF102A]" />
                    <span className="text-[#FF102A] text-xs font-mono font-bold uppercase tracking-widest">
                      {item.category}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white group-hover:text-[#FF102A] transition-colors duration-300 uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-xs sm:text-sm font-mono mt-1">
                    {item.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
                  <span className="text-3xl sm:text-4xl font-mono font-black text-white/20 group-hover:text-[#FF102A]/40 transition-colors duration-300">
                    0{i + 1}
                  </span>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 bg-black/60 flex items-center justify-center text-white group-hover:bg-[#FF102A] group-hover:border-[#FF102A] transition-all duration-300 shadow-lg">
                    <ArrowUpRight
                      size={20}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Application Display Window: Complete screenshot with object-contain */}
              <div
                className="relative w-full bg-[#020202] overflow-hidden"
                style={{ aspectRatio: "1920 / 971", minHeight: "280px" }}
              >
                <div className="gallery-inner absolute inset-0 w-full h-full rounded-lg overflow-hidden border border-white/5 shadow-2xl bg-[#050505]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    priority
                    unoptimized
                    className="object-contain object-center"
                    sizes="(max-width: 768px) 100vw, (max-width: 1400px) 95vw, 1400px"
                  />
                </div>
              </div>

              {/* Interactive subtle neon hover border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#FF102A]/40 rounded-2xl transition-colors duration-300 pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
