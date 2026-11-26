"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Project, getAdjacentProjects } from "@/data/projects";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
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
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";

import { GyanixPreview } from "@/components/sections/work/GyanixPreview";
import { HumanOSPreview } from "@/components/sections/work/HumanOSPreview";
import { Design4Preview } from "@/components/sections/work/Design4Preview";
import { CampusRAGPreview } from "@/components/sections/work/CampusRAGPreview";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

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

function renderVisualizer(slug: string) {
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

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { prev, next } = getAdjacentProjects(project.slug);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".detail-hero-content > *",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }
      );

      gsap.fromTo(
        ".detail-preview",
        { opacity: 0, y: 50, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
        }
      );

      const cards = el.querySelectorAll(".detail-feature-card");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".detail-features-grid",
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [project.slug]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-white pt-28 pb-32">
      {/* Red Background Ambience */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-[#FF102A]/[0.05] rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 xl:px-24">
        
        {/* ================= BACK TO WORK BAR ================= */}
        <div className="flex items-center justify-between py-6 border-b border-white/10 mb-12">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2.5 text-xs font-mono tracking-wider text-white/60 hover:text-[#FF102A] transition-colors"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>BACK TO ALL PROJECTS</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-[#FF102A] font-bold">
              PROJECT {project.number} / 04
            </span>
            <span className="text-white/20">•</span>
            <span className="text-xs font-mono text-white/40">
              {project.status.badge}
            </span>
          </div>
        </div>

        {/* ================= CINEMATIC HERO ================= */}
        <div className="detail-hero-content mb-16 max-w-4xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#FF102A]" />
            <span className="text-xs md:text-sm font-bold tracking-[0.2em] text-[#FF102A] uppercase font-mono">
              {project.category}
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tight leading-[0.95] mb-6">
            {project.name}
          </h1>

          <p className="text-xl sm:text-2xl md:text-3xl font-medium text-white/90 italic leading-snug mb-6">
            &ldquo;{project.tagline}&rdquo;
          </p>

          <div className="text-base sm:text-lg font-bold text-[#FF102A] uppercase tracking-wide font-mono mb-8">
            {project.heroHeadline}
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-4">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#FF102A] hover:bg-[#ff283e] text-white text-sm font-semibold rounded-lg shadow-[0_0_25px_rgba(255,16,42,0.4)] transition-all"
              >
                <Code2 size={16} />
                <span>View Source Code</span>
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-lg border border-white/20 transition-all"
              >
                <ExternalLink size={16} />
                <span>Launch Live Demo</span>
              </a>
            )}

            <div className="flex items-center gap-2 text-xs font-mono text-white/60 bg-white/[0.03] border border-white/10 px-4 py-3.5 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-[#FF102A] animate-pulse" />
              <span>{project.status.details}</span>
            </div>
          </div>
        </div>

        {/* ================= INTERACTIVE VISUALIZER PREVIEW ================= */}
        <div className="detail-preview mb-24 max-w-5xl mx-auto">
          <div className="text-xs font-mono text-white/40 mb-3 flex items-center justify-between">
            <span>INTERACTIVE SYSTEM PREVIEW</span>
            <span>REAL-TIME INTERACTION</span>
          </div>
          {renderVisualizer(project.slug)}
        </div>

        {/* ================= PROJECT OVERVIEW ================= */}
        <div className="mb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 border-t border-white/10">
          <div className="lg:col-span-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF102A]">
              PROJECT OVERVIEW
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">
              Vision &amp; Architecture
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-light">
              {project.description}
            </p>
          </div>
        </div>

        {/* ================= PRIMARY SIGNATURE FEATURE ================= */}
        {project.primaryHeroFeature && (
          <div className="mb-24 rounded-2xl bg-gradient-to-r from-black via-[#0d0405] to-black border border-[#FF102A]/40 p-8 sm:p-10 relative overflow-hidden shadow-[0_0_50px_rgba(255,16,42,0.15)]">
            <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF102A]/15 rounded-full blur-[90px] pointer-events-none" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#FF102A]/20 border border-[#FF102A]/50 flex items-center justify-center text-[#FF102A]">
                  {(() => {
                    const IconComponent = getFeatureIcon(project.primaryHeroFeature.icon);
                    return <IconComponent size={24} />;
                  })()}
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#FF102A]">
                    {project.primaryHeroFeature.tagline || "SIGNATURE CAPABILITY"}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                    {project.primaryHeroFeature.title}
                  </h3>
                </div>
              </div>

              <div className="px-3.5 py-1.5 rounded-full bg-[#FF102A]/20 border border-[#FF102A]/40 text-[#FF102A] text-xs font-mono font-semibold self-start md:self-auto">
                Verified Core Module
              </div>
            </div>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-3xl">
              {project.primaryHeroFeature.description}
            </p>
          </div>
        )}

        {/* ================= COMPLETE FEATURE SUITE ================= */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF102A]">
                FEATURE SPECIFICATION
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Verified System Capabilities
              </h2>
            </div>
            <span className="text-xs font-mono text-white/40">
              {project.heroFeatures.length} Modules Implemented
            </span>
          </div>

          <div className="detail-features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {project.heroFeatures.map((f, i) => {
              const Icon = getFeatureIcon(f.icon);
              return (
                <div
                  key={f.title}
                  className="detail-feature-card p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#FF102A]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-[#FF102A]/10 text-[#FF102A] flex items-center justify-center">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs font-mono text-white/30">
                        #{String(i + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-2">
                      {f.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {f.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-white/40">
                    <CheckCircle2 size={12} className="text-[#FF102A]" />
                    <span>Verified Functionality</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= ARCHITECTURE & WORKFLOW ================= */}
        {project.architecture && (
          <div className="mb-24 p-8 sm:p-10 rounded-2xl bg-white/[0.015] border border-white/10">
            <div className="mb-8">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF102A]">
                TECHNICAL PIPELINE
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                {project.architecture.title}
              </h2>
              <p className="text-sm md:text-base text-text-secondary mt-3 leading-relaxed max-w-3xl">
                {project.architecture.description}
              </p>
            </div>

            {project.architecture.steps && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                {project.architecture.steps.map((s) => (
                  <div key={s.step} className="p-5 rounded-xl bg-black/40 border border-white/5">
                    <span className="text-2xl font-mono font-black text-[#FF102A]">
                      {s.step}
                    </span>
                    <h3 className="text-sm font-bold text-white mt-2 mb-1.5">
                      {s.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ================= VERIFIED TECH STACK ================= */}
        <div className="mb-24">
          <div className="mb-8">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF102A]">
              VERIFIED STACK
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Technologies &amp; Frameworks
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {project.technologies.map((t) => (
              <div
                key={t.name}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#FF102A]/40 transition-colors text-center"
              >
                <div className="text-xs font-mono text-[#FF102A] mb-1">
                  {t.category || "Tool"}
                </div>
                <div className="text-sm font-bold text-white">{t.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= STATUS & VERIFICATION NOTES ================= */}
        <div className="mb-24 p-6 sm:p-8 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <Clock size={20} className="text-[#FF102A] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-white">Current Project Status</h4>
              <p className="text-xs sm:text-sm text-text-secondary mt-1 max-w-2xl">
                {project.status.details} {project.links.note && `(${project.links.note})`}
              </p>
            </div>
          </div>
          <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 self-start sm:self-auto shrink-0">
            {project.status.badge}
          </span>
        </div>

        {/* ================= NEXT / PREV NAVIGATION FOOTER ================= */}
        <div className="pt-12 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prev Project */}
            <Link
              href={`/work/${prev.slug}`}
              className="group p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#FF102A]/30 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-white/40 mb-3 group-hover:text-[#FF102A] transition-colors">
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                <span>PREVIOUS PROJECT</span>
              </div>
              <div>
                <span className="text-xs font-mono text-[#FF102A]">{prev.number}</span>
                <h4 className="text-xl font-bold text-white mt-1 group-hover:text-[#FF102A] transition-colors">
                  {prev.name}
                </h4>
                <p className="text-xs text-text-secondary mt-1 truncate">{prev.tagline}</p>
              </div>
            </Link>

            {/* Next Project */}
            <Link
              href={`/work/${next.slug}`}
              className="group p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:border-[#FF102A]/30 transition-all flex flex-col justify-between text-right"
            >
              <div className="flex items-center justify-end gap-2 text-xs font-mono text-white/40 mb-3 group-hover:text-[#FF102A] transition-colors">
                <span>NEXT PROJECT</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <div>
                <span className="text-xs font-mono text-[#FF102A]">{next.number}</span>
                <h4 className="text-xl font-bold text-white mt-1 group-hover:text-[#FF102A] transition-colors">
                  {next.name}
                </h4>
                <p className="text-xs text-text-secondary mt-1 truncate">{next.tagline}</p>
              </div>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
