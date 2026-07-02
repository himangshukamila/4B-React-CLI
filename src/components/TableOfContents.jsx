import React from "react";
import { Terminal, Sliders } from "lucide-react";
import { GlareHover } from "./GlareHover";

export const TableOfContents = ({
  setCheatsheetOpen = () => {},
  setBuilderOpen = () => {},
}) => {
  return (
    <aside className="hidden xl:block fixed right-0 top-16 w-64 py-8 px-4 overflow-y-auto z-10 bg-[#0c0d12]/70 backdrop-blur-md h-[calc(100vh-4rem)] border-l border-white/5 custom-scrollbar">
      <div className="space-y-3 px-2">
        <h5 className="font-mono text-[9px] font-semibold text-[#b9cac6]/40 tracking-wider uppercase mb-3">
          Interactive Tools
        </h5>
        
        {/* Cheatsheet Button */}
        <GlareHover
          width="100%"
          height="auto"
          background="rgba(255, 255, 255, 0.03)"
          borderRadius="8px"
          borderColor="rgba(255, 255, 255, 0.08)"
          glareColor="#ffffff"
          glareOpacity={0.15}
          glareSize={200}
        >
          <button
            onClick={() => setCheatsheetOpen(true)}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#b9cac6] hover:text-[#d2bbff] transition-all cursor-pointer bg-transparent"
          >
            <Terminal size={13} />
            <span>Command Cheatsheet</span>
          </button>
        </GlareHover>

        {/* Command Builder Button */}
        <GlareHover
          width="100%"
          height="auto"
          background="rgba(255, 255, 255, 0.03)"
          borderRadius="8px"
          borderColor="rgba(255, 255, 255, 0.08)"
          glareColor="#ffffff"
          glareOpacity={0.15}
          glareSize={200}
        >
          <button
            onClick={() => setBuilderOpen(true)}
            className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-semibold text-[#b9cac6] hover:text-[#00fee6] transition-all cursor-pointer bg-transparent"
          >
            <Sliders size={13} />
            <span>Command Builder</span>
          </button>
        </GlareHover>
      </div>
    </aside>
  );
};

