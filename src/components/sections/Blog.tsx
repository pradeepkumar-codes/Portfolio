"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { blogPosts, blogCategories } from "@/data/blog";
import { Clock, ArrowRight } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Blog() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".blog-heading",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".blog-heading",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".blog-filters",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".blog-filters",
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const cards = document.querySelectorAll(".blog-card");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, 50);
    return () => clearTimeout(timer);
  }, [activeFilter]);

  const filtered =
    activeFilter === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeFilter);

  return (
    <section ref={sectionRef} id="blog" className="section-padding relative">
      <div className="max-w-[1400px] mx-auto">
        {/* Heading */}
        <h2
          className="blog-heading heading-section text-white mb-12 md:mb-16"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          BLOG
        </h2>

        {/* Filters */}
        <div
          className="blog-filters flex flex-wrap gap-3 mb-12"
          style={{ opacity: 0 }}
        >
          {blogCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-accent text-white"
                  : "bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:border-accent/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((post, i) => (
            <article
              key={post.id}
              className={`blog-card group bg-bg-card border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 ${
                post.featured && i === 0 ? "md:col-span-2" : ""
              }`}
              style={{ opacity: 0 }}
            >
              {/* Image placeholder */}
              <div
                className={`relative overflow-hidden ${
                  post.featured && i === 0 ? "h-[250px] md:h-[350px]" : "h-[200px] md:h-[250px]"
                }`}
              >
                <div className="w-full h-full bg-gradient-to-br from-accent/15 via-crimson/8 to-bg-card flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                  <span className="text-6xl md:text-8xl font-extrabold text-white/[0.03]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-transparent to-transparent" />

                {/* Category tag */}
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-semibold uppercase tracking-wider">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 text-text-secondary text-xs mb-3">
                  <span>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-text-secondary/50" />
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors leading-tight">
                  {post.title}
                </h3>

                <p className="text-text-secondary text-sm leading-relaxed mb-5">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-2 text-accent text-sm font-medium group-hover:gap-3 transition-all">
                  Read Article
                  <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
