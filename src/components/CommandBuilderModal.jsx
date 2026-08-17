import React from "react";
import { X, Sliders } from "lucide-react";
import { CommandBuilder } from "./CommandBuilder";

export const CommandBuilderModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-2xl bg-obsidian-bg border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(0,254,230,0.08)] animate-[scaleIn_0.25s_ease-out] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-px left-1/2 -translate-x-1/2 w-48 h-px bg-linear-to-r from-transparent via-obsidian-cyan/50 to-transparent" />
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-obsidian-cyan/10 flex items-center justify-center">
              <Sliders size={16} className="text-obsidian-cyan" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-grotesk">Interactive Command Configurator</h3>
              <p className="text-[10px] text-obsidian-muted/60 font-mono">Build custom scaffolding commands visually</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-obsidian-muted/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
            <X size={16} />
          </button>
        </div>
        
        {/* Body content */}
        <div className="p-1.5 bg-black/20">
          <CommandBuilder hideHeader />
        </div>
      </div>
    </div>
  );
};

export default CommandBuilderModal;
