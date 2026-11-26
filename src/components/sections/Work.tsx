"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { projects, Project } from "@/data/projects";
import {
  ArrowUpRight,
  BrainCircuit,
  Video,
  Presentation,
  Code2,
  FileUser,
  Brain,
  Fingerprint,
  Users,
  Network,
  Workflow,
  MessagesSquare,
  PanelsTopLeft,
  Box,
  WandSparkles,
  Move,
  Palette,
  FileImage,
  Calculator,
  Smartphone,
  HardDrive,
  GraduationCap,
  CalendarCheck,
  Calendar,
  BookOpen,
  Megaphone,
  Database,
  ShieldCheck,
  Container,
  FileText,
  Sparkles,
} from "lucide-react";

import { GyanixPreview } from "./work/GyanixPreview";
import { HumanOSPreview } from "./work/HumanOSPreview";
import { Design4Preview } from "./work/Design4Preview";
import { CampusRAGPreview } from "./work/CampusRAGPreview";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Icon dictionary for verified Lucide icons
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  BrainCircuit,
  Video,
  Presentation,
  Code2,
  FileUser,
  Brain,
  Fingerprint,
  Users,
  Network,
  Workflow,
  MessagesSquare,
  PanelsTopLeft,
  Box,
  WandSparkles,
  Move,
  Palette,
  FileImage,
  Calculator,
  Smartphone,
  HardDrive,
  GraduationCap,
  CalendarCheck,
  Calendar,
  BookOpen,
  Megaphone,
  Database,
  ShieldCheck,
  Container,
  FileText,
  Sparkles,
};

function getFeatureIcon(iconName: string) {
  return iconMap[iconName] || Sparkles;
}

function renderProjectPreview(slug: string) {
  switch (slug) {
    case "gyanix-ai":
      return <GyanixPreview />;
    case "human-os":
      return <HumanOSPreview />;
    case "4design":
      return <Design4Preview />;
    case "campusrag":
      return <CampusRAGPreview />;
    default:
      return null;
  }
}

