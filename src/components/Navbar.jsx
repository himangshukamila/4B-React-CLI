import React, { useRef, useEffect } from "react";
import { Search, X, Terminal, ArrowUpRight, Menu, ExternalLink, Command, Keyboard } from "lucide-react";
import { Logo } from "./Logo";

export const Navbar = ({
  searchQuery,
  setSearchQuery,
  isSearchFocused,
  setIsSearchFocused,
  searchResults,
  scrollToElement,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  onGithubClick,
}) => {
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);

  // Focus input hotkeys (⌘K or /)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Handle click outside search results
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setIsSearchFocused]);

  return (
    <header className="fixed top-0 left-0 w-full h-16 bg-[#12131a]/85 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 z-40 max-w-[1440px] mx-auto right-0">
      <div className="flex items-center gap-6">
        <button
          onClick={() => scrollToElement("getting-started")}
          className="flex items-center gap-2.5 hover:opacity-90 cursor-pointer"
        >
          <Logo className="w-5.5 h-5.5" />
          <span className="font-heading text-lg tracking-wide text-white">Zenith CLI</span>
        </button>
        
        <span className="hidden md:inline-block font-mono text-xs text-[#b9cac6] border border-white/10 px-2 py-0.5 rounded bg-white/5">
          v1.0.0
        </span>
      </div>

      {/* Reactive Search Bar */}
      <div ref={searchContainerRef} className="relative flex-1 max-w-md mx-2 sm:mx-6 z-50">
        <div className="relative flex items-center bg-[#09090b] border border-white/10 rounded-md px-3 py-1.5 focus-within:border-[#00fee6] focus-within:shadow-[0_0_8px_rgba(0,254,230,0.2)] transition-all">
          <Search className="text-[#b9cac6] mr-2 shrink-0" size={15} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search docs (Press / or ⌘K)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsSearchFocused(true)}
            className="bg-transparent border-none text-xs sm:text-sm text-[#e2e1eb] focus:outline-none w-full placeholder-[#b9cac6]/50 font-mono"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
              }}
              className="text-[#b9cac6] hover:text-[#e2e1eb]"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Dropdown matched search results */}
        {isSearchFocused && searchResults.length > 0 && (
          <div className="absolute left-0 right-0 mt-2 bg-[#09090b] border border-white/10 rounded-lg shadow-2xl overflow-hidden max-h-80 overflow-y-auto">
            
            <div className="p-2 border-b border-white/5 bg-black/25 text-[10px] uppercase font-mono tracking-widest text-[#b9cac6]">
              Matches ({searchResults.length})
            </div>
            <ul className="divide-y divide-white/5">
              {searchResults.map((result) => (
                <li key={result.id}>
                  <button
                    onClick={() => scrollToElement(result.id)}
                    className="w-full text-left p-3 hover:bg-white/[0.03] transition-colors flex flex-col gap-1 focus:bg-white/[0.03] focus:outline-none cursor-pointer"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono text-[#d2bbff]">{result.category}</span>
                      <ArrowUpRight size={12} className="text-[#b9cac6]" />
                    </div>
                    <div className="text-sm font-semibold text-[#ffffff]">{result.title}</div>
                    <div className="text-xs text-[#b9cac6] line-clamp-1">{result.excerpt}</div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {isSearchFocused && searchQuery && searchResults.length === 0 && (
          <div className="absolute left-0 right-0 mt-2 bg-[#09090b] border border-white/10 rounded-lg p-4 text-center text-xs text-[#b9cac6]">
            No matching records found.
          </div>
        )}
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2">
        {/* Keyboard shortcut hint */}
        <button
          onClick={() => { const e = new KeyboardEvent('keydown', { key: '?', bubbles: true }); window.dispatchEvent(e); }}
          title="Keyboard shortcuts (?)"
          className="hidden md:flex items-center justify-center w-8 h-8 rounded-lg text-[#b9cac6]/50 hover:text-[#d2bbff] hover:bg-white/5 border border-transparent hover:border-white/10 transition-all cursor-pointer"
        >
          <Keyboard size={15} />
        </button>
        <button
          onClick={onGithubClick}
          className="hidden sm:flex items-center gap-1.5 text-xs text-[#b9cac6] hover:text-[#00fee6] transition-colors border border-white/10 rounded-md px-3 py-1.5 bg-white/5 cursor-pointer"
        >
          <span>GitHub</span>
          <ExternalLink size={12} />
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-[#e2e1eb] hover:text-[#00fee6]"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
};
