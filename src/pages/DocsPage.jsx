import React, { useState } from "react";
import { Sliders, Terminal, FolderPlus, Settings, Code, Activity, Search, Cpu, Sparkles, HelpCircle, Link, ChevronDown, AlertCircle } from "lucide-react";
import { CodeBlock } from "../components/CodeBlock";
import { toast } from "react-toastify";
import { QuickFileCreatorDemo } from "../components/QuickFileCreatorDemo";
import { HolographicDashboardDemo } from "../components/HolographicDashboardDemo";

// Helper: Custom styled anchor link heading for H2
const SectionHeading = ({ children, id, num }) => {
  const [copied, setCopied] = useState(false);
  const share = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Section link copied!", { position: "bottom-right", autoClose: 1000, hideProgressBar: true, theme: "dark" });
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <h2
      id={id}
      className="text-2xl font-bold text-white mb-6 mt-12 scroll-mt-24 flex items-center gap-2 group border-b border-white/5 pb-2 font-grotesk"
    >
      <span className="text-[#00fee6] font-mono font-medium">{num}.</span>
      {children}
      <button
        onClick={share}
        title="Copy anchor link"
        className="opacity-0 group-hover:opacity-100 transition-opacity text-[#00fee6] cursor-pointer text-base font-normal pl-1"
      >
        #
      </button>
    </h2>
  );
};

// Helper: Custom styled anchor link heading for H3 with active highlight state
const SubSectionHeading = ({ children, id, isHighlighted }) => {
  const [copied, setCopied] = useState(false);
  const share = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Anchor link copied!", { position: "bottom-right", autoClose: 1000, hideProgressBar: true, theme: "dark" });
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <h3
      id={id}
      className={`text-lg font-bold transition-all duration-300 mb-3 mt-8 scroll-mt-24 flex items-center gap-2 group font-mono ${
        isHighlighted
          ? "text-[#00fee6] translate-x-1 text-glow-cyan"
          : "text-white"
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#00fee6] opacity-70" />
      {children}
      <button
        onClick={share}
        title="Copy anchor link"
        className="opacity-0 group-hover:opacity-100 transition-opacity text-[#00fee6] cursor-pointer text-sm font-normal"
      >
        #
      </button>
    </h3>
  );
};

// Helper: Callout box (tip/note)
const Callout = ({ type = "note", children }) => {
  const isTip = type === "tip";
  return (
    <div
      className={`p-4 rounded-lg my-4 flex gap-3 items-start border-l-2 ${
        isTip
          ? "bg-[#d2bbff]/5 border-[#d2bbff]"
          : "bg-[#00fee6]/5 border-[#00fee6]"
      }`}
    >
      <AlertCircle className={`mt-0.5 shrink-0 ${isTip ? "text-[#d2bbff]" : "text-[#00fee6]"}`} size={16} />
      <div className="text-xs text-[#b9cac6] leading-relaxed">
        {children}
      </div>
    </div>
  );
};

// Helper: Related commands badge row
const RelatedCommands = ({ items }) => (
  <div className="mt-4 pt-3 border-t border-white/[0.04] flex items-center gap-2 flex-wrap">
    <span className="text-[10px] font-mono text-[#b9cac6]/40 uppercase tracking-wider">See also:</span>
    {items.map(({ label, id }) => (
      <button
        key={id}
        onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
        className="text-[10px] font-mono text-[#d2bbff]/60 hover:text-[#d2bbff] border border-[#d2bbff]/10 hover:border-[#d2bbff]/30 px-2.5 py-0.5 rounded transition-all cursor-pointer hover:bg-[#d2bbff]/5"
      >
        {label}
      </button>
    ))}
  </div>
);

// Helper: Accordion FAQ item
const FAQItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border-b border-white/5 overflow-hidden transition-all duration-300`}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-4 text-left cursor-pointer group"
      >
        <span className={`text-sm font-medium transition-colors ${open ? "text-white" : "text-[#b9cac6] group-hover:text-white"}`}>
          {question}
        </span>
        <span className={`shrink-0 ml-3 transition-transform duration-300 ${open ? "rotate-180 text-[#00fee6]" : "text-[#b9cac6]/40"}`}>
          <ChevronDown size={16} />
        </span>
      </button>
      {open && (
        <div className="pb-5 text-sm text-[#b9cac6] leading-relaxed pt-1 pr-4">
          {answer}
        </div>
      )}
    </div>
  );
};