export function Work() {
  const sectionRef = useRef<HTMLElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Section Header Animations
      gsap.fromTo(
        ".work-header-line-1",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".work-header-trigger",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".work-header-line-2",
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".work-header-trigger",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".work-subtitle-anim",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".work-header-trigger",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Horizontal Red Divider Expansion
      if (dividerRef.current) {
        gsap.fromTo(
          dividerRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 1.2,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: dividerRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3. Individual Project Showcases
      const showcaseItems = section.querySelectorAll(".project-showcase");
      showcaseItems.forEach((item) => {
        const number = item.querySelector(".project-num");
        const title = item.querySelector(".project-title");
        const tagline = item.querySelector(".project-tagline");
        const category = item.querySelector(".project-category");
        const preview = item.querySelector(".project-preview-wrap");
        const features = item.querySelectorAll(".project-feature-pill");
        const techs = item.querySelectorAll(".project-tech-pill");
        const cta = item.querySelector(".project-cta");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        });

        tl.fromTo(
          number,
          { opacity: 0, x: -15 },
          { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
        )
          .fromTo(
            category,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.3"
          )
          .fromTo(
            title,
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
            "-=0.3"
          )
          .fromTo(
            tagline,
            { y: 15, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
            "-=0.3"
          )
          .fromTo(
            preview,
            { opacity: 0, y: 40, scale: 0.98 },
            { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" },
            "-=0.4"
          )
          .fromTo(
            features,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" },
            "-=0.5"
          )
          .fromTo(
            techs,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.4, stagger: 0.04, ease: "power2.out" },
            "-=0.3"
          )
          .fromTo(
            cta,
            { opacity: 0, y: 15 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
            "-=0.2"
          );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-[#050505] text-white py-28 md:py-36 overflow-hidden"
    >
      {/* Subtle Atmospheric Red Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-[#FF102A]/[0.04] rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-[600px] h-[600px] bg-[#FF102A]/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-8 md:px-16 lg:px-20 xl:px-24">
        
        {/* ================= SECTION HEADER ================= */}
        <div className="work-header-trigger mb-20 md:mb-28">
          {/* Supporting Top Label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#FF102A]" />
            <span className="text-xs md:text-sm font-bold tracking-[0.25em] text-[#FF102A] uppercase font-mono">
              FEATURED PROJECTS / 2026
            </span>
          </div>

          {/* Main Cinematic Heading: SELECTED (white) WORK. (neon red) */}
          <div className="overflow-hidden">
            <h2 className="work-header-line-1 text-4xl sm:text-6xl md:text-8xl lg:text-[104px] font-black tracking-tight text-white uppercase leading-[0.9]">
              SELECTED
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="work-header-line-2 text-4xl sm:text-6xl md:text-8xl lg:text-[104px] font-black tracking-tight text-[#FF102A] uppercase leading-[0.9]">
              WORK.
            </h2>
          </div>

          {/* Subtitle */}
          <p className="work-subtitle-anim text-text-secondary text-base sm:text-lg md:text-xl max-w-2xl mt-6 md:mt-8 font-light leading-relaxed">
            Building intelligent systems, personalized AI experiences, and creative digital platforms.
          </p>

          {/* Fine Expanding Red Divider */}
          <div
            ref={dividerRef}
            className="w-full h-px bg-gradient-to-r from-[#FF102A] via-[#FF102A]/40 to-transparent mt-12 md:mt-16"
          />
        </div>

        {/* ================= THE FOUR FEATURED PROJECTS ================= */}
        <div className="flex flex-col gap-28 md:gap-40">
          {projects.map((project: Project, index: number) => {
            const isReverse = project.previewLayout === "reverse";
            const isWide = project.previewLayout === "wide";

            return (
              <article
                key={project.id}
                id={project.slug}
                className={`project-showcase relative group/project ${
                  index !== projects.length - 1 ? "pb-12" : ""
                }`}
              >
                {/* Horizontal Project Top Rule with subtle red glow */}
                <div className="w-full h-px bg-white/10 group-hover/project:bg-[#FF102A]/40 transition-colors duration-500 mb-10 md:mb-14" />

                {/* Layout Container */}
                <div
                  className={`w-full flex flex-col ${
                    isWide
                      ? "gap-12"
                      : isReverse
                      ? "lg:flex-row-reverse gap-10 lg:gap-16 items-center"
                      : "lg:flex-row gap-10 lg:gap-16 items-center"
                  }`}
                >
                  
                  {/* ================= PROJECT INFO COLUMN ================= */}
                  <div
                    className={`w-full ${
                      isWide ? "max-w-4xl" : "lg:w-[45%]"
                    } flex flex-col justify-center text-left`}
                  >
                    {/* Project Number & Status */}
                    <div className="project-num flex items-center justify-between mb-4">
                      <span className="text-3xl md:text-4xl font-black font-mono text-[#FF102A] tracking-wider">
                        {project.number}
                      </span>
                      <span className="text-[11px] font-mono text-white/50 border border-white/10 bg-white/[0.02] px-3 py-1 rounded-full">
                        {project.status.badge}
                      </span>
                    </div>

                    {/* Category Label */}
                    <div className="project-category mb-2">
                      <span className="text-xs md:text-sm font-semibold tracking-wider text-[#FF102A] uppercase font-mono">
                        {project.category}
                      </span>
                    </div>

                    {/* Animated Project Title */}
                    <h3 className="project-title text-2xl sm:text-3xl md:text-4xl lg:text-[52px] font-black text-white tracking-tight leading-tight uppercase mb-3 break-words group-hover/project:text-white transition-colors">
                      {project.name}
                    </h3>

                    {/* Exact Tagline */}
                    <p className="project-tagline text-sm sm:text-base md:text-lg font-medium text-white/90 italic mb-4 leading-relaxed break-words">
                      &ldquo;{project.tagline}&rdquo;
                    </p>

                    {/* Summary Description */}
                    <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8 max-w-xl">
                      {project.summary}
                    </p>

                    {/* Top 3 Verified Hero Features */}
                    <div className="mb-8 space-y-3">
                      <div className="text-[11px] font-mono tracking-widest uppercase text-white/40 mb-2">
                        KEY CAPABILITIES
                      </div>
                      {project.heroFeatures
                        .filter((f) => project.top3Features.includes(f.title))
                        .map((feature) => {
                          const IconComponent = getFeatureIcon(feature.icon);
                          return (
                            <div
                              key={feature.title}
                              className="project-feature-pill flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#FF102A]/30 transition-all duration-300"
                            >
                              <div className="p-2 rounded-lg bg-[#FF102A]/10 text-[#FF102A] shrink-0 mt-0.5">
                                <IconComponent size={16} />
                              </div>
                              <div>
                                <h4 className="text-sm font-semibold text-white">
                                  {feature.title}
                                </h4>
                                <p className="text-xs text-text-secondary leading-relaxed mt-0.5">
                                  {feature.description}
                                </p>
                              </div>
                            </div>
                          );
                        })}
                    </div>

                    {/* Technology Stack Pills */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech.name}
                          className="project-tech-pill px-3 py-1 text-xs font-mono font-medium rounded-md bg-white/[0.03] border border-white/10 text-white/70"
                        >
                          {tech.name}
                        </span>
                      ))}
                      {project.technologies.length > 5 && (
                        <span className="px-2.5 py-1 text-xs font-mono text-white/40">
                          +{project.technologies.length - 5} more
                        </span>
                      )}
                    </div>

                    {/* View Project Action Link */}
                    <div className="project-cta flex flex-wrap items-center gap-3 sm:gap-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FF102A] hover:bg-[#ff263e] text-white text-sm font-semibold rounded-lg shadow-[0_0_25px_rgba(255,16,42,0.4)] hover:shadow-[0_0_35px_rgba(255,16,42,0.65)] hover:-translate-y-0.5 transition-all duration-300 group/btn"
                      >
                        <span>View Project Details</span>
                        <ArrowUpRight
                          size={16}
                          className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300"
                        />
                      </Link>

                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3.5 rounded-lg border border-white/15 bg-black/40 hover:bg-white/5 text-white/70 hover:text-white text-xs font-medium transition-colors"
                        >
                          <Code2 size={15} />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* ================= IMMERSIVE PREVIEW COLUMN ================= */}
                  <div
                    className={`w-full ${
                      isWide ? "w-full" : "lg:w-[55%]"
                    } project-preview-wrap relative flex justify-center`}
                  >
                    <div className="w-full transition-transform duration-500 group-hover/project:scale-[1.015]">
                      {renderProjectPreview(project.slug)}
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
