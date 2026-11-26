"use client";

import {
  GraduationCap,
  Users,
  CalendarCheck,
  Calendar,
  Database,
  ShieldCheck,
  Container,
  Search,
  FileText,
  Lock,
} from "lucide-react";
import { useState } from "react";

export function CampusRAGPreview() {
  const [activePortal, setActivePortal] = useState<"Student" | "Faculty" | "Admin">("Student");

  return (
    <div className="relative w-full rounded-2xl bg-[#080808] border border-white/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)] group">
      {/* Subtle Red Ambient Radial Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF1A2E]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Application Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3 border-b border-white/10 bg-black/80 backdrop-blur-md gap-2">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#FF1A2E]/15 border border-[#FF1A2E]/30 flex items-center justify-center text-[#FF1A2E]">
            <GraduationCap size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs sm:text-sm tracking-tight text-white font-mono">
                CAMPUSRAG // UNIVERSITY PORTAL
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-white/50 border border-white/10">
                Architectural Demo
              </span>
            </div>
            <div className="text-[11px] text-white/40 font-mono">
              Role-Gated Academic Retrieval &amp; Operations
            </div>
          </div>
        </div>

        {/* Portal Switcher Tabs (Balanced & Spacious) */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-white/5 border border-white/10 self-start sm:self-auto text-center">
          {(["Student", "Faculty", "Admin"] as const).map((portal) => (
            <button
              key={portal}
              type="button"
              onClick={() => setActivePortal(portal)}
              className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                activePortal === portal
                  ? "bg-[#FF1A2E] text-white shadow-[0_0_12px_rgba(255,26,46,0.4)] font-semibold"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {portal}
            </button>
          ))}
        </div>
      </div>

      {/* Main Dashboard Body */}
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        
        {/* ================= SEMANTIC RETRIEVAL PIPELINE PANEL ================= */}
        <div className="rounded-xl bg-black/60 border border-[#FF1A2E]/30 p-4 sm:p-5 flex flex-col gap-3 relative overflow-hidden">
          
          {/* Header Bar with clean non-overlapping labels */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/5 text-xs font-mono">
            <span className="text-[#FF1A2E] font-bold flex items-center gap-1.5">
              <Database size={13} /> pgvector Semantic Retrieval Engine
            </span>
            <span className="text-emerald-400 font-semibold bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] self-start sm:self-auto">
              Simulated Vector Match: 0.942
            </span>
          </div>

          {/* Search Query Bar */}
          <div className="flex items-center gap-2.5 bg-[#0e0e0e] border border-white/10 rounded-lg px-3.5 py-2.5">
            <Search size={15} className="text-[#FF1A2E] shrink-0" />
            <span className="text-xs text-white/90 truncate">
              &ldquo;What is the university policy on minimum attendance for semester exam eligibility?&rdquo;
            </span>
          </div>

          {/* Retrieved Document Chunk Citation Box */}
          <div className="p-3.5 rounded-lg bg-white/[0.02] border border-white/5 flex flex-col gap-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-white/40">
              <span className="flex items-center gap-1 text-[#FF1A2E] font-semibold">
                <FileText size={11} /> Source: Academic Ordinance §4.2 (Mock Institutional Chunk)
              </span>
              <span>FastAPI Vector Route</span>
            </div>
            <p className="text-white/80 leading-relaxed font-light text-xs sm:text-sm">
              &ldquo;Candidates must maintain a minimum aggregate attendance of 75% in theoretical lectures and 80% in laboratory practicals to qualify for end-semester examinations.&rdquo;
            </p>
          </div>
        </div>

        {/* ================= OPERATIONAL MODULES (SPACIOUS 3-COLUMN GRID) ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          
          {/* Card 1: Attendance Policy Engine */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <CalendarCheck size={14} className="text-[#FF1A2E]" /> Attendance Policy
              </span>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded">
                Active Rule
              </span>
            </div>
            <p className="text-[11px] text-white/60 font-mono leading-relaxed">
              75% Minimum Threshold Automated Warning System &amp; Portal Notification
            </p>
          </div>

          {/* Card 2: Timetable Matrix Engine */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <Calendar size={14} className="text-[#FF1A2E]" /> Timetable Matrix
              </span>
              <span className="text-[10px] font-mono text-white/40">Conflict-Free</span>
            </div>
            <p className="text-[11px] text-white/60 font-mono leading-relaxed">
              Dynamic Class Scheduling, Faculty Load Balance &amp; Room Allocator
            </p>
          </div>

          {/* Card 3: Security & Docker Container */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-bold text-white">
                <ShieldCheck size={14} className="text-[#FF1A2E]" /> Security &amp; RBAC
              </span>
              <span className="text-[10px] font-mono text-emerald-400">JWT Verified</span>
            </div>
            <p className="text-[11px] text-white/60 font-mono leading-relaxed flex items-center gap-1.5">
              <Container size={12} className="text-[#FF1A2E] shrink-0" /> Tested on Local Docker Server
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
