import React from "react";
import { X, Download, Send, ArrowRight } from "lucide-react";

export const GetCLIModal = ({ isOpen, onClose, onTrigger404 }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]" />
      <div
        className="relative w-full max-w-md bg-obsidian-bg border border-white/10 rounded-2xl shadow-[0_0_60px_rgba(0,254,230,0.08)] animate-[scaleIn_0.25s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-px left-1/2 -translate-x-1/2 w-40 h-px bg-linear-to-r from-transparent via-obsidian-cyan/50 to-transparent" />
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg text-obsidian-muted/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer">
          <X size={16} />
        </button>
        <div className="p-8 text-center">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-linear-to-br from-obsidian-cyan/15 to-obsidian-purple/10 border border-obsidian-cyan/25 flex items-center justify-center mb-5">
            <Download size={28} className="text-obsidian-cyan" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2 font-grotesk">Get the CLI</h3>
          <p className="text-sm text-obsidian-muted leading-relaxed mb-6">
            The <strong className="text-white">Zenith CLI</strong> is currently in private access. Connect with the development team to request installation access and receive your setup credentials.
          </p>
          <div className="space-y-3 mb-6">
            <button
              onClick={() => { onClose(); onTrigger404(); }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-white/5 bg-obsidian-bg hover:bg-obsidian-cyan/5 hover:border-obsidian-cyan/20 transition-all group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-obsidian-cyan/10 flex items-center justify-center shrink-0">
                <Send size={16} className="text-obsidian-cyan" />
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-semibold text-white">Email the Team</p>
                <p className="text-xs text-obsidian-muted">dev@anshh.com</p>
              </div>
              <ArrowRight size={14} className="text-obsidian-muted/30 group-hover:text-obsidian-cyan transition-colors" />
            </button>
            <button
              onClick={() => { onClose(); onTrigger404(); }}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl border border-white/5 bg-obsidian-bg hover:bg-obsidian-purple/5 hover:border-obsidian-purple/20 transition-all group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-obsidian-purple/10 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-obsidian-purple">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z" />
                </svg>
              </div>
              <div className="text-left flex-1">
                <p className="text-sm font-semibold text-white">Join Discord</p>
                <p className="text-xs text-obsidian-muted">Community & support</p>
              </div>
              <ArrowRight size={14} className="text-obsidian-muted/30 group-hover:text-obsidian-cyan transition-colors" />
            </button>
          </div>
          <div className="px-4 py-3 rounded-lg bg-obsidian-cyan/5 border border-obsidian-cyan/10">
            <p className="text-xs text-obsidian-cyan/80 leading-relaxed">
              <strong className="text-white">Quick Install:</strong> Once approved, run <code className="px-1.5 py-0.5 rounded bg-obsidian-cyan/10 text-obsidian-cyan font-mono text-[10px]">npm install -g anshh</code> to install globally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GetCLIModal;
