"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/data/site";
import {
  Send,
  Mail,
  MapPin,
  ArrowUpRight,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    _gotcha: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-heading",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".contact-heading",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".contact-subtitle",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-subtitle",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".contact-form-field",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-form",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".contact-info-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-info",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};

    if (!formState.name.trim()) {
      errs.name = "Name is required";
    } else if (formState.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters";
    }

    if (!formState.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      errs.email = "Invalid email address";
    }

    if (formState.phone.trim()) {
      const phoneRegex = /^[+]?[\d\s\-().]{6,25}$/;
      if (!phoneRegex.test(formState.phone.trim())) {
        errs.phone = "Invalid phone number format";
      }
    }

    if (!formState.subject.trim()) {
      errs.subject = "Subject is required";
    } else if (formState.subject.trim().length < 2) {
      errs.subject = "Subject must be at least 2 characters";
    }

    if (!formState.message.trim()) {
      errs.message = "Message is required";
    } else if (formState.message.trim().length < 10) {
      errs.message = "Message must be at least 10 characters";
    }

    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.error || "Failed to send message. Please try again."
        );
      }

      setSubmitted(true);
      setFormState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        _gotcha: "",
      });
    } catch (err: unknown) {
      if (err instanceof Error) {
        setServerError(err.message);
      } else {
        setServerError("An unexpected error occurred. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-padding relative overflow-hidden"
    >
      {/* Subtle glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Heading */}
        <h2
          className="contact-heading heading-section text-white mb-4"
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          LET&apos;S CONNECT
        </h2>
        <p
          className="contact-subtitle text-text-secondary text-lg md:text-xl mb-16 max-w-xl"
          style={{ opacity: 0 }}
        >
          Have a project in mind or just want to chat? I&apos;d love to hear
          from you.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 w-full max-w-full min-w-0">
          {/* Form */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="contact-form space-y-4 sm:space-y-5 w-full max-w-full min-w-0"
          >
            {/* Honeypot field for bot protection */}
            <input
              type="text"
              name="_gotcha"
              value={formState._gotcha}
              onChange={(e) =>
                setFormState({ ...formState, _gotcha: e.target.value })
              }
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-text-secondary mb-1.5 sm:mb-2"
                >
                  Name <span className="text-accent">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  disabled={submitting}
                  value={formState.name}
                  onChange={(e) =>
                    setFormState({ ...formState, name: e.target.value })
                  }
                  className="w-full px-4 py-3 sm:py-3.5 bg-bg-card border border-border rounded-xl text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all disabled:opacity-60"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="text-accent text-xs mt-1.5">{errors.name}</p>
                )}
              </div>

              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-text-secondary mb-1.5 sm:mb-2"
                >
                  Email <span className="text-accent">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  disabled={submitting}
                  value={formState.email}
                  onChange={(e) =>
                    setFormState({ ...formState, email: e.target.value })
                  }
                  className="w-full px-4 py-3 sm:py-3.5 bg-bg-card border border-border rounded-xl text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all disabled:opacity-60"
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-accent text-xs mt-1.5">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Row 2: Phone & Subject */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-text-secondary mb-1.5 sm:mb-2"
                >
                  Contact Number{" "}
                  <span className="text-xs text-text-secondary/60 lowercase font-normal">
                    (optional)
                  </span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  disabled={submitting}
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState({ ...formState, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 sm:py-3.5 bg-bg-card border border-border rounded-xl text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all disabled:opacity-60"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && (
                  <p className="text-accent text-xs mt-1.5">{errors.phone}</p>
                )}
              </div>

              <div className="contact-form-field" style={{ opacity: 0 }}>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-text-secondary mb-1.5 sm:mb-2"
                >
                  Subject <span className="text-accent">*</span>
                </label>
                <input
                  id="subject"
                  type="text"
                  disabled={submitting}
                  value={formState.subject}
                  onChange={(e) =>
                    setFormState({ ...formState, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 sm:py-3.5 bg-bg-card border border-border rounded-xl text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all disabled:opacity-60"
                  placeholder="Project Inquiry / Opportunity"
                />
                {errors.subject && (
                  <p className="text-accent text-xs mt-1.5">{errors.subject}</p>
                )}
              </div>
            </div>

            {/* Row 3: Message */}
            <div className="contact-form-field" style={{ opacity: 0 }}>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-text-secondary mb-1.5 sm:mb-2"
              >
                Message <span className="text-accent">*</span>
              </label>
              <textarea
                id="message"
                rows={5}
                disabled={submitting}
                value={formState.message}
                onChange={(e) =>
                  setFormState({ ...formState, message: e.target.value })
                }
                className="w-full px-4 py-3 sm:py-3.5 bg-bg-card border border-border rounded-xl text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all resize-none disabled:opacity-60"
                placeholder="Tell me about your project, timeline, or requirements..."
              />
              {errors.message && (
                <p className="text-accent text-xs mt-1.5">{errors.message}</p>
              )}
            </div>

            {/* Server Error Alert */}
            {serverError && (
              <div className="contact-form-field p-4 bg-[#FF102A]/10 border border-[#FF102A]/30 rounded-xl text-white text-sm flex items-start gap-3">
                <AlertCircle size={18} className="text-[#FF102A] shrink-0 mt-0.5" />
                <span className="flex-1">{serverError}</span>
              </div>
            )}

            {/* Row 4: Submit / Success */}
            <div className="contact-form-field" style={{ opacity: 0 }}>
              {submitted ? (
                <div className="p-6 bg-green-500/10 border border-green-500/30 rounded-xl text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                    <CheckCircle2 size={24} />
                  </div>
                  <div className="text-white font-semibold text-base">
                    Message sent successfully!
                  </div>
                  <p className="text-text-secondary text-sm">
                    Thank you for reaching out. Your message has been delivered to Pradeep, and I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setServerError(null);
                    }}
                    className="mt-2 inline-flex items-center text-xs font-semibold uppercase tracking-wider text-accent hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={submitting}
                  className={`group w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 hover:shadow-[0_0_30px_var(--glow)] transition-all duration-300 cursor-pointer ${
                    submitting ? "opacity-75 cursor-not-allowed" : ""
                  }`}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={16}
                        className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          {/* Info Cards */}
          <div className="contact-info space-y-4 sm:space-y-6 w-full max-w-full min-w-0">
            <div
              className="contact-info-card bg-bg-card border border-border rounded-2xl p-4 sm:p-6 hover:border-accent/30 transition-all duration-300 w-full max-w-full min-w-0 overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3.5 sm:gap-4 mb-2.5 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-accent" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-text-secondary uppercase tracking-wider">
                  Email
                </span>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-base sm:text-lg font-medium text-white hover:text-accent transition-colors break-all block"
              >
                {siteConfig.email}
              </a>
            </div>

            <div
              className="contact-info-card bg-bg-card border border-border rounded-2xl p-4 sm:p-6 hover:border-accent/30 transition-all duration-300 w-full max-w-full min-w-0 overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3.5 sm:gap-4 mb-2.5 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-accent" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-text-secondary uppercase tracking-wider">
                  Location
                </span>
              </div>
              <p className="text-base sm:text-lg font-medium text-white break-words">
                {siteConfig.location}
              </p>
            </div>

            <div
              className="contact-info-card bg-bg-card border border-border rounded-2xl p-4 sm:p-6 hover:border-accent/30 transition-all duration-300 w-full max-w-full min-w-0 overflow-hidden"
              style={{ opacity: 0 }}
            >
              <div className="flex items-center gap-3.5 sm:gap-4 mb-2.5 sm:mb-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-green-500/10 flex items-center justify-center shrink-0">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500 animate-pulse" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-text-secondary uppercase tracking-wider">
                  Availability
                </span>
              </div>
              <p className="text-base sm:text-lg font-medium text-white break-words">
                {siteConfig.availability}
              </p>
              <p className="text-xs sm:text-sm text-text-secondary mt-1 break-words">
                Open to freelance projects and collaborations
              </p>
            </div>

            {/* Social links */}
            <div
              className="contact-info-card flex flex-wrap gap-2.5 sm:gap-3 pt-2 sm:pt-4"
              style={{ opacity: 0 }}
            >
              {Object.entries(siteConfig.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-bg-card border border-border rounded-xl text-xs sm:text-sm text-text-secondary hover:text-white hover:border-accent/30 transition-all duration-300"
                >
                  {name.charAt(0).toUpperCase() + name.slice(1)}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
