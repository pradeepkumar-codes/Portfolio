"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "@/data/skills";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState("frontend");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-heading",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".skills-heading",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".skills-tabs",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".skills-tabs",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCategorySwitch = (categoryId: string) => {
    // Animate out current cards
    const cards = document.querySelectorAll(".skill-card");
    gsap.to(cards, {
      opacity: 0,
      scale: 0.85,
      y: 20,
      duration: 0.25,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        setActiveCategory(categoryId);
        // After state update, animate new cards in (via useEffect below)
      },
    });
  };

  useEffect(() => {
    // Animate in new skill cards when category changes
    const timer = setTimeout(() => {
      const cards = document.querySelectorAll(".skill-card");
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.85, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: "back.out(1.2)",
        }
      );
    }, 50);

    return () => clearTimeout(timer);
  }, [activeCategory]);

  const activeSkills =
    skillCategories.find((c) => c.id === activeCategory)?.skills || [];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-padding relative"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <h2
          className="skills-heading heading-section text-white mb-12 md:mb-16"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          SKILLS
        </h2>

        {/* Category Tabs */}
        <div
          className="skills-tabs flex flex-wrap gap-3 mb-12"
          style={{ opacity: 0 }}
        >
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategorySwitch(cat.id)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-accent text-white shadow-[0_0_20px_var(--glow)]"
                  : "bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:border-accent/30"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {activeSkills.map((skill) => (
            <div
              key={skill.name}
              className="skill-card group bg-bg-card border border-border rounded-xl p-6 flex flex-col items-center justify-center gap-3 hover:border-accent/40 hover:shadow-[0_0_20px_var(--glow)] transition-all duration-300 cursor-default"
              style={{ opacity: 0 }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <span className="text-accent text-lg font-bold">
                  {skill.name.slice(0, 2)}
                </span>
              </div>
              <span className="text-sm font-medium text-text-secondary group-hover:text-white transition-colors text-center">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        {/* Technical Proficiency Summary Table (HTML5 Table Compliance) */}
        <div className="mt-16 md:mt-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg md:text-xl font-bold text-white tracking-tight flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Technical Proficiency Matrix
            </h3>
            <span className="text-xs font-mono uppercase tracking-widest text-text-secondary/70">
              HTML5 Semantic Table
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-bg-card/70 backdrop-blur-sm shadow-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-white/[0.03] text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  <th scope="col" className="py-4 px-6 text-white">Domain / Category</th>
                  <th scope="col" className="py-4 px-6 text-white">Core Technologies</th>
                  <th scope="col" className="py-4 px-6 text-white">Proficiency</th>
                  <th scope="col" className="py-4 px-6 text-white">Practical Focus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60 text-sm">
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white">Frontend Development</td>
                  <td className="py-4 px-6 text-text-secondary">Next.js 16, React 19, TypeScript, Tailwind CSS, GSAP</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/30">
                      Advanced
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">Responsive UI, Fluid Animations &amp; SSR Web Apps</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white">AI Engineering</td>
                  <td className="py-4 px-6 text-text-secondary">AI Agents, LLM Integrations, Multi-Agent, Groq, Ollama</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/30">
                      Advanced
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">Agentic Orchestration, RAG Pipelines &amp; Personality Systems</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white">Backend &amp; APIs</td>
                  <td className="py-4 px-6 text-text-secondary">Node.js, Next.js Serverless Routes, Resend, RESTful APIs</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-white/90 border border-white/20">
                      Proficient
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">Secure Endpoints, Rate Limiting &amp; Email Delivery</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white">Database &amp; Cloud</td>
                  <td className="py-4 px-6 text-text-secondary">Supabase, PostgreSQL, Vector Stores, Vercel Edge</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-white/90 border border-white/20">
                      Proficient
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">Relational Modeling, Embeddings &amp; Cloud Storage</td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-4 px-6 font-medium text-white">Tooling &amp; Workflow</td>
                  <td className="py-4 px-6 text-text-secondary">Git, GitHub, VS Code, Vercel CLI, Antigravity</td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent border border-accent/30">
                      Advanced
                    </span>
                  </td>
                  <td className="py-4 px-6 text-text-secondary">Version Control, CI/CD, Deployment &amp; Agent Workflows</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
