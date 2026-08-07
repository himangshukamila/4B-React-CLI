import React, { useState, useEffect, useRef } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Terminal, Layers, Settings, Cpu, SquareTerminal, BookOpen, GitBranch } from "lucide-react";

// Import Components
import { InteractiveCanvas } from "./components/InteractiveCanvas";
import { Navbar } from "./components/Navbar";
import { Sidebar } from "./components/Sidebar";
import { CheatsheetModal } from "./components/CheatsheetModal";
import { CommandBuilderModal } from "./components/CommandBuilderModal";
import { TableOfContents } from "./components/TableOfContents";
import { KeyboardShortcuts } from "./components/KeyboardShortcuts";

// Import Pages
import { DocsPage } from "./pages/DocsPage";
import { ErrorPage } from "./pages/ErrorPage";
import { LoadingPage } from "./pages/LoadingPage";
import { ArchitecturePage } from "./pages/ArchitecturePage";
import { CookbookPage } from "./pages/CookbookPage";
import { BenchmarksPage } from "./pages/BenchmarksPage";
import { GitGuidePage } from "./pages/GitGuidePage";

export const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState("docs");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [activeSection, setActiveSection] = useState("getting-started");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [highlightedElement, setHighlightedElement] = useState("");
  const [is404Active, setIs404Active] = useState(false);
  const [cheatsheetOpen, setCheatsheetOpen] = useState(false);
  const [isBuilderOpen, setIsBuilderOpen] = useState(false);

  const isManualScroll = useRef(false);
  const manualScrollTimeout = useRef(null);

  // Search Database Reference
  const searchDatabase = [
    { id: "installation", category: "Getting Started", title: "Installation", excerpt: "chmod +x bin/index.js bin/get.js, npm install, npm link, zenith binary" },
    { id: "zenith-agent", category: "Getting Started", title: "Zenith Interactive Agent Hub", excerpt: "zenith agent prompt loop, /help, /doctor, /set loader, /set printer, /set form, /push, /exit" },
    { id: "setup-command", category: "Getting Started", title: "Setup Command", excerpt: "react my-app, zenith my-app, anshh my-app, interactive terminal setup loop" },
    { id: "ui-launch", category: "Web UI Configurator", title: "Launch UI Wizard", excerpt: "react my-app --ui spins up local browser wizard on port 3002" },
    { id: "ui-packages", category: "Web UI Configurator", title: "Visual Configuration Options", excerpt: "Tailwind CSS, Axios, Router, Toastify, WebSocket, 3D parallax structure cards, path badges, batch package installs, bun/pnpm/yarn auto-detection" },
    { id: "ui-security", category: "Web UI Configurator", title: "Security & Safety Constraints", excerpt: "Binds to 127.0.0.1 with temporary single-use token, 3s heartbeat ping, session timeout blur overlay, automatic .env gitignore protection" },
    { id: "command-run", category: "Command Suite", title: "react run (Dev Server & Firefox)", excerpt: "Runs npm run dev -- --host 0.0.0.0, optional --port flag, Firefox Dev Edition (-f flag), streaming output" },
    { id: "command-audit", category: "Command Suite", title: "react audit (Security Vulnerability Audit)", excerpt: "Interactive dependency vulnerability audit with character typing, direct/transitive badges, semver safety guidance & npm audit fix" },
    { id: "command-set-button", category: "Command Suite", title: "react set button / make button (Button Generator)", excerpt: "Generates customizable Button.jsx with variant, size, dimension unit parsers (vw, vh, rem), inline spinner, hover effects & icons" },
    { id: "command-set-api", category: "Command Suite", title: "react set api (Enterprise API Client Generator)", excerpt: "Generates Axios api.js client with method flags (-get, -post, -put, -delete, -patch, -auth), 15+ error status translations, fieldErrors, and silent opt-out" },
    { id: "command-set-generators", category: "Command Suite", title: "react set [loader/printer/form/button/api] (Component Generators)", excerpt: "Scaffolds src/components/Loader.jsx, Printer.jsx, Button.jsx, styled React Form with input sanitization, or Enterprise API client" },
    { id: "command-set", category: "Command Suite", title: "react set [--font / --image] (Asset Configurator)", excerpt: "Scans local directories to generate @font-face registrations or export src/utils/images.js constants map" },
    { id: "command-env", category: "Command Suite", title: "react env [list/add/remove]", excerpt: "Rotates and views environment variables in local .env with automatic .gitignore security enforcement" },
    { id: "command-make", category: "Command Suite", title: "react make [f/dir/file]", excerpt: "Scaffolds folders and template files under src/ directory" },
    { id: "command-asset", category: "Command Suite", title: "react asset (Images & Fonts)", excerpt: "Scaffolds public/images/ and public/fonts/ structures" },
    { id: "command-doctor", category: "Command Suite", title: "react doctor / /doctor (Project Diagnostics)", excerpt: "Audits Node version, package manager, react dependencies, and .env security setup" },
    { id: "command-update", category: "Command Suite", title: "react update (Dependencies Audit)", excerpt: "Checks npm registry for outdated dependencies in package.json" },
    { id: "command-list", category: "Command Suite", title: "react list -c (Help Menu)", excerpt: "Lists all CLI commands available globally" },
    { id: "command-watch", category: "Modules", title: "react watch (Logs Interceptor)", excerpt: "Intercepts browser fetch and Axios XHR request responses via anshh-watch/ directory client" },
    { id: "socket-diagnostics", category: "Modules", title: "Client WebSocket Diagnostics", excerpt: "WebSocket server client boilerplate helper setup service socket.js" },
    { id: "favicon-title", category: "Getting Started", title: "Brand Scaffolding & Favicons", excerpt: "dynamic title modification, capitalized project folder name, favicon.svg vector icon replacement" },
    { id: "quick-file-creator", category: "Web UI Configurator", title: "Quick File Creator panel", excerpt: "pre-scaffold components pages hooks, Enter key bind checklist, folder target filtering, live memory tree sync, Loader.jsx, Printer.jsx templates" },
    { id: "holographic-welcome", category: "Modules & Diagnostics", title: "Holographic Welcome Dashboard", excerpt: "App.jsx welcome screen template, animated grid backdrops, glassmorphism telemetry stats cards, glowing interactive indicators" },
    { id: "git-initial-push", category: "Easy Git", title: "Git Push Wrapper & Security", excerpt: "react push --git configures, stages, commits, adds remote origin with URL sanitization and .env gitignore protection" },
    { id: "git-subsequent-push", category: "Easy Git", title: "Git Custom Push Updates", excerpt: "react push --github / react push -m <msg> staging, committing with smart diff summary, and pushing update modifications" }
  ];

  // Search filter effect
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const query = searchQuery.toLowerCase();
    const matches = searchDatabase.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.excerpt.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
    );
    setSearchResults(matches);
  }, [searchQuery]);

  // Scrollspy effect using IntersectionObserver
  useEffect(() => {
    if (currentPage !== "docs") return;
    const sectionIds = ["getting-started", "browser-wizard", "command-suite", "modules", "easy-git"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -65% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      if (isManualScroll.current) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, [currentPage]);

  // Scrollspy for individual nav items — keeps active state persistent
  useEffect(() => {
    if (currentPage !== "docs") return;
    const allIds = [
      "installation", "zenith-agent", "setup-command", "favicon-title",
      "ui-launch", "ui-packages", "ui-security", "quick-file-creator",
      "command-run", "command-audit", "command-set-button", "command-set-api", "command-set-generators", "command-set", "command-env", "command-make",
      "command-asset", "command-doctor", "command-update", "command-list",
      "command-watch", "socket-diagnostics", "holographic-welcome",
      "git-initial-push", "git-subsequent-push"
    ];
    const elements = allIds.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScroll.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => elements.forEach((el) => observer.unobserve(el));
  }, [currentPage]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const scrollToElement = (id) => {
    isManualScroll.current = true;
    if (manualScrollTimeout.current) clearTimeout(manualScrollTimeout.current);

    setActiveSection(id);
    setHighlightedElement(id);
    setTimeout(() => setHighlightedElement(""), 2000);

    const performScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      manualScrollTimeout.current = setTimeout(() => {
        isManualScroll.current = false;
      }, 1000);
    };

    if (currentPage !== "docs") {
      setCurrentPage("docs");
      setTimeout(performScroll, 150);
    } else {
      performScroll();
    }
    setIsSearchFocused(false);
    setSearchQuery("");
  };

  const navGroups = [
    {
      title: "Getting Started",
      icon: <SquareTerminal size={14} className="text-[#00fee6]" />,
      items: [
        { label: "Installation", targetId: "installation" },
        { label: "Zenith Agent Hub", targetId: "zenith-agent" },
        { label: "Setup Command", targetId: "setup-command" },
        { label: "Favicon & Title", targetId: "favicon-title" },
      ],
    },
    {
      title: "Web UI Configurator",
      icon: <Layers size={14} className="text-[#00fee6]" />,
      items: [
        { label: "Launch UI Wizard", targetId: "ui-launch" },
        { label: "Visual Configurations", targetId: "ui-packages" },
        { label: "Security Constraints", targetId: "ui-security" },
        { label: "Quick File Creator", targetId: "quick-file-creator" },
      ],
    },
    {
      title: "Command Reference",
      icon: <Settings size={14} className="text-[#00fee6]" />,
      items: [
        { label: "react run", targetId: "command-run" },
        { label: "react audit", targetId: "command-audit" },
        { label: "react set button", targetId: "command-set-button" },
        { label: "react set api", targetId: "command-set-api" },
        { label: "react set component", targetId: "command-set-generators" },
        { label: "react set config", targetId: "command-set" },
        { label: "react env manager", targetId: "command-env" },
        { label: "react make files", targetId: "command-make" },
        { label: "react asset folders", targetId: "command-asset" },
        { label: "react doctor check", targetId: "command-doctor" },
        { label: "react update check", targetId: "command-update" },
        { label: "react list commands", targetId: "command-list" },
      ],
    },
    {
      title: "Modules & APIs",
      icon: <Cpu size={14} className="text-[#00fee6]" />,
      items: [
        { label: "react watch logs", targetId: "command-watch" },
        { label: "WebSocket diagnostics", targetId: "socket-diagnostics" },
        { label: "Holographic Welcome", targetId: "holographic-welcome" },
      ],
    },
    {
      title: "Easy Git",
      icon: <GitBranch size={14} className="text-[#00fee6]" />,
      items: [
        { label: "Git Push Wrapper", targetId: "git-initial-push" },
        { label: "Push Updates", targetId: "git-subsequent-push" },
      ],
    },
    {
      title: "Guides & Resources",
      icon: <BookOpen size={14} className="text-[#00fee6]" />,
      items: [
        { label: "Architecture Flow", pageId: "architecture" },
        { label: "Developer Cookbook", pageId: "cookbook" },
        { label: "Performance Benchmarks", pageId: "benchmarks" },
        { label: "Git Integration Flow", pageId: "git-guide" },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#12131a] text-[#e2e1eb] font-sans selection:bg-[#00fee6] selection:text-black overflow-x-hidden w-full max-w-full">
      {isLoading && <LoadingPage onComplete={() => setIsLoading(false)} />}
      
      {/* Visual Canvas Backdrop */}
      <InteractiveCanvas />
      
      <div className="absolute inset-0 grid-pattern pointer-events-none z-0 opacity-40" />

      {/* Top Header */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isSearchFocused={isSearchFocused}
        setIsSearchFocused={setIsSearchFocused}
        searchResults={searchResults}
        scrollToElement={(id) => {
          setIs404Active(false);
          setTimeout(() => scrollToElement(id), 50);
        }}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        onGithubClick={() => setIs404Active(true)}
      />

      {is404Active ? (
        <div className="max-w-[1440px] mx-auto pt-16 flex relative z-20 justify-center items-center w-full min-h-[80vh]">
          <ErrorPage onBack={() => setIs404Active(false)} />
        </div>
      ) : (
        /* Main Layout Grid */
        <div className="max-w-[1440px] mx-auto pt-16 flex relative z-20">
          
          {/* Left Navigation Sidebar */}
          <Sidebar
            navGroups={navGroups}
            activeSection={activeSection}
            highlightedElement={highlightedElement}
            scrollToElement={scrollToElement}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            setIs404Active={setIs404Active}
            onNavigateToPage={(pageId) => {
              setCurrentPage(pageId);
              setActiveSection(pageId);
            }}
          />

          {/* Central Content Column */}
          <main className={`flex-1 min-w-0 px-4 md:px-8 py-8 transition-all duration-300 ${currentPage === "docs" ? "xl:mr-64" : ""}`}>
            {currentPage === "docs" && <DocsPage highlightedElement={highlightedElement} />}
            {currentPage === "architecture" && <ArchitecturePage />}
            {currentPage === "cookbook" && <CookbookPage />}
            {currentPage === "benchmarks" && <BenchmarksPage />}
            {currentPage === "git-guide" && <GitGuidePage />}
          </main>

          {/* Right Table of Contents (ToC) Sidebar */}
          {currentPage === "docs" && (
            <TableOfContents
              setCheatsheetOpen={setCheatsheetOpen}
              setBuilderOpen={setIsBuilderOpen}
            />
          )}

        </div>
      )}
      
      <ToastContainer />
      <KeyboardShortcuts onOpenCheatsheet={() => setCheatsheetOpen(true)} />
      
      <CheatsheetModal
        isOpen={cheatsheetOpen}
        onClose={() => setCheatsheetOpen(false)}
      />
      <CommandBuilderModal
        isOpen={isBuilderOpen}
        onClose={() => setIsBuilderOpen(false)}
      />
    </div>
  );
};

export default App;
