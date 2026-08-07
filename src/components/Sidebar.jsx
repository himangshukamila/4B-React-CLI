import React, { useState, useEffect } from "react";
import { ChevronUp, ChevronDown, ChevronRight, Download } from "lucide-react";
import { Logo } from "./Logo";
import GlareHover from "./GlareHover";
import { GetCLIModal } from "./GetCLIModal";
import { CheatsheetModal } from "./CheatsheetModal";
import { CommandBuilderModal } from "./CommandBuilderModal";

// Re-export components for backwards compatibility
export { CommandBuilderModal, CheatsheetModal };
// ─── Main Sidebar ──────────────────────────────────────────────────────────
export const Sidebar = ({
  navGroups,
  activeSection,
  highlightedElement,
  scrollToElement,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  setIs404Active,
  onNavigateToPage = () => {},
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Accordion state (Getting Started open by default)
  const [openGroups, setOpenGroups] = useState({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false
  });

  const toggleGroup = (idx) => {
    setOpenGroups((prev) => ({
      ...prev,
      [idx]: !prev[idx]
    }));
  };

  // Scroll position detector for back-to-top button
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop;
      setShowBackToTop(scrollTop > 400);

      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ── Back to Top ── */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 w-11 h-11 rounded-full bg-[#12131a] border border-white/5 flex items-center justify-center hover:shadow-[0_0_20px_rgba(0,254,230,0.15)] transition-all duration-300 cursor-pointer group hover:border-[#00fee6]/20 ${
          showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        title="Back to top"
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 36 36">
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="2"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="#00fee6"
            strokeWidth="2"
            strokeDasharray="100.5"
            strokeDashoffset={100.5 - (scrollProgress / 100) * 100.5}
            strokeLinecap="round"
            className="transition-all duration-75"
          />
        </svg>
        <ChevronUp size={16} className="text-[#b9cac6] group-hover:text-[#00fee6] transition-colors relative z-10" />
      </button>

      <aside
        className={`fixed lg:sticky top-16 left-0 h-[calc(100vh-4rem)] w-72 bg-[#0c0d12] lg:bg-[#0c0d12]/70 lg:backdrop-blur-md border-r border-white/5 pt-6 pb-4 overflow-hidden z-30 transition-transform duration-300 lg:transform-none flex flex-col shrink-0 self-start ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Nav groups */}
        <nav className="space-y-4 flex-1 overflow-y-auto px-2 custom-scrollbar mt-2">
          {navGroups.map((group, gIdx) => {
            const isOpen = openGroups[gIdx];
            return (
              <div key={gIdx} className="px-4">
                <button
                  onClick={() => toggleGroup(gIdx)}
                  className="w-full flex items-center justify-between text-xs font-semibold tracking-wider text-white/80 hover:text-white uppercase px-3 py-2 cursor-pointer transition-colors hover:bg-white/[0.02] rounded-md"
                >
                  <span>{group.title}</span>
                  {isOpen ? (
                    <ChevronDown size={14} className="text-[#00fee6]" />
                  ) : (
                    <ChevronRight size={14} className="text-white/50" />
                  )}
                </button>
                {isOpen && (
                  <ul className="mt-1 mb-2 space-y-0.5 border-l border-white/10 ml-3">
                    {group.items.map((item, iIdx) => {
                      const isSelected = activeSection === (item.pageId || item.targetId);
                      return (
                        <li key={iIdx}>
                          <button
                            onClick={() => {
                              if (item.pageId) {
                                onNavigateToPage(item.pageId);
                              } else {
                                scrollToElement(item.targetId);
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            className={`w-full text-left px-3 py-1.5 rounded-r-md text-xs font-medium transition-all flex items-center justify-between border-l -ml-px cursor-pointer ${
                              isSelected
                                ? "text-[#00fee6] bg-[#00fee6]/5 border-[#00fee6] font-semibold"
                                : "text-[#b9cac6]/80 hover:text-white hover:bg-white/[0.01] border-transparent"
                            }`}
                          >
                            <span className="truncate">{item.label}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        <div className="px-6 mt-4 pt-4 border-t border-white/5 shrink-0">
          {/* Get the CLI button */}
          <GlareHover
            width="100%"
            height="auto"
            background="#12131a"
            borderRadius="10px"
            borderColor="rgba(255, 255, 255, 0.1)"
            glareColor="#ffffff"
            glareOpacity={0.15}
            glareSize={200}
          >
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-transparent transition-all cursor-pointer"
            >
              <Download size={16} />
              <span>Get the CLI</span>
            </button>
          </GlareHover>
        </div>
      </aside>

      <GetCLIModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTrigger404={() => { setIsModalOpen(false); setIs404Active(true); }}
      />
    </>
  );
};
