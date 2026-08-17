import React, { useState, useEffect } from "react";
import { Keyboard, X } from "lucide-react";

const SHORTCUTS = [
  { keys: ["⌘", "K"], label: "Open search" },
  { keys: ["/"], label: "Focus search" },
  { keys: ["C"], label: "Open command cheatsheet" },
  { keys: ["T"], label: "Back to top" },
  { keys: ["P"], label: "Print / Export PDF" },
  { keys: ["?"], label: "Show this shortcuts overlay" },
  { keys: ["Esc"], label: "Close any open modal" },
];

export const KeyboardShortcuts = ({ onOpenCheatsheet }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if typing in input/textarea
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      switch (e.key) {
        case "?":
          e.preventDefault();
          setIsOpen((v) => !v);
          break;
        case "t":
        case "T":
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          break;
        case "c":
        case "C":
          e.preventDefault();
          onOpenCheatsheet?.();
          break;
        case "p":
        case "P":
          e.preventDefault();
          window.print();
          break;
        case "Escape":
          setIsOpen(false);
          break;
        default:
          break;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onOpenCheatsheet]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-110 flex items-center justify-center p-4"
      onClick={() => setIsOpen(false)}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />
      <div
        className="relative w-full max-w-sm bg-obsidian-bg border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(210,187,255,0.08)] animate-[scaleIn_0.25s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-px left-1/2 -translate-x-1/2 w-40 h-px bg-linear-to-r from-transparent via-obsidian-purple/50 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Keyboard size={15} className="text-obsidian-purple" />
            <span className="text-sm font-bold text-white font-grotesk">Keyboard Shortcuts</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-obsidian-muted/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <X size={15} />
          </button>
        </div>

        {/* Shortcuts list */}
        <div className="p-4 space-y-1.5">
          {SHORTCUTS.map(({ keys, label }) => (
            <div key={label} className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-white/2">
              <span className="text-sm text-obsidian-muted">{label}</span>
              <div className="flex items-center gap-1">
                {keys.map((k) => (
                  <kbd
                    key={k}
                    className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded bg-white/5 border border-white/10 font-mono text-[11px] text-obsidian-muted"
                  >
                    {k}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Hint */}
        <div className="px-5 pb-4 text-center">
          <p className="text-[10px] text-obsidian-muted/40 font-mono">Press <strong className="text-obsidian-muted/60">?</strong> anytime to toggle this overlay</p>
        </div>

        <div className="absolute -bottom-px left-1/2 -translate-x-1/2 w-32 h-px bg-linear-to-r from-transparent via-obsidian-cyan/30 to-transparent" />
      </div>
    </div>
  );
};
