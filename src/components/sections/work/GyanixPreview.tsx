"use client";

import {
  BrainCircuit,
  Video,
  Presentation,
  Code2,
  FileUser,
  Sparkles,
  CheckCircle2,
  Clock,
  Terminal,
} from "lucide-react";
import { useState } from "react";

export function GyanixPreview() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const tools = [
    { name: "AI Assistant", short: "Assistant", icon: BrainCircuit, tag: "Academic Inquiry" },
    { name: "Smart Video", short: "Video", icon: Video, tag: "Curated Content" },
    { name: "PPT Creation", short: "Slides", icon: Presentation, tag: "Slide Synthesis" },
    { name: "Coding Help", short: "Coding", icon: Code2, tag: "Code Explanation" },
    { name: "Resume Builder", short: "Resume", icon: FileUser, tag: "Career Ready" },
  ];

  return (
    <div className="relative w-full rounded-2xl bg-[#080808] border border-white/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)] group">
      {/* Subtle Red Ambient Radial Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF102A]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Application Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3 border-b border-white/10 bg-black/80 backdrop-blur-md gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF102A] shadow-[0_0_8px_#FF102A]" />
          <span className="text-xs font-semibold tracking-wider text-white font-mono">
            GYANIX.APP // STUDENT WORKSPACE
          </span>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-0.5 rounded-full self-start sm:self-auto">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          5 Unified Tools
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        
        {/* Evenly Distributed 5 Feature Tabs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 w-full">
          {tools.map((t, idx) => {
            const Icon = t.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-all text-center ${
                  isActive
                    ? "bg-[#FF102A] text-white shadow-[0_0_15px_rgba(255,16,42,0.4)] font-semibold"
                    : "bg-white/[0.03] text-white/70 hover:text-white hover:bg-white/[0.08] border border-white/5"
                } ${idx === 4 ? "col-span-2 sm:col-span-1" : ""}`}
              >
                <Icon size={14} className={isActive ? "text-white" : "text-[#FF102A]"} />
                <span className="truncate">{t.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Tool Content Stage (Spacious, High Contrast, Readable) */}
        <div className="rounded-xl bg-black/60 border border-white/10 p-4 sm:p-5 flex flex-col gap-4 min-h-[220px] justify-between">
          
          {/* Tool Active Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FF102A]/15 border border-[#FF102A]/30 flex items-center justify-center text-[#FF102A]">
                <Sparkles size={16} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#FF102A] uppercase tracking-wider font-semibold">
                  {tools[activeTab].tag}
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  {tools[activeTab].name} Workspace
                </h4>
              </div>
            </div>
            <span className="text-[10px] font-mono text-white/40 border border-white/10 px-2 py-0.5 rounded">
              v1.4 Interactive
            </span>
          </div>

          {/* Contextual Preview Based on Active Tab */}
          <div className="flex-1 flex flex-col justify-center">
            {activeTab === 0 && (
              /* ================= AI ASSISTANT VIEW ================= */
              <div className="flex flex-col gap-3">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <span className="text-[10px] font-mono text-white/40 uppercase">Student Inquiry</span>
                  <p className="text-xs sm:text-sm text-white font-medium mt-0.5 leading-snug">
                    &ldquo;Explain the difference between Convolutional and Recurrent neural networks.&rdquo;
                  </p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#FF102A]/[0.06] border border-[#FF102A]/20">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF102A] mb-1.5">
                    <CheckCircle2 size={13} />
                    <span>Synthesized Conceptual Guidance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-light">
                    <strong>CNNs</strong> specialize in spatial hierarchies (grid data like images) using shared weight kernels, whereas <strong>RNNs</strong> process sequential temporal dependencies with persistent hidden state vectors.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              /* ================= SMART VIDEO VIEW ================= */
              <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-lg bg-white/[0.03] border border-white/5">
                <div className="w-full sm:w-40 h-24 rounded-lg bg-neutral-900 border border-white/10 flex flex-col justify-between p-2.5 shrink-0">
                  <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                    <span>1080p HD</span>
                    <span className="text-[#FF102A] font-bold">Stanford AI</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-white font-mono">
                    <Video size={14} className="text-[#FF102A]" />
                    <span className="bg-black/60 px-1.5 py-0.5 rounded">18:42</span>
                  </div>
                </div>
                <div className="w-full">
                  <span className="text-[10px] font-mono text-[#FF102A] font-semibold">Recommended Lecture</span>
                  <h5 className="text-sm font-semibold text-white mt-0.5">
                    Visual Recognition &amp; Deep Learning Fundamentals
                  </h5>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    Curated lecture chapters: Backpropagation, Spatial Invariance, Convolution Kernels, and Loss Optimization.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 2 && (
              /* ================= PPT CREATION VIEW ================= */
              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between items-center text-xs text-white/70 font-medium">
                  <span>Structured Presentation (4 Slides Ready)</span>
                  <span className="text-[10px] font-mono text-emerald-400">Export Available (.pptx)</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { num: "01", title: "Problem Definition", detail: "Background & Goals" },
                    { num: "02", title: "Mathematical Model", detail: "Attention Formulations" },
                    { num: "03", title: "Empirical Results", detail: "Benchmark Evaluation" },
                    { num: "04", title: "Conclusions & Q&A", detail: "Future Extensions" },
                  ].map((s) => (
                    <div key={s.num} className="p-2.5 rounded-lg bg-white/[0.02] border border-white/10 text-center">
                      <span className="text-[10px] font-mono text-[#FF102A] block font-bold">{s.num}</span>
                      <div className="text-xs font-semibold text-white truncate mt-0.5">{s.title}</div>
                      <div className="text-[9px] font-mono text-white/40 truncate mt-0.5">{s.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 3 && (
              /* ================= CODING HELP VIEW ================= */
              <div className="p-3.5 rounded-lg bg-[#0e0e0e] border border-white/10 font-mono text-xs">
                <div className="flex justify-between items-center text-white/40 text-[10px] mb-2 pb-1 border-b border-white/5">
                  <span className="flex items-center gap-1.5 text-white/60">
                    <Terminal size={12} className="text-[#FF102A]" /> attention.py
                  </span>
                  <span>PyTorch Tensor Op</span>
                </div>
                <div className="text-emerald-400">def scaled_dot_product_attention(q, k, v, mask=None):</div>
                <div className="text-white/80 pl-4">d_k = q.size(-1)</div>
                <div className="text-white/80 pl-4">scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(d_k)</div>
                <div className="text-[#FF102A] pl-4">return torch.matmul(F.softmax(scores, dim=-1), v)</div>
              </div>
            )}

            {activeTab === 4 && (
              /* ================= RESUME BUILDER VIEW ================= */
              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono text-[#FF102A] font-semibold">ATS SCORE OPTIMIZER</span>
                  <h5 className="text-sm font-semibold text-white mt-0.5">
                    Computer Science Undergraduate Resume
                  </h5>
                  <p className="text-xs text-white/60 mt-1 leading-relaxed">
                    Verified sections: AI Projects, Technical Skills, GitHub Links, Education, Hackathons.
                  </p>
                </div>
                <div className="text-right shrink-0 bg-black/60 px-3.5 py-2 rounded-lg border border-emerald-500/30">
                  <span className="text-2xl font-mono font-black text-emerald-400">96/100</span>
                  <span className="text-[10px] font-mono text-white/40 block">ATS Score</span>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Interactive Command Bar */}
          <div className="flex items-center justify-between bg-[#0e0e0e] border border-white/10 rounded-lg px-3.5 py-2 mt-2">
            <div className="flex items-center gap-2 text-xs text-white/40 font-mono truncate">
              <span className="text-[#FF102A]">&gt;</span>
              <span className="truncate">Enter academic topic, code prompt, or presentation brief...</span>
            </div>
            <span className="px-2.5 py-1 rounded bg-[#FF102A]/20 border border-[#FF102A]/40 text-[#FF102A] text-[10px] font-mono font-semibold shrink-0">
              Submit ↵
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}
