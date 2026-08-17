import React from "react";
import { Terminal, Cpu, ArrowRight, Layers, Sparkles } from "lucide-react";

export const HolographicDashboardDemo = () => {
  return (
    <div className="my-6 border border-white/5 rounded-2xl bg-black/60 p-6 relative overflow-hidden flex flex-col items-center">
      {/* Grid Overlay background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none opacity-20" />
      
      {/* Cyan & Purple ambient glow backdrops */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info Tag */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/3 border border-white/5 text-[10px] font-mono text-obsidian-muted/60 mb-8 uppercase tracking-wider relative z-10">
        <Sparkles size={11} className="text-obsidian-cyan animate-pulse" />
        <span>Holographic Dashboard Spec Preview</span>
      </div>

      {/* Orbiting concentric rings & Floating Logo container */}
      <div className="relative w-48 h-48 flex items-center justify-center mb-8 z-10">
        
        {/* Outer dashed ring - rotates clockwise */}
        <div className="absolute inset-0 rounded-full border border-dashed border-obsidian-cyan/30 animate-spin-clockwise" />
        
        {/* Inner dotted ring - rotates counter-clockwise */}
        <div className="absolute inset-3 rounded-full border-2 border-dotted border-obsidian-purple/20 animate-spin-counter-clockwise" />

        {/* Diagonal HUD indicators */}
        <div className="absolute inset-6 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/5 pointer-events-none" />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-white/5 pointer-events-none" />

        {/* Central Floating Logo & Glow */}
        <div className="w-16 h-16 rounded-2xl bg-obsidian-bg border border-obsidian-cyan/30 flex items-center justify-center shadow-[0_0_30px_rgba(0,254,230,0.15)] animate-float-glow relative z-10">
          <Terminal size={32} className="text-obsidian-cyan" />
          
          {/* Subtle logo crosshairs */}
          <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-obsidian-cyan" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-obsidian-cyan" />
          <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-obsidian-cyan" />
          <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-obsidian-cyan" />
        </div>
      </div>

      {/* Shimmering Metallic Title */}
      <div className="text-center mb-10 relative z-10">
        <h3 className="text-3xl font-extrabold tracking-tight font-grotesk text-shine mb-2 select-none">
          ZENITH CLI
        </h3>
        <p className="text-xs text-obsidian-muted max-w-sm mx-auto leading-relaxed">
          The ultimate terminal-bound developer environment for React. Structured with zero-latency builds and modular design presets.
        </p>
      </div>

      {/* Grid of Glassmorphic Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full relative z-10">
        {[
          {
            title: "Quick Scaffolder",
            desc: "Generate components and hooks instantly.",
            icon: <Cpu size={16} className="text-obsidian-cyan" />
          },
          {
            title: "Logs Interceptor",
            desc: "Pipes client API logs directly back to bash.",
            icon: <Terminal size={16} className="text-obsidian-purple" />
          },
          {
            title: "Browser Wizard",
            desc: "Rich visual UI dashboard on local port 3002.",
            icon: <Layers size={16} className="text-[#7ee787]" />
          }
        ].map((card, idx) => (
          <div
            key={idx}
            className="glass-shine-card p-4 rounded-xl flex flex-col justify-between h-32 group cursor-pointer"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                {card.icon}
                <span className="text-xs font-bold text-white font-grotesk">{card.title}</span>
              </div>
              <p className="text-[10px] text-obsidian-muted leading-relaxed pr-2">
                {card.desc}
              </p>
            </div>
            
            <div className="flex items-center gap-1 text-[9px] font-mono text-obsidian-muted/40 group-hover:text-white transition-all">
              <span>Read Specs</span>
              <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
