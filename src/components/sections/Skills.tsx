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
      </div>
    </section>
  );
}
