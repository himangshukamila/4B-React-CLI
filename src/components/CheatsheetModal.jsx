import React from "react";
import { X, List } from "lucide-react";
import { CHEATSHEET } from "../service/cheatsheetData";

export const CheatsheetModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />
      <div
        className="relative w-full max-w-2xl bg-obsidian-bg border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(210,187,255,0.08)] animate-[scaleIn_0.25s_ease-out] max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-px left-1/2 -translate-x-1/2 w-48 h-px bg-linear-to-r from-transparent via-obsidian-purple/50 to-transparent" />
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-obsidian-purple flex items-center justify-center">
              <List size={16} className="text-obsidian-purple" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-grotesk">Command Cheatsheet</h3>
              <p className="text-[10px] text-obsidian-muted/60 font-mono">{CHEATSHEET.length} commands · Zenith CLI</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-obsidian-muted/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
            <X size={16} />
          </button>
        </div>
        {/* Command list */}
        <div className="overflow-y-auto p-4 space-y-1">
          {CHEATSHEET.map(({ cmd, desc, color }, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/3 transition-colors group"
            >
              <code
                className="font-mono text-xs shrink-0 w-52 truncate"
                style={{ color }}
              >
                {cmd}
              </code>
              <span className="text-xs text-obsidian-muted group-hover:text-obsidian-text transition-colors">{desc}</span>
            </div>
          ))}
        </div>
        <div className="absolute -bottom-px left-1/2 -translate-x-1/2 w-32 h-px bg-linear-to-r from-transparent via-obsidian-purple/30 to-transparent" />
      </div>
    </div>
  );
};

export default CheatsheetModal;