export const DocsPage = ({ highlightedElement }) => {
  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Page Title Header */}
      <div className="mb-10">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-3 font-grotesk text-white">
          Intro
        </h1>
        <p className="text-base text-[#b9cac6] leading-relaxed">
          The <strong>Zenith CLI</strong> is an open source command-line interface helper built to coordinate Vite + React project structures, configurations, and packages.
        </p>

        {/* Small version tag row */}
        <div className="flex items-center gap-2 mt-4">
          <span className="text-[10px] font-mono text-[#7ee787] bg-[#7ee787]/10 border border-[#7ee787]/20 px-2 py-0.5 rounded-full font-semibold">
            v1.0.0 Stable
          </span>
          <span className="text-[10px] font-mono text-[#d2bbff] bg-[#d2bbff]/10 border border-[#d2bbff]/20 px-2 py-0.5 rounded-full font-semibold">
            ESM Module
          </span>
        </div>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Section 1: Getting Started */}
      <section id="getting-started" className="scroll-mt-24 mb-12">
        <SectionHeading num="1" id="getting-started">Getting Started</SectionHeading>

        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          This documentation is a comprehensive reference guide to installing, configuring, and working with the Zenith scaffolder CLI engine.
        </p>

        {/* List structure */}
        <p className="text-sm font-semibold text-white mb-2">Here is a quick look at what's covered:</p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed mb-6">
          <li><strong>Installation & Setup</strong> — Link bin targets globally to access anshh command configurations.</li>
          <li><strong>Web UI Configurator</strong> — A session-token authenticated local UI configuration console.</li>
          <li><strong>Command Reference</strong> — Inspect commands to spin dev servers, generate templates, and monitor environment keys.</li>
          <li><strong>WebSocket Diagnostics</strong> — Set up prewired connect/disconnect logging helpers.</li>
        </ul>

        {/* Sub-item: Installation */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="installation" isHighlighted={highlightedElement === "installation"}>
            Global Installation
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            Before bootstrapping, grant permissions, install dependencies, and register the package globally. Inside the root directory run:
          </p>
          <CodeBlock
            code={`# Provide execution permissions to bin scripts\nchmod +x bin/index.js bin/get.js\n\n# Install local dependencies\nnpm install\n\n# Link packages globally\nnpm link`}
          />
          <Callout type="note">
            The <code className="text-[#00fee6] font-mono">npm link</code> command binds the package globally on your system, registering the binary commands (<code className="text-white font-mono">zenith</code>, <code className="text-white font-mono">react</code>, <code className="text-white font-mono">anshh</code>, and <code className="text-white font-mono">pkg</code>) directly to your PATH.
          </Callout>
        </div>

        {/* Sub-item: Zenith Interactive Agent Hub */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="zenith-agent" isHighlighted={highlightedElement === "zenith-agent"}>
            Zenith Interactive Agent Welcome Hub
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            Invoking <code className="font-mono text-white">zenith</code> (or running <code className="font-mono text-white">react</code> / <code className="font-mono text-white">anshh</code> without arguments) launches the <strong>Zenith Interactive Agent Welcome Hub</strong>. It displays an aligned electric cyan banner and opens a persistent terminal prompt loop (<code className="font-mono text-[#00fee6]">zenith agent ❯</code>) for continuous multi-command workflows.
          </p>
          
          <CodeBlock code={`# Launch Zenith Interactive Agent Hub\nzenith`} />

          <div className="mt-4 p-4 rounded-xl border border-white/5 bg-black/30">
            <h4 className="text-xs font-mono font-bold text-[#00fee6] mb-3 uppercase tracking-wider">
              Supported Agent Commands &amp; Actions:
            </h4>
            <div className="space-y-2.5 text-xs text-[#b9cac6] leading-relaxed">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-white font-bold min-w-[140px]">&lt;project-name&gt;</code>
                <span>Triggers the interactive project creation wizard to scaffold a fresh Vite + React app.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#00fee6] font-bold min-w-[140px]">/help</code>
                <span>Prints the complete CLI command reference table directly inside the agent shell.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#d2bbff] font-bold min-w-[140px]">/doctor</code>
                <span>Audits Node/npm compatibility, dependencies, package manager, and <code className="font-mono text-white">.env</code> setup.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#7ee787] font-bold min-w-[140px]">/set loader</code>
                <span>Scaffolds <code className="font-mono text-white">src/components/Loader.jsx</code> with a backdrop-blur spinner overlay.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#7ee787] font-bold min-w-[140px]">/set printer</code>
                <span>Scaffolds <code className="font-mono text-white">src/pages/Printer.jsx</code> with socket image print queueing &amp; <code className="font-mono text-white">react-to-print</code>.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#7ee787] font-bold min-w-[140px]">/set form</code>
                <span>Scaffolds <code className="font-mono text-white">src/components/Form.jsx</code> with Lucide icons, state &amp; Toast notifications.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 pb-2 border-b border-white/5">
                <code className="font-mono text-[#00fee6] font-bold min-w-[140px]">/push</code>
                <span>Stages, commits, and pushes workspace updates to remote Git repository with URL safety sanitization.</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <code className="font-mono text-rose-400 font-bold min-w-[140px]">/exit</code>
                <span>Cleanly terminates the interactive Zenith agent loop.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-item: Setup Command */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="setup-command" isHighlighted={highlightedElement === "setup-command"}>
            Scaffolding a Project
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            Create a fresh project workspace. Passing no flags launches the terminal-interactive prompts. You can also specify folder locations or pass packages as flags to skip prompt screens entirely.
          </p>
          <CodeBlock code={`# Launch terminal-interactive setup prompts\nreact my-react-app\n\n# Create a project in the current directory\nreact .\n\n# Scaffolding using flags (non-interactive mode)\nreact my-react-app --tailwind --axios --router --env`} />
          <p className="text-xs text-[#b9cac6]/50 mt-3 font-mono leading-relaxed">
            * Note: <code className="text-[#d2bbff] font-mono">zenith</code> and <code className="text-[#d2bbff] font-mono">anshh</code> are mapped as global command aliases, offering identical prompt and setup behaviors.
          </p>
        </div>

        {/* Sub-item: Favicon & Title Scaffolding */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="favicon-title" isHighlighted={highlightedElement === "favicon-title"}>
            Favicon & Title Scaffolding
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            The CLI automatically scrubs Vite's default templates, replacing them with a custom brand SVG logo asset at <code className="text-white">public/favicon.svg</code> and <code className="text-white">public/vite.svg</code>. It then executes a regular expression transform on your root <code className="text-white">index.html</code> file:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed mb-4">
            <li><strong>Icon link href update:</strong> Binds the icon shortcut directly to the brand vector file.</li>
            <li><strong>Capitalized Title Scaffolding:</strong> Evaluates your workspace folder name and sets a formatted title string inside the HTML document.</li>
          </ul>
          <CodeBlock
            language="html"
            code={`<!-- index.html Scaffolded Output -->\n<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>My Scaffolded Project</title>\n  </head>\n  <body>\n    <div id="root"></div>\n    <script type="module" src="/src/main.jsx"></script>\n  </body>\n</html>`}
          />
        </div>
      </section>

      <hr className="border-white/5 my-10" />

      {/* Section 2: Web UI Configurator */}
      <section id="browser-wizard" className="scroll-mt-24 mb-12">
        <SectionHeading num="2" id="browser-wizard">Web UI Configurator &amp; Performance</SectionHeading>
        <p className="text-sm text-[#b9cac6] mb-6 leading-relaxed">
          Instead of responding to terminal prompts, you can configure your new project using a rich, browser-based visual dashboard powered by single-command batch installation engines.
        </p>

        {/* Launch Configurator */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="ui-launch" isHighlighted={highlightedElement === "ui-launch"}>
            Launching the UI Wizard
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            Appending the <code className="text-[#00fee6] font-mono">--ui</code> flag to your setup command spins up a temporary web configuration dashboard:
          </p>
          <CodeBlock code={`react my-react-app --ui`} />
          <p className="text-sm text-[#b9cac6] mt-4 leading-relaxed">
            Under the hood, this starts a local HTTP listener on port <code className="text-[#00fee6] font-mono">3002</code> and prints a URL with a secure session token. Open this URL in your browser to proceed with the configuration.
          </p>
        </div>

        {/* Package Choices */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="ui-packages" isHighlighted={highlightedElement === "ui-packages"}>
            Visual Configurations &amp; Batch Speed Engine
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-3 leading-relaxed">
            The visual wizard allows you to check flags to customize your codebase directly:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed">
            <li><strong>Common Packages:</strong> Tailwind CSS, Axios, Socket.IO Client, Toastify, React Router, QR Code, Webcam, Print Helper, Icons, and Lucide.</li>
            <li><strong>Single-Command Batch Installs:</strong> Replaced sequential per-package installs with a single optimized batch execution call, drastically reducing total setup duration from ~60s down to <strong>2–4 seconds</strong>.</li>
            <li><strong>Fast Package Manager Auto-Detection:</strong> Automatically detects and uses the fastest installed package manager on your system with priority: <code className="font-mono text-[#00fee6]">bun</code> → <code className="font-mono text-[#00fee6]">pnpm</code> → <code className="font-mono text-[#00fee6]">yarn</code> → <code className="font-mono text-[#00fee6]">npm</code>.</li>
            <li><strong>Interactive 3D Parallax Cards:</strong> The <strong>Project Structure</strong> options are rendered as vertical rectangular modules equipped with mouse-tracking 3D tilt effects, each displaying a precise mono badge showing target paths.</li>
          </ul>
        </div>

        {/* Security & Access */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="ui-security" isHighlighted={highlightedElement === "ui-security"}>
            Security &amp; Safety Constraints
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-3 leading-relaxed">
            The setup wizard and CLI engine incorporate security mechanisms to protect project secrets and network access:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed">
            <li><strong>Automated .env Gitignore Protection:</strong> Automatically verifies and updates <code className="font-mono text-white">.gitignore</code> on every project creation or environment update to ensure <code className="font-mono text-[#00fee6]">.env</code>, <code className="font-mono text-[#00fee6]">.env.local</code>, and credentials are <strong>never committed or leaked to Git remotes</strong>.</li>
            <li><strong>Localhost Binding:</strong> The wizard server binds strictly to the local loopback interface <code className="font-mono text-white">127.0.0.1</code>.</li>
            <li><strong>Single-use Token:</strong> Access is restricted using a secure session token printed directly to your console.</li>
            <li><strong>Heartbeat Ping &amp; Lost Connection Protection:</strong> Client pings the CLI server every 3 seconds. If lost or timed out, a full-screen blur overlay renders <strong className="text-rose-400">"Session Expired"</strong> or <strong className="text-rose-400">"Connection Lost"</strong> to prevent invalid states.</li>
          </ul>
        </div>

        {/* Sub-item: Quick File Creator Panel */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="quick-file-creator" isHighlighted={highlightedElement === "quick-file-creator"}>
            Quick File Creator
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            Within the Launch panel of the Setup Wizard, developers can pre-scaffold custom components, hooks, pages, or utility files directly before generating the project.
          </p>
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-white/5 bg-black/20">
              <h4 className="text-xs font-mono font-bold text-[#00fee6] mb-2">Dynamic dropdown filter:</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed">
                The destination dropdown filters options in real-time, showing only target directories selected during the Project Structure phase.
              </p>
            </div>
            
            <div className="p-4 rounded-xl border border-white/5 bg-black/20">
              <h4 className="text-xs font-mono font-bold text-[#d2bbff] mb-2">Live memory map syncing:</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed">
                Files are instantly injected into the visual setup preview. Parents auto-expand on file creation, and collapse/expand events persist cleanly.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-white/5 bg-black/20">
              <h4 className="text-xs font-mono font-bold text-[#7ee787] mb-2">Enter key submission bind:</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed">
                Pressing <kbd className="bg-white/10 px-1 py-0.5 rounded text-[10px] font-mono border border-white/15">Enter</kbd> within the filename input box instantly registers the file in the workspace checklist without requiring a manual mouse click.
              </p>
            </div>
          </div>

          {/* Interactive Quick File Creator Demo */}
          <div className="mt-6">
            <QuickFileCreatorDemo />
          </div>
        </div>
      </section>

      <hr className="border-white/5 my-10" />

      {/* Section 3: Command Reference Suite */}
      <section id="command-suite" className="scroll-mt-24 mb-12">
        <SectionHeading num="3" id="command-suite">Command Reference Suite</SectionHeading>
        <p className="text-sm text-[#b9cac6] mb-6 leading-relaxed">
          The CLI provides a suite of commands to develop, audit, and scaffold your React projects.
        </p>

        {/* Run */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-run" isHighlighted={highlightedElement === "command-run"}>
            react run / zenith run (Vite Dev Server &amp; Firefox Dev Edition)
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Launches the Vite development server globally utilizing the <code className="font-mono text-white">--host 0.0.0.0</code> configuration flag with streaming character startup animation (<code className="font-mono text-[#00fee6]">typeText</code>). Restores native process execution (<code className="font-mono text-white">stdio: 'inherit'</code>) to preserve Vite's interactive keyboard shortcuts (<code className="font-mono text-white">h + enter</code>) and clickable terminal URLs:
          </p>
          <CodeBlock code={`# Launches dev server globally on default port 5173\nreact run\n\n# Launches dev server directly inside Firefox Developer Edition\nreact run -f\n\n# Overrides default and binds server to port 3000\nreact run --port 3000`} />
          
          <div className="mt-3 p-3 rounded-lg bg-black/30 border border-white/5 text-xs text-[#b9cac6] leading-relaxed">
            <strong>Firefox Developer Edition Integration:</strong> Passing the <code className="font-mono text-[#00fee6]">-f</code> flag automatically detects and launches Firefox Developer Edition (<code className="font-mono text-white">firefox-developer-edition</code> / <code className="font-mono text-white">Firefox Developer Edition.app</code>) pointed directly at your active dev server address.
          </div>
          <RelatedCommands items={[{ label: "react watch", id: "command-watch" }, { label: "react env", id: "command-env" }, { label: "react list -c", id: "command-list" }]} />
        </div>

        {/* Security Vulnerability Audit */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-audit" isHighlighted={highlightedElement === "command-audit"}>
            react audit / zenith audit (Security Vulnerability Audit)
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Performs an interactive security vulnerability analysis of your project's dependency graph powered by <code className="font-mono text-white">npm audit</code> with animated character output streaming:
          </p>

          <div className="space-y-4 mb-4">
            <div className="p-4 rounded-xl border border-white/5 bg-black/30 space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#fb923c]">Core Audit Capabilities:</h4>
              <ul className="list-disc pl-5 space-y-2 text-xs text-[#b9cac6] leading-relaxed">
                <li><strong>Categorized Severity Badges:</strong> Groups detected security issues into <code className="text-rose-400 font-mono">critical</code>, <code className="text-orange-400 font-mono">high</code>, <code className="text-yellow-400 font-mono">moderate</code>, <code className="text-blue-400 font-mono">low</code>, and <code className="text-slate-400 font-mono">info</code> badges.</li>
                <li><strong>Dependency Classification:</strong> Explicitly classifies vulnerabilities as <code className="text-white font-mono">direct dependency</code> vs <code className="text-white/70 font-mono">transitive dependency</code>.</li>
                <li><strong>Fix Guidance &amp; Semver Tags:</strong> Indicates whether resolution requires a <code className="text-[#7ee787] font-mono">semver compatible</code> update or a <code className="text-amber-400 font-mono">major breaking update</code>.</li>
                <li><strong>Interactive Auto-Fix:</strong> Prompts <code className="text-[#00fee6] font-mono">"Would you like to run audit fix?"</code>. If confirmed, executes <code className="text-white font-mono">npm audit fix</code>, re-audits the workspace, and prints a final breakdown of <strong>Resolved</strong> vs <strong>Remaining Issues</strong>.</li>
              </ul>
            </div>
          </div>
          <CodeBlock code={`# Run security vulnerability audit\nreact audit\n# or inside zenith prompt loop\n/audit`} />
          <RelatedCommands items={[{ label: "react doctor", id: "command-doctor" }, { label: "react update", id: "command-update" }]} />
        </div>

        {/* Button Generator */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-set-button" isHighlighted={highlightedElement === "command-set-button"}>
            react set button / make button (Reusable Button Generator)
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Generates a production-ready, highly customizable <code className="font-mono text-white">src/components/Button.jsx</code> component pre-configured with Tailwind styling, dynamic unit parsing, and state handlers:
          </p>

          <div className="p-4 rounded-xl border border-white/5 bg-black/30 space-y-3 mb-4">
            <h4 className="text-xs font-mono font-bold text-[#7ee787]">Supported Props &amp; Unit Parsers:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#b9cac6]">
              <div>
                <span className="font-mono text-white font-semibold">variant:</span> <code className="text-[#00fee6]">primary | secondary | outline | ghost | danger</code>
              </div>
              <div>
                <span className="font-mono text-white font-semibold">size:</span> <code className="text-[#00fee6]">sm | md | lg</code>
              </div>
              <div>
                <span className="font-mono text-white font-semibold">width:</span> Numeric (e.g. <code className="text-[#d2bbff]">4</code> &rarr; <code className="text-[#d2bbff]">4vw</code>) or string (<code className="text-[#d2bbff]">"10vw"</code>)
              </div>
              <div>
                <span className="font-mono text-white font-semibold">height:</span> Numeric (e.g. <code className="text-[#d2bbff]">3</code> &rarr; <code className="text-[#d2bbff]">3vh</code>) or string (<code className="text-[#d2bbff]">"5vh"</code>)
              </div>
              <div>
                <span className="font-mono text-white font-semibold">textSize:</span> Numeric (e.g. <code className="text-[#d2bbff]">1</code> &rarr; <code className="text-[#d2bbff]">1rem</code>)
              </div>
              <div>
                <span className="font-mono text-white font-semibold">State Props:</span> <code className="text-[#7ee787]">loading</code> (inline spinner), <code className="text-[#7ee787]">disabled</code>, <code className="text-[#7ee787]">fullWidth</code>
              </div>
            </div>
          </div>
          <CodeBlock code={`react set button\n# or\nanshh make button`} />
          <RelatedCommands items={[{ label: "react set component", id: "command-set-generators" }, { label: "react make", id: "command-make" }]} />
        </div>

        {/* Enterprise API Client Generator */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-set-api" isHighlighted={highlightedElement === "command-set-api"}>
            react set api (Enterprise API Client Generator)
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Scaffolds or appends an enterprise-grade Axios HTTP client at <code className="font-mono text-white">src/services/api.js</code> featuring flag-driven method generation, 15+ status code error translations, field error extraction, auth token interceptors, and toast de-duplication:
          </p>

          <div className="space-y-4 mb-4">
            <div className="p-4 rounded-xl border border-white/5 bg-black/30 space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#00fee6]">Flag-Driven Method Generation:</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed">
                Specify exact HTTP methods to include: <code className="text-white font-mono">-get -post -put -delete -patch</code>. If <code className="text-white font-mono">api.js</code> already exists, running <code className="text-white font-mono">react set api -put -delete</code> appends new methods without overwriting existing logic.
              </p>
              <CodeBlock code={`# Generate API client with GET, POST, and Auth interceptors\nreact set api -get -post -auth\n\n# Append PUT and DELETE methods to existing api.js\nreact set api -put -delete`} />
            </div>

            <div className="p-4 rounded-xl border border-white/5 bg-black/30 space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#d2bbff]">Human-Readable Error Translator (getHumanReadableError):</h4>
              <div className="overflow-x-auto custom-scrollbar">
                <table className="w-full text-left text-xs border-collapse font-mono">
                  <thead>
                    <tr className="border-b border-white/10 text-[#b9cac6]/60">
                      <th className="py-2 pr-3">Status Code</th>
                      <th className="py-2">Translated Developer / User Message</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#b9cac6]">
                    <tr>
                      <td className="py-1.5 pr-3 text-rose-400 font-bold">ERR_NETWORK / Offline</td>
                      <td className="py-1.5">"We couldn't reach the server. Check your internet connection."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">400 / 422</td>
                      <td className="py-1.5">Server error message OR "Please check the input fields and try again."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">401 (Auth / Expired)</td>
                      <td className="py-1.5">If token exists &rarr; "Your session has expired. Please log in again." | Login form &rarr; "Incorrect email or password."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">403 (Forbidden)</td>
                      <td className="py-1.5">"You don't have access to do this. Contact your administrator."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">404 (Not Found)</td>
                      <td className="py-1.5">"The requested item was not found or may have been deleted."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">405 (Method Not Allowed)</td>
                      <td className="py-1.5">"This action is not supported for this resource."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">407 (Proxy Auth)</td>
                      <td className="py-1.5">"Proxy authentication required. Please authenticate with your proxy server."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">408 (Timeout)</td>
                      <td className="py-1.5">"Request timed out. The server took too long to respond."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">409 (Conflict)</td>
                      <td className="py-1.5">"A record already exists with this information."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">413 (Payload Too Large)</td>
                      <td className="py-1.5">"The uploaded file or request data is too large."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">415 (Unsupported Media)</td>
                      <td className="py-1.5">"File format or media type is not supported."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-amber-400 font-bold">429 (Rate Limit)</td>
                      <td className="py-1.5">Reads <code className="text-[#00fee6]">retry-after</code> header &rarr; "Too many attempts. Try again in 30 seconds."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-rose-400 font-bold">502 / 503 / 504</td>
                      <td className="py-1.5">"The server is temporarily unavailable. Please try again shortly."</td>
                    </tr>
                    <tr>
                      <td className="py-1.5 pr-3 text-rose-400 font-bold">5xx (Server Errors)</td>
                      <td className="py-1.5">"Something went wrong on our end. Please try again in a moment."</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-white/5 bg-black/30 space-y-3">
              <h4 className="text-xs font-mono font-bold text-[#7ee787]">Advanced API Features:</h4>
              <ul className="list-disc pl-5 space-y-2 text-xs text-[#b9cac6] leading-relaxed">
                <li><strong>Inline fieldErrors Extractor:</strong> Automatically extracts validation field maps (<code className="text-white font-mono">error.fieldErrors</code>) from <code className="text-white font-mono">data.errors</code> or <code className="text-white font-mono">data.details</code> for direct form field error highlighting.</li>
                <li><strong>Optional Auth Interceptor (-auth):</strong> Adds <code className="text-white font-mono">getToken()</code>, <code className="text-white font-mono">clearToken()</code>, <code className="text-[#00fee6] font-mono">Authorization: Bearer &lt;token&gt;</code> request interceptor, and <code className="text-white font-mono">setUnauthorizedHandler(fn)</code> callback.</li>
                <li><strong>Per-Request silent: true Opt-Out:</strong> Suppresses automatic error toast notifications for background polling calls (<code className="text-white font-mono">api.get('/url', &#123; silent: true &#125;)</code>).</li>
                <li><strong>Toast De-duplication:</strong> Collapses parallel failing requests into 1 single alert using constant toast IDs (<code className="text-white font-mono">id: 'api-error-...'</code>).</li>
                <li><strong>Automatic Console Telemetry:</strong> Logs <code className="text-[#00fee6] font-mono">API Sent:</code> and <code className="text-[#7ee787] font-mono">API Received:</code> in console for transparent debugging.</li>
              </ul>
            </div>
          </div>
          <RelatedCommands items={[{ label: "react set component", id: "command-set-generators" }, { label: "react watch", id: "command-watch" }]} />
        </div>

        {/* Component & Boilerplate Generators */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-set-generators" isHighlighted={highlightedElement === "command-set-generators"}>
            react set [loader / printer / form / button / api]
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Production-grade component and page boilerplate generators that instantiate responsive layouts with zero manual overhead:
          </p>

          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-white/5 bg-black/30">
              <h4 className="text-xs font-mono font-bold text-[#7ee787] mb-1">Backdrop Blur Loader Generator (set loader)</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed mb-3">
                Scaffolds <code className="text-white font-mono">src/components/Loader.jsx</code> featuring a pure Tailwind CSS overlay (<code className="text-[#00fee6] font-mono">absolute inset-0 z-30 bg-[#060818]/80 backdrop-blur-sm</code>), animated spinner, and customizable <code className="text-white font-mono">text</code> prop.
              </p>
              <CodeBlock code={`react set loader\n# or inside zenith agent loop\n/set loader`} />
            </div>

            <div className="p-4 rounded-xl border border-white/5 bg-black/30">
              <h4 className="text-xs font-mono font-bold text-[#7ee787] mb-1">Print Queue Page Generator (set printer)</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed mb-3">
                Scaffolds <code className="text-white font-mono">src/pages/Printer.jsx</code> pre-wired with Socket.IO <code className="text-[#00fee6] font-mono">"print-image"</code> event listeners, real-time image preview queueing, and native browser printing via <code className="text-white font-mono">react-to-print</code> (<code className="text-white font-mono">useReactToPrint</code>). Automatically creates <code className="text-white font-mono">src/services/socket.js</code> if missing.
              </p>
              <CodeBlock code={`react set printer\n# or inside zenith agent loop\n/set printer`} />
            </div>

            <div className="p-4 rounded-xl border border-white/5 bg-black/30">
              <h4 className="text-xs font-mono font-bold text-[#7ee787] mb-1">Enhanced Form Generator (set form / make form)</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed mb-3">
                Scaffolds <code className="text-white font-mono">src/components/Form.jsx</code> pre-configured with strict real-time input sanitization, dimension unit parsing (<code className="text-[#00fee6] font-mono">vw</code> width, <code className="text-[#00fee6] font-mono">vh</code> height, <code className="text-[#00fee6] font-mono">rem</code> font size), mid-flight field locks, and top-center toasts:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#b9cac6] mb-3">
                <li><strong>Center-Aligned Glass Card:</strong> Center-aligned heading (<code className="text-white font-mono">text-center</code>), clean dark card without input left icons. Suppresses native browser validation popups (<code className="text-white font-mono">noValidate</code>).</li>
                <li><strong>Top-Center Toaster:</strong> Configures centralized toast alerts (<code className="text-white font-mono">&lt;Toaster position="top-center" /&gt;</code>).</li>
                <li><strong>Strict Real-Time Sanitization:</strong> Name (letters/spaces, max 25), Phone/Mobile (digits only, max 10), Pincode/ZIP (digits only, max 6), Age (digits 1-120), Email (max 30 + format regex), Password (min 6), URL (http/https prefix required).</li>
                <li><strong>Submit Disable &amp; Field Locking:</strong> Submit button is disabled (<code className="text-white font-mono">opacity-50 cursor-not-allowed</code>) until all required fields contain text. Inputs receive <code className="text-white font-mono">disabled=&#123;isSubmitting&#125;</code> during pending requests with Enter key submission guard (<code className="text-white font-mono">if (isSubmitting) return</code>).</li>
                <li><strong>Inline Submit Spinner:</strong> Displays inline spinning <code className="text-white font-mono">&lt;Loader2 className="animate-spin" /&gt;</code> with <code className="text-white font-mono">Submitting...</code> label during pending network requests.</li>
              </ul>
              <CodeBlock code={`react set form -name -email -mobile -pincode\n# or\nanshh make form`} />
            </div>
          </div>

          <RelatedCommands items={[{ label: "react set button", id: "command-set-button" }, { label: "react set api", id: "command-set-api" }, { label: "react make", id: "command-make" }]} />
        </div>

        {/* Set Configurator */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-set" isHighlighted={highlightedElement === "command-set"}>
            react set [--font / --image]
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Custom project asset configuration commands that scan local public folders and dynamically generate structural integrations or path exports:
          </p>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-xs font-mono font-bold text-[#00fee6] mb-1">Local Font Configurator (--font)</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed mb-2">
                Scans <code className="text-white">public/fonts/</code> recursively for any font files (<code className="text-white">.ttf</code>, <code className="text-white">.otf</code>, <code className="text-white">.woff</code>, <code className="text-white">.woff2</code>), generates corresponding <code className="text-white">@font-face</code> definitions inside <code className="text-white">src/index.css</code>, and maps camelCase variables for Tailwind configuration integration.
              </p>
              <CodeBlock code={`react set --font`} />
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold text-[#d2bbff] mb-1">Image Constants Exporter (--image)</h4>
              <p className="text-xs text-[#b9cac6] leading-relaxed mb-2">
                Scans the <code className="text-white">public/images/</code> folder recursively and generates an asset mapping file at <code className="text-white">src/utils/images.js</code> (or <code className="text-white">src/constants/images.js</code>), mapping all image files to clean exported variables to prevent hardcoded path bugs.
              </p>
              <CodeBlock code={`react set --image`} />
              
              <div className="mt-2 text-xs font-semibold text-[#b9cac6]/60 font-mono uppercase tracking-wider mb-1">
                Generated Constants File Example:
              </div>
              <CodeBlock
                language="javascript"
                code={`// src/utils/images.js\nexport const images = {\n  heroBanner: '/images/hero-banner.png',\n  logoSymbol: '/images/logo-symbol.svg',\n};`}
              />
            </div>
          </div>

          <RelatedCommands items={[{ label: "react make", id: "command-make" }, { label: "react asset", id: "command-asset" }]} />
        </div>

        {/* Env */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-env" isHighlighted={highlightedElement === "command-env"}>
            react env [list/add/remove]
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Inspects and rotates keys inside your local `.env` file. Keys must begin with the <code className="text-[#00fee6] font-mono">VITE_</code> prefix and are checked against uppercase naming rules:
          </p>
          <CodeBlock code={`# List all active environmental definitions\nreact env list\n\n# Add or edit an existing variable definition\nreact env add VITE_SERVER_URL http://localhost:3000\n\n# Safely remove a key from the .env file\nreact env remove VITE_SERVER_URL`} />
          <RelatedCommands items={[{ label: "react make", id: "command-make" }, { label: "react asset", id: "command-asset" }]} />
        </div>

        {/* Make */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-make" isHighlighted={highlightedElement === "command-make"}>
            react make [f/dir/file]
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Generates folders and template files under the <code className="font-mono text-white">src/</code> directory. Custom template types are resolved automatically based on the folder destination type (components, pages, services, etc.).
          </p>
          <CodeBlock code={`# Create a folder structure under src/\nreact make f components/ui\n\n# Create a template file inside an existing component folder\nreact make components Button\n\n# Create a template file inside a sub-folder\nreact make components Button ui`} />
          <RelatedCommands items={[{ label: "react asset", id: "command-asset" }, { label: "react env", id: "command-env" }]} />
        </div>

        {/* Asset */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-asset" isHighlighted={highlightedElement === "command-asset"}>
            react asset
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Automatically scaffolds local directories for public resource folders under <code className="font-mono text-white">public/assets/</code>:
          </p>
          <CodeBlock code={`# Generates public/assets/images/ and public/assets/fonts/\nreact asset`} />
          <RelatedCommands items={[{ label: "react make", id: "command-make" }]} />
        </div>

        {/* Doctor */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-doctor" isHighlighted={highlightedElement === "command-doctor"}>
            react doctor
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Performs a comprehensive verification checks on the React project workspace. Verifies Node compatibility, package.json validity, core dependencies (React, Vite, Tailwind configurations), key imports inside main.jsx/App.jsx, and .env properties.
          </p>
          <CodeBlock code={`react doctor`} />
          <RelatedCommands items={[{ label: "react update", id: "command-update" }, { label: "react list -c", id: "command-list" }]} />
        </div>

        {/* Update */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-update" isHighlighted={highlightedElement === "command-update"}>
            anshh update
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Queries npm to list outdated dependencies in your configuration without modifying your code. Useful to audit project dependencies:
          </p>
          <CodeBlock code={`anshh update`} />
          <RelatedCommands items={[{ label: "anshh doctor", id: "command-doctor" }, { label: "anshh list -c", id: "command-list" }]} />
        </div>

        {/* List */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-list" isHighlighted={highlightedElement === "command-list"}>
            anshh list -c
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Displays every available command supported by the anshh CLI scaffolder directly in your shell:
          </p>
          <CodeBlock code={`anshh list -c`} />
          <RelatedCommands items={[{ label: "anshh run", id: "command-run" }, { label: "anshh doctor", id: "command-doctor" }]} />
        </div>
      </section>

      <hr className="border-white/5 my-10" />

      {/* Section 4: Modules */}
      <section id="modules" className="scroll-mt-24 mb-12">
        <SectionHeading num="4" id="modules">Modules &amp; Diagnostics</SectionHeading>

        {/* Sub-item: Watch */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="command-watch" isHighlighted={highlightedElement === "command-watch"}>
            anshh watch
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Normally, debugging client HTTP network logs requires keeping browser DevTools open. The CLI provides a developer-friendly HTTP request interceptor that redirects browser-side API logs directly to your command-line terminal interface.
          </p>
          <p className="text-sm text-[#b9cac6] mb-3 leading-relaxed">
            <strong>How it works:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed mb-4">
            <li>Selecting this option generates a client-side proxy script at <code className="text-white font-mono">src/anshh-watch/client.js</code>.</li>
            <li>This proxy intercepts calls to global browser objects (<code className="text-[#00fee6] font-mono">window.fetch()</code> and <code className="text-[#00fee6] font-mono">window.XMLHttpRequest</code>).</li>
            <li>Whenever your app calls an API, the proxy records the method, URL, headers, and request payload.</li>
            <li>Once the response completes, the proxy measures the duration, checks the status code, and forwards the JSON data to a local logger server listening on ports <code className="text-white font-mono">4570 to 4575</code>.</li>
          </ul>
          <CodeBlock code={`anshh watch`} />
        </div>

        {/* Sub-item: WebSocket */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="socket-diagnostics" isHighlighted={highlightedElement === "socket-diagnostics"}>
            WebSocket Diagnostics
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Creates a WebSocket template file under <code className="text-white font-mono">src/services/socket.js</code> that is pre-configured with status logs and diagnostics. Pre-wiring diagnostic event loggers allows you to trace connection drops immediately inside your terminal or browser console.
          </p>
          <p className="text-sm text-[#b9cac6] mb-3 leading-relaxed">
            <strong>How it works:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed mb-6">
            <li>Listens to <code className="font-mono text-white">connect</code> and <code className="font-mono text-white">disconnect</code> parameters to log status changes.</li>
            <li>Listens to <code className="font-mono text-white">connect_error</code>, <code className="font-mono text-white">reconnect</code>, and <code className="font-mono text-white">reconnect_attempt</code> parameters to log retry logs if connection issues occur.</li>
          </ul>
          <CodeBlock
            language="javascript"
            code={`import { io } from "socket.io-client";\n\nconst URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";\n\nexport const socket = io(URL, {\n  autoConnect: true,\n});\n\nsocket.on("connect", () => {\n  console.log("Socket connected:", socket.id);\n});\n\nsocket.on("disconnect", (reason) => {\n  console.log("Socket disconnected:", reason);\n});\n\nsocket.on("connect_error", (error) => {\n  console.error("Socket connection error:", error.message);\n});\n\nsocket.on("reconnect", (attempt) => {\n  console.log(\`Reconnected after \${attempt} attempts\`);\n});\n\nsocket.on("reconnect_attempt", (attempt) => {\n  console.log(\`Reconnect attempt \${attempt}\`);\n});`}
          />
        </div>

        {/* Sub-item: Holographic Welcome Screen */}
        <div className="scroll-mt-24 mb-8">
          <SubSectionHeading id="holographic-welcome" isHighlighted={highlightedElement === "holographic-welcome"}>
            Holographic Welcome Screen
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] mb-4 leading-relaxed">
            The CLI automatically structures a premium welcome landing experience inside <code className="text-white font-mono">src/App.jsx</code>. The welcome template is designed using modern CSS keyframes to create a cyber-dashboard holographic layout:
          </p>

          <ul className="list-disc pl-5 space-y-2 text-sm text-[#b9cac6] leading-relaxed mb-6">
            <li><strong>Animated Grid Backdrops:</strong> A live matrix backdrop grid that moves across the layout.</li>
            <li><strong>Glassmorphism Telemetry Stats Cards:</strong> Telemetry stats counters and live charts styled with glassy borders and blurs.</li>
            <li><strong>Glowing Interactive Indicators:</strong> Dynamic green/cyan pulses and interactive charts that glow on hover.</li>
          </ul>

          {/* Live Holographic Preview */}
          <div className="mt-6">
            <HolographicDashboardDemo />
          </div>
        </div>
      </section>

      <hr className="border-white/5 my-10" />

      {/* Section 5: Easy Git Integration */}
      <section id="easy-git" className="scroll-mt-24 mb-12">
        <SectionHeading num="5" id="easy-git">Easy Git Integration</SectionHeading>
        <p className="text-sm text-[#b9cac6] mb-6 leading-relaxed">
          The CLI provides simple wrapper utilities to configure and push project workspaces directly to your remote origin repositories without needing to run manual Git chains.
        </p>

        {/* Initial Setup Push */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="git-initial-push" isHighlighted={highlightedElement === "git-initial-push"}>
            Git Remote Setup &amp; URL Sanitization
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Calling <code className="font-mono text-white">react push --git &lt;url&gt;</code> (or running <code className="font-mono text-white">/push</code> inside the Zenith agent) initializes Git, validates/sanitizes the remote origin URL to prevent unsafe git transports, ensures <code className="font-mono text-white">.env</code> is added to <code className="font-mono text-white">.gitignore</code>, stages files, creates a commit, and pushes:
          </p>
          <CodeBlock code={`# Push to a specified remote GitHub origin\nreact push --git https://github.com/username/my-repo.git\n\n# Or push directly using the shorthand github flag\nreact push --github`} />
          
          <div className="mt-3">
            <p className="text-[11px] font-semibold text-[#b9cac6]/60 font-mono uppercase tracking-wider mb-1">
              Under-the-Hood Sequence:
            </p>
            <pre className="p-3 bg-[#09090b] rounded-lg border border-white/5 font-mono text-xs text-white/70 space-y-1 overflow-x-auto custom-scrollbar">
              <code>git init</code>{"\n"}
              <code>git checkout -b main</code>{"\n"}
              <code># Automatic .env Gitignore check</code>{"\n"}
              <code>git add .</code>{"\n"}
              <code>git commit -m "project setup via Zenith CLI"</code>{"\n"}
              <code>git remote add origin &lt;sanitized_url&gt;</code>{"\n"}
              <code>git push -u origin main</code>
            </pre>
          </div>
          <RelatedCommands items={[{ label: "react list -c", id: "command-list" }, { label: "react run", id: "command-run" }]} />
        </div>

        {/* Subsequent Updates */}
        <div className="scroll-mt-24 mb-10">
          <SubSectionHeading id="git-subsequent-push" isHighlighted={highlightedElement === "git-subsequent-push"}>
            Push Custom Message &amp; Smart Diffs
          </SubSectionHeading>
          <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
            Pass the <code className="font-mono text-white">-m</code> or <code className="font-mono text-white">--message</code> tag to supply a customized commit log during staging and push cycles:
          </p>
          <CodeBlock code={`# Push with custom commit message\nreact push -m "feat: setup printer socket queue"`} />
          
          <div className="mt-3">
            <p className="text-[11px] font-semibold text-[#b9cac6]/60 font-mono uppercase tracking-wider mb-1">
              Steps Executed:
            </p>
            <pre className="p-3 bg-[#09090b] rounded-lg border border-white/5 font-mono text-xs text-white/70 space-y-1 overflow-x-auto custom-scrollbar">
              <code>git add .</code>{"\n"}
              <code>git commit -m "feat: setup printer socket queue"</code>{"\n"}
              <code>git push</code>
            </pre>
          </div>

          <div className="mt-4 px-4 py-3 rounded-lg bg-[#fbbf24]/5 border border-[#fbbf24]/10 text-xs text-[#fbbf24]/80 leading-relaxed">
            <strong>No Changes Safeguard:</strong> If <code className="font-mono">git commit</code> yields no changes (nothing to commit), the CLI logs a yellow warning skip tag (<code className="font-mono text-[#fbbf24]">⚠ skipped</code>) and safely proceeds to push the main branch without throwing errors.
          </div>
          <RelatedCommands items={[{ label: "react list -c", id: "command-list" }, { label: "react watch", id: "command-watch" }]} />
        </div>
      </section>

      <hr className="border-white/5 my-10" />

      {/* Section 6: FAQ */}
      <section id="faq" className="scroll-mt-24 mb-16">
        <SectionHeading num="6" id="faq">Frequently Asked Questions</SectionHeading>
        <p className="text-sm text-[#b9cac6] mb-6 leading-relaxed">Common questions about the anshh CLI setup and usage.</p>
        <div className="space-y-1">
          {[
            {
              q: "What Node.js version do I need?",
              a: "The CLI requires Node.js 18 or higher. You can check your version by running node -v in your terminal. If you're on an older version, upgrade via the official Node.js website or use a version manager like nvm.",
            },
            {
              q: "Does this CLI work on Windows?",
              a: "Yes — the CLI works on Windows, macOS, and Linux. Since it is a Node.js-based tool, it runs anywhere Node is installed. Just make sure you run it in a terminal that supports Node (e.g., Command Prompt, PowerShell, or Windows Terminal).",
            },
            {
              q: "What does the anshh set --font command do?",
              a: "It recursively scans your public/fonts/ folder for TTF, OTF, WOFF, or WOFF2 files, dynamically generates @font-face CSS configurations inside your src/index.css, and maps camelCase variables for Tailwind configuration integration.",
            },
            {
              q: "What does the anshh set --image command do?",
              a: "It scans public/images/ and generates a src/constants/images.js mapping of image files to clean path variables to avoid using hardcoded string paths in components.",
            },
            {
              q: "What happens if I run anshh . in an existing project folder?",
              a: "Running anshh . in an existing directory will scaffold the project into the current folder. Be careful — this will write new files alongside any existing ones. It is best used in an empty directory to avoid overwriting existing configuration.",
            },
            {
              q: "Where are environment variables stored and how do I access them?",
              a: "Environment variables are stored in a .env file at the root of your Vite project. They must be prefixed with VITE_ to be exposed to the browser. Access them in your code via import.meta.env.VITE_YOUR_KEY. The anshh env commands (list, add, remove) read and write this file directly.",
            },
          ].map(({ q, a }, i) => (
            <FAQItem key={i} question={q} answer={a} />
          ))}
        </div>
      </section>
    </div>
  );
};
