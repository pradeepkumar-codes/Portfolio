"use client";

import {
  PanelsTopLeft,
  Box,
  WandSparkles,
  Palette,
  Move,
  HardDrive,
  Compass,
  CheckCircle2,
  Ruler,
  MousePointer2,
  Maximize2,
} from "lucide-react";
import { useState } from "react";

export function Design4Preview() {
  const [viewMode, setViewMode] = useState<"2D" | "3D">("2D");
  const [selectedItem, setSelectedItem] = useState<"sofa" | "dining">("dining");

  return (
    <div className="relative w-full rounded-2xl bg-[#080808] border border-white/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.85)] group">
      {/* Red Ambient Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#FF2828]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Application Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-5 py-3 border-b border-white/10 bg-black/80 backdrop-blur-md gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF2828] shadow-[0_0_8px_#FF2828]" />
            <span className="font-bold text-xs sm:text-sm tracking-tight text-white font-mono">
              4DESIGN STUDIO // SUITE v2.4
            </span>
          </div>
          <span className="hidden sm:inline-block w-px h-3.5 bg-white/15" />
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono bg-emerald-950/40 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
            <HardDrive size={11} /> Local-First Project
          </span>
        </div>

        {/* 2D / 3D Mode Switcher Toggle */}
        <div className="flex items-center p-1 rounded-lg bg-white/5 border border-white/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("2D")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
              viewMode === "2D"
                ? "bg-[#FF2828] text-white shadow-[0_0_12px_rgba(255,40,40,0.5)] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            <PanelsTopLeft size={13} />
            2D Floor Plan
          </button>
          <button
            type="button"
            onClick={() => setViewMode("3D")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-medium transition-all ${
              viewMode === "3D"
                ? "bg-[#FF2828] text-white shadow-[0_0_12px_rgba(255,40,40,0.5)] font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Box size={13} />
            3D Spatial View
          </button>
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="p-4 sm:p-5 flex flex-col gap-4">
        
        {/* Workspace Toolbar & Telemetry */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5 text-xs font-mono">
          <div className="flex items-center gap-3 text-white/70">
            <span className="flex items-center gap-1 text-[#FF2828] font-bold">
              <Ruler size={13} /> Room Dimensions: 5.80m × 4.20m (24.36 m²)
            </span>
          </div>
          <div className="flex items-center gap-3 text-white/50 text-[11px]">
            <span className="hidden sm:inline">Grid: 25cm Snap</span>
            <span className="text-white/20 hidden sm:inline">|</span>
            <span className="text-emerald-400 font-medium">BOQ: Spec Linked</span>
          </div>
        </div>

        {/* Architectural Visualizer Canvas (Responsive & Structured) */}
        <div className="relative w-full rounded-xl bg-gradient-to-b from-[#0b0b0b] to-[#040404] border border-white/10 p-3 sm:p-4 overflow-hidden flex flex-col justify-between">
          
          {/* Subtle Blueprint Grid Pattern */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Canvas SVG Display */}
          <div className="relative z-10 w-full flex items-center justify-center my-2">
            {viewMode === "2D" ? (
              /* ================= 2D ARCHITECTURAL FLOOR PLAN (VECTOR SVG) ================= */
              <svg
                viewBox="0 0 540 280"
                className="w-full max-w-[500px] h-auto select-none"
                style={{ filter: "drop-shadow(0 0 20px rgba(0,0,0,0.8))" }}
              >
                {/* Outer Room Dimension Callouts (Never Colliding) */}
                {/* Horizontal Dimension: 5.80m */}
                <line x1="60" y1="20" x2="480" y2="20" stroke="#FF2828" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 60 16 L 60 24 M 480 16 L 480 24" stroke="#FF2828" strokeWidth="1.5" />
                <rect x="235" y="10" width="70" height="20" rx="3" fill="#080808" stroke="#FF2828" strokeWidth="1" />
                <text x="270" y="24" fill="#FF2828" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  5.80 m
                </text>

                {/* Vertical Dimension: 4.20m */}
                <line x1="25" y1="40" x2="25" y2="250" stroke="#FF2828" strokeWidth="1" strokeDasharray="3 3" />
                <path d="M 21 40 L 29 40 M 21 250 L 29 250" stroke="#FF2828" strokeWidth="1.5" />
                <rect x="5" y="135" width="40" height="20" rx="3" fill="#080808" stroke="#FF2828" strokeWidth="1" />
                <text x="25" y="149" fill="#FF2828" fontSize="10" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
                  4.20m
                </text>

                {/* Main Perimeter Walls */}
                <rect
                  x="60"
                  y="40"
                  width="420"
                  height="210"
                  fill="#0d0d0d"
                  stroke="#333333"
                  strokeWidth="3"
                />

                {/* North Wall Windows */}
                <line x1="140" y1="40" x2="240" y2="40" stroke="#60A5FA" strokeWidth="5" />
                <line x1="300" y1="40" x2="400" y2="40" stroke="#60A5FA" strokeWidth="5" />
                <text x="190" y="35" fill="#60A5FA" fontSize="8" fontFamily="monospace" textAnchor="middle">WINDOW (1.8m)</text>
                <text x="350" y="35" fill="#60A5FA" fontSize="8" fontFamily="monospace" textAnchor="middle">WINDOW (1.8m)</text>

                {/* South Entrance Door Opening & Swing Arc */}
                <line x1="420" y1="250" x2="460" y2="250" stroke="#080808" strokeWidth="5" />
                <path d="M 420 250 A 40 40 0 0 1 460 210" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
                <line x1="420" y1="250" x2="420" y2="210" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" />
                <text x="440" y="265" fill="#FFFFFF" fontSize="8" fontFamily="monospace" opacity="0.5" textAnchor="middle">ENTRY</text>

                {/* Interior Zone Boundary (Subtle Dashed Partition) */}
                <line x1="270" y1="45" x2="270" y2="245" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 4" opacity="0.15" />

                {/* Zone Labels */}
                <text x="165" y="65" fill="#FFFFFF" fontSize="11" fontWeight="bold" opacity="0.9" textAnchor="middle">
                  LIVING ZONE
                </text>
                <text x="165" y="80" fill="#FFFFFF" fontSize="9" fontFamily="monospace" opacity="0.4" textAnchor="middle">
                  14.2 m² • North Aspect
                </text>

                <text x="375" y="65" fill="#FFFFFF" fontSize="11" fontWeight="bold" opacity="0.9" textAnchor="middle">
                  DINING ZONE
                </text>
                <text x="375" y="80" fill="#FFFFFF" fontSize="9" fontFamily="monospace" opacity="0.4" textAnchor="middle">
                  10.1 m² • East Light
                </text>

                {/* ================= FURNITURE 1: MODULAR SECTIONAL SOFA ================= */}
                <g
                  onClick={() => setSelectedItem("sofa")}
                  className="cursor-pointer group"
                >
                  {/* Area Rug under Sofa */}
                  <rect x="85" y="100" width="160" height="130" rx="4" fill="#FFFFFF" opacity="0.03" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" />

                  {/* L-Shape Sectional Sofa Body */}
                  <path
                    d="M 95 110 L 225 110 L 225 145 L 140 145 L 140 215 L 95 215 Z"
                    fill={selectedItem === "sofa" ? "rgba(255, 40, 40, 0.25)" : "#1a1a1a"}
                    stroke={selectedItem === "sofa" ? "#FF2828" : "#444444"}
                    strokeWidth={selectedItem === "sofa" ? "2" : "1.5"}
                  />
                  {/* Coffee Table */}
                  <rect x="155" y="160" width="55" height="40" rx="3" fill="#222222" stroke="#444444" strokeWidth="1" />
                  <text x="182" y="184" fill="#FFFFFF" fontSize="8" fontFamily="monospace" opacity="0.6" textAnchor="middle">TABLE</text>

                  {/* Furniture Label & Tag */}
                  <text x="140" y="132" fill={selectedItem === "sofa" ? "#FFFFFF" : "#AAAAAA"} fontSize="9" fontWeight="bold" textAnchor="middle">
                    Sectional Sofa (2.4m)
                  </text>
                </g>

                {/* ================= FURNITURE 2: OAK DINING SET ================= */}
                <g
                  onClick={() => setSelectedItem("dining")}
                  className="cursor-pointer group"
                >
                  {/* Dining Table Center Rectangle */}
                  <rect
                    x="320"
                    y="125"
                    width="110"
                    height="65"
                    rx="4"
                    fill={selectedItem === "dining" ? "rgba(255, 40, 40, 0.25)" : "#1a1a1a"}
                    stroke={selectedItem === "dining" ? "#FF2828" : "#444444"}
                    strokeWidth={selectedItem === "dining" ? "2" : "1.5"}
                  />

                  {/* 6 Dining Chairs */}
                  {/* Top 3 chairs */}
                  <rect x="330" y="105" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />
                  <rect x="364" y="105" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />
                  <rect x="398" y="105" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />
                  {/* Bottom 3 chairs */}
                  <rect x="330" y="195" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />
                  <rect x="364" y="195" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />
                  <rect x="398" y="195" width="22" height="15" rx="2" fill="#262626" stroke="#444444" strokeWidth="1" />

                  {/* Dining Label & Dimension Tag */}
                  <text x="375" y="157" fill={selectedItem === "dining" ? "#FFFFFF" : "#AAAAAA"} fontSize="9" fontWeight="bold" textAnchor="middle">
                    Oak Dining Set
                  </text>
                  <text x="375" y="172" fill="#FF2828" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    1.80m × 0.90m
                  </text>
                </g>
              </svg>
            ) : (
              /* ================= 3D ISOMETRIC WIREFRAME PERSPECTIVE ================= */
              <svg
                viewBox="0 0 540 280"
                className="w-full max-w-[500px] h-auto select-none"
                style={{ filter: "drop-shadow(0 0 25px rgba(255,40,40,0.15))" }}
              >
                {/* 3D Isometric Floor Grid Polygon */}
                <polygon
                  points="270,40 480,130 270,250 60,150"
                  fill="#0c0c0c"
                  stroke="#333333"
                  strokeWidth="2"
                />

                {/* Isometric Floor Grid Lines */}
                <line x1="165" y1="95" x2="375" y2="190" stroke="#FFFFFF" strokeWidth="1" opacity="0.1" />
                <line x1="375" y1="85" x2="165" y2="200" stroke="#FFFFFF" strokeWidth="1" opacity="0.1" />
                <line x1="270" y1="40" x2="270" y2="250" stroke="#FFFFFF" strokeWidth="1" opacity="0.1" strokeDasharray="3 3" />

                {/* Rear Wall Heights (3D Room Shell) */}
                <polygon
                  points="60,150 270,40 270,0 60,90"
                  fill="rgba(255,40,40,0.04)"
                  stroke="#FF2828"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                <polygon
                  points="270,40 480,130 480,80 270,0"
                  fill="rgba(255,255,255,0.02)"
                  stroke="#444444"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* 3D Sectional Sofa Isometric Extruded Block */}
                <g onClick={() => setSelectedItem("sofa")} className="cursor-pointer">
                  <polygon
                    points="140,140 210,110 240,125 170,155"
                    fill={selectedItem === "sofa" ? "rgba(255,40,40,0.4)" : "#222222"}
                    stroke={selectedItem === "sofa" ? "#FF2828" : "#555555"}
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="140,140 170,155 170,180 140,165"
                    fill={selectedItem === "sofa" ? "rgba(255,40,40,0.5)" : "#181818"}
                    stroke={selectedItem === "sofa" ? "#FF2828" : "#444444"}
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="170,155 240,125 240,150 170,180"
                    fill={selectedItem === "sofa" ? "rgba(255,40,40,0.3)" : "#2a2a2a"}
                    stroke={selectedItem === "sofa" ? "#FF2828" : "#444444"}
                    strokeWidth="1.5"
                  />
                  <text x="185" y="145" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle">
                    Sectional Sofa (3D)
                  </text>
                </g>

                {/* 3D Dining Table Isometric Extruded Block */}
                <g onClick={() => setSelectedItem("dining")} className="cursor-pointer">
                  <polygon
                    points="320,130 380,105 420,125 360,150"
                    fill={selectedItem === "dining" ? "rgba(255,40,40,0.4)" : "#222222"}
                    stroke={selectedItem === "dining" ? "#FF2828" : "#555555"}
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="320,130 360,150 360,175 320,155"
                    fill={selectedItem === "dining" ? "rgba(255,40,40,0.5)" : "#181818"}
                    stroke={selectedItem === "dining" ? "#FF2828" : "#444444"}
                    strokeWidth="1.5"
                  />
                  <polygon
                    points="360,150 420,125 420,150 360,175"
                    fill={selectedItem === "dining" ? "rgba(255,40,40,0.3)" : "#2a2a2a"}
                    stroke={selectedItem === "dining" ? "#FF2828" : "#444444"}
                    strokeWidth="1.5"
                  />
                  <text x="370" y="138" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle">
                    Oak Dining Set (3D)
                  </text>
                </g>

                {/* Lighting Cone Ambient Visualizer */}
                <path d="M 270 20 L 220 120 L 320 120 Z" fill="rgba(255,40,40,0.06)" />
                <circle cx="270" cy="20" r="3" fill="#FF2828" />
                <text x="270" y="12" fill="#FF2828" fontSize="8" fontFamily="monospace" textAnchor="middle">
                  RECESSED LIGHTING (3000K)
                </text>
              </svg>
            )}
          </div>

          {/* Component Inspector Strip (Below Canvas with zero overlap) */}
          <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-white/50 font-mono">Selected Element:</span>
              <span className="text-white font-bold">
                {selectedItem === "dining" ? "Modern Oak Dining Set" : "Modular Sectional Sofa"}
              </span>
              <span className="text-[#FF2828] font-mono text-[11px] bg-[#FF2828]/10 px-2 py-0.5 rounded border border-[#FF2828]/20">
                {selectedItem === "dining" ? "1.80m × 0.90m • 6 Chairs" : "2.40m × 1.60m • Charcoal Bouclé"}
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-white/50">
              <span>Finish: {selectedItem === "dining" ? "Smoked Natural Oak" : "Bouclé Weave"}</span>
              <span className="text-white/20">•</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 size={12} /> Spec Sheet Verified
              </span>
            </div>
          </div>
        </div>

        {/* AI Assistant Command Bar (Full Width & Generous Padding) */}
        <div className="rounded-xl bg-[#0c0c0c] border border-white/10 p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 w-full">
            <div className="w-8 h-8 rounded-lg bg-[#FF2828]/15 border border-[#FF2828]/30 flex items-center justify-center text-[#FF2828] shrink-0">
              <WandSparkles size={16} />
            </div>
            <div className="w-full">
              <div className="text-[10px] font-mono text-[#FF2828] uppercase tracking-wider font-semibold">
                Your AI Interior Designer • From Imagination to Visualization
              </div>
              <div className="text-xs text-white/90 mt-0.5 truncate font-normal">
                &ldquo;Apply herringbone smoked oak flooring with recessed cove lighting and minimalist travertine accents&rdquo;
              </div>
            </div>
          </div>
          <button
            type="button"
            className="px-4 py-2 rounded-lg bg-[#FF2828] hover:bg-[#ff3b3b] text-white text-xs font-semibold shrink-0 transition-colors shadow-[0_0_15px_rgba(255,40,40,0.4)]"
          >
            Synthesize
          </button>
        </div>

      </div>
    </div>
  );
}
