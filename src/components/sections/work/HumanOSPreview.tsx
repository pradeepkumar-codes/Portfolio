"use client";

import {
  Fingerprint,
  Brain,
  Network,
  Users,
  Workflow,
  Sparkles,
  Activity,
  Sliders,
  CheckCircle2,
  Cpu,
  Layers,
} from "lucide-react";
import { useState } from "react";

export function HumanOSPreview() {
  const [personalityMode, setPersonalityMode] = useState<string>("Empathetic Companion");
  const [empathyLevel, setEmpathyLevel] = useState<number>(92);
  const [analyticalDepth, setAnalyticalDepth] = useState<number>(78);

  const personalityPresets = [
    {
      name: "Empathetic Companion",
      short: "Empathetic",
      empathy: 92,
      analytical: 78,
      icon: Fingerprint,
      desc: "Adaptive emotional resonance & warm tone",
    },
    {
      name: "Analytical Architect",
      short: "Analytical",
      empathy: 56,
      analytical: 98,
      icon: Brain,
      desc: "Mathematical precision & structured logic",
    },
    {
      name: "Creative Synthesizer",
      short: "Creative",
      empathy: 88,
      analytical: 84,
      icon: Sparkles,
      desc: "Lateral ideation & multi-agent synthesis",
    },
  ];

  return (
    <div className="relative w-full rounded-2xl bg-[#070707] border border-white/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)] group">
      {/* Red Ambient Radial Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#FF102A]/15 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Futuristic HUD Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3 border-b border-white/10 bg-black/80 backdrop-blur-md gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-[#FF102A] shadow-[0_0_8px_#FF102A] animate-pulse" />
          <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
            HUMAN OS // INTELLIGENCE ENGINE
          </span>
          <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
            KERNEL v3.4
          </span>
        </div>

        <div className="flex items-center gap-3 text-[11px] font-mono text-white/60">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <Activity size={12} className="animate-pulse" /> Swarm: Active
          </span>
          <span className="text-white/20">|</span>
          <span className="text-white/50">Context: 48.2k tokens</span>
        </div>
      </div>

      {/* Main Dashboard Content */}
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        
        {/* ================= PRIMARY HIGHLIGHT: CUSTOMIZABLE AI PERSONALITY ================= */}
        <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-white/[0.04] via-black/90 to-[#FF102A]/10 border border-[#FF102A]/30 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3.5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#FF102A] uppercase bg-[#FF102A]/10 border border-[#FF102A]/30 px-2 py-0.5 rounded">
                  SIGNATURE FEATURE
                </span>
                <span className="text-xs text-white/50 font-mono">Neural Modulation</span>
              </div>
              <h4 className="text-sm sm:text-base font-bold text-white mt-1">
                Customizable AI Mode with Human Personality
              </h4>
            </div>
            <div className="text-xs font-mono font-semibold text-[#FF102A] bg-black/80 border border-[#FF102A]/40 px-3 py-1 rounded-md self-start sm:self-auto shrink-0">
              {personalityMode}
            </div>
          </div>

          {/* Mode Selector Segmented Grid (Evenly Aligned & Readable) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
            {personalityPresets.map((preset) => {
              const Icon = preset.icon;
              const isSelected = personalityMode === preset.name;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    setPersonalityMode(preset.name);
                    setEmpathyLevel(preset.empathy);
                    setAnalyticalDepth(preset.analytical);
                  }}
                  className={`p-3 rounded-lg text-left transition-all border ${
                    isSelected
                      ? "bg-[#FF102A] border-[#FF102A] text-white shadow-[0_0_15px_rgba(255,16,42,0.45)]"
                      : "bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Icon size={14} className={isSelected ? "text-white" : "text-[#FF102A]"} />
                    <span>{preset.short} Mode</span>
                  </div>
                  <p className={`text-[10px] mt-1.5 leading-snug ${isSelected ? "text-white/90" : "text-white/40"}`}>
                    {preset.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Real-time Resonance Telemetry Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3 border-t border-white/10">
            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/70 mb-1.5">
                <span>Empathy Resonance Index</span>
                <span className="text-[#FF102A] font-bold">{empathyLevel}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-red-600 to-[#FF102A] rounded-full transition-all duration-300"
                  style={{ width: `${empathyLevel}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[11px] font-mono text-white/70 mb-1.5">
                <span>Analytical Rigor Index</span>
                <span className="text-white font-bold">{analyticalDepth}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-neutral-400 to-white rounded-full transition-all duration-300"
                  style={{ width: `${analyticalDepth}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ================= SECONDARY HUD MODULES: MEMORY & MULTI-AGENT SWARM ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          {/* Module 1: Memory-Trained Human AI (Dense & Informative) */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Brain size={14} className="text-[#FF102A]" />
                <span className="text-xs font-bold text-white">Memory-Trained Vault</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded">
                Persistent Sync
              </span>
            </div>

            <div className="space-y-2 text-[11px] font-mono text-white/80">
              <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5">
                <span className="text-white/60">Episodic Context</span>
                <span className="text-white font-semibold">User Workflows Synced</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-black/50 border border-white/5">
                <span className="text-white/60">Semantic Anchors</span>
                <span className="text-[#FF102A] font-semibold">14 Longitudinal Nodes</span>
              </div>
            </div>
          </div>

          {/* Module 2: Multi-Agent Swarm Orchestration */}
          <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.02] border border-white/10 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between pb-2 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Network size={14} className="text-[#FF102A]" />
                <span className="text-xs font-bold text-white">Multi-Agent Swarm</span>
              </div>
              <span className="text-[10px] font-mono text-[#FF102A] bg-[#FF102A]/10 border border-[#FF102A]/20 px-2 py-0.5 rounded">
                Consensus Reached
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
              <div className="p-2 rounded bg-black/50 border border-white/5">
                <Workflow size={13} className="mx-auto mb-1 text-[#FF102A]" />
                <div className="font-semibold text-white">Router</div>
                <div className="text-[9px] text-emerald-400 mt-0.5">Partitioning</div>
              </div>
              <div className="p-2 rounded bg-black/50 border border-white/5">
                <Brain size={13} className="mx-auto mb-1 text-[#FF102A]" />
                <div className="font-semibold text-white">Memory</div>
                <div className="text-[9px] text-emerald-400 mt-0.5">Vector Query</div>
              </div>
              <div className="p-2 rounded bg-black/50 border border-white/5">
                <Users size={13} className="mx-auto mb-1 text-[#FF102A]" />
                <div className="font-semibold text-white">Executor</div>
                <div className="text-[9px] text-emerald-400 mt-0.5">Coordinated</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
