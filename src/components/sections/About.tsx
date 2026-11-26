"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const timeline = [
  {
    period: "2022",
    title: "Completed 10th Standard",
    description:
      "Completed secondary education with strong foundations in mathematics, science, and analytical reasoning.",
  },
  {
    period: "2024",
    title: "Completed 12th Standard",
    description:
      "Graduated higher secondary education, strengthening analytical and computational skills before entering computer science.",
  },
  {
    period: "2024",
    title: "Started BCA at Galgotias University",
    description:
      "Enrolled in the Bachelor of Computer Applications program (2024–2027 academic duration), focusing on core software engineering and computer science fundamentals.",
  },
  {
    period: "2026",
    title: "Started AI & Software Development Journey",
    description:
      "Embarked on building intelligent systems, autonomous AI multi-agent workflows, LLM integrations, and modern full-stack web applications.",
  },
  {
    period: "2026",
    title: "Internship Experience",
    description:
      "Hands-on software development internship experience developing production-grade web applications, developer tools, and scalable APIs.",
  },
  {
    period: "2027 (Expected)",
    title: "Expected BCA Graduation",
    description:
      "Anticipated completion of Bachelor of Computer Applications degree at Galgotias University (2024–2027 academic duration).",
  },
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo(
        ".about-heading",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".about-heading",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Intro paragraphs
      gsap.fromTo(
        ".about-text",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-text-container",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      // Timeline items
      const isMobile = window.innerWidth < 768;
      const items = section.querySelectorAll(".timeline-item");
      items.forEach((item, i) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: isMobile ? 30 : 0, x: isMobile ? 0 : (i % 2 === 0 ? -40 : 40) },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Timeline line
      gsap.fromTo(
        ".timeline-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.out",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <h2
          className="about-heading heading-section text-white mb-16 md:mb-24"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          ABOUT ME
        </h2>

        {/* Introduction */}
        <div className="about-text-container grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <p
              className="about-text text-xl md:text-2xl text-white leading-relaxed font-light"
              style={{ opacity: 0 }}
            >
              I&apos;m a developer passionate about building at the intersection
              of{" "}
              <span className="text-accent font-medium">
                artificial intelligence
              </span>{" "}
              and modern web development.
            </p>
          </div>
          <div>
            <p
              className="about-text text-text-secondary text-base md:text-lg leading-relaxed"
              style={{ opacity: 0 }}
            >
              Currently pursuing my BCA at Galgotias University (2024–2027, Expected Graduation 2027), I spend my time
              creating intelligent systems that solve real problems. From
              AI-powered coding agents to generative design tools, I love
              exploring how technology can amplify human creativity and
              productivity.
            </p>
            <p
              className="about-text text-text-secondary text-base md:text-lg leading-relaxed mt-4"
              style={{ opacity: 0 }}
            >
              I&apos;m always looking for new challenges and opportunities to
              grow as a developer. When I&apos;m not coding, I&apos;m exploring
              the latest in AI research and open-source development.
            </p>

            {/* Core Competencies List for Semantic HTML Compliance */}
            <ul className="about-text mt-6 space-y-2.5" style={{ opacity: 0 }}>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Autonomous AI Multi-Agent Systems &amp; LLM Workflows</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Full-Stack Web Engineering with Next.js, React &amp; TypeScript</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Modern Responsive Design, GSAP Micro-Interactions &amp; Tailwind CSS</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span>Production Serverless APIs &amp; Cloud Database Architectures</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-container relative">
          <div className="timeline-line absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-accent/30" style={{ transform: "scaleY(0)" }} />

          <div className="space-y-12 md:space-y-16">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`timeline-item relative flex flex-col md:flex-row gap-6 md:gap-12 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                style={{ opacity: 0 }}
              >
                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full bg-accent -translate-x-1/2 z-10 shadow-[0_0_12px_var(--glow)]" />

                {/* Content */}
                <div
                  className={`flex-1 pl-8 md:pl-0 ${
                    i % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:pl-16 md:text-left"
                  }`}
                >
                  <span className="text-accent text-sm font-semibold uppercase tracking-widest">
                    {item.period}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
