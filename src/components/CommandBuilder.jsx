import React, { useState } from "react";
import { Copy, Check, Terminal, Sliders, ChevronDown } from "lucide-react";
import { toast } from "react-toastify";

export const CommandBuilder = ({ hideHeader = false }) => {
  const [commandMode, setCommandMode] = useState("create"); // 'create', 'run', 'set-api', 'set-button', 'audit'
  const [projectName, setProjectName] = useState("my-app");
  const [flags, setFlags] = useState({
    tailwind: false,
    router: false,
    axios: false,
    toast: false,
    socket: false,
    printer: false,
    env: false,
    ui: false,
    // run flags
    firefox: false,
    // set api flags
    get: true,
    post: true,
    put: false,
    delete: false,
    patch: false,
    auth: false,
  });
  const [customPort, setCustomPort] = useState("");
  const [copied, setCopied] = useState(false);

  const handleToggleFlag = (flag) => {
    setFlags((prev) => ({ ...prev, [flag]: !prev[flag] }));
  };

  const compileCommand = () => {
    if (commandMode === "run") {
      const parts = ["react", "run"];
      if (flags.firefox) parts.push("-f");
      if (customPort.trim()) parts.push(`--port ${customPort.trim()}`);
      return parts.join(" ");
    }

    if (commandMode === "audit") {
      return "react audit";
    }

    if (commandMode === "set-button") {
      return "react set button";
    }

    if (commandMode === "set-api") {
      const parts = ["react", "set", "api"];
      if (flags.get) parts.push("-get");
      if (flags.post) parts.push("-post");
      if (flags.put) parts.push("-put");
      if (flags.delete) parts.push("-delete");
      if (flags.patch) parts.push("-patch");
      if (flags.auth) parts.push("-auth");
      return parts.join(" ");
    }

    // Default: project create
    const parts = ["react", projectName || "."];
    if (flags.tailwind) parts.push("--tailwind");
    if (flags.router) parts.push("--router");
    if (flags.axios) parts.push("--axios");
    if (flags.toast) parts.push("--toast");
    if (flags.socket) parts.push("--socket");
    if (flags.printer) parts.push("--printer");
    if (flags.env) parts.push("--env");
    if (flags.ui) parts.push("--ui");
    if (customPort.trim()) {
      parts.push(`--port ${customPort.trim()}`);
    }
    return parts.join(" ");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(compileCommand());
    setCopied(true);
    toast.success("Command copied to clipboard!", {
      position: "bottom-right",
      autoClose: 1500,
      hideProgressBar: true,
      theme: "dark",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`${hideHeader ? "" : "mt-6 border border-white/5 rounded-xl bg-black/40 shadow-xl"} overflow-hidden`}>
      {/* Header bar */}
      {!hideHeader && (
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 bg-obsidian-bg/40 shrink-0">
          <div className="flex items-center gap-2">
            <Sliders size={15} className="text-obsidian-cyan" />
            <span className="text-xs font-bold text-white font-mono uppercase tracking-wider">
              Interactive Command Configurator
            </span>
          </div>
          <span className="text-[10px] font-mono text-obsidian-muted/40">Zenith CLI Builder</span>
        </div>
      )}

      <div className="p-5 space-y-4">
        {/* Mode Selector */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-obsidian-card rounded-lg border border-white/5">
          {[
            { id: "create", label: "Create App" },
            { id: "run", label: "react run" },
            { id: "set-api", label: "set api client" },
            { id: "set-button", label: "set button" },
            { id: "audit", label: "react audit" },
          ].map((mode) => (
            <button
              key={mode.id}
              onClick={() => setCommandMode(mode.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all cursor-pointer ${
                commandMode === mode.id
                  ? "bg-obsidian-cyan/15 text-obsidian-cyan border border-obsidian-cyan/30 shadow-[0_0_8px_rgba(0,254,230,0.1)]"
                  : "text-obsidian-muted/70 hover:text-white hover:bg-white/5"
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Create App Options */}
        {commandMode === "create" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider">
                  Project Name / Directory
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. my-app or ."
                  className="w-full bg-obsidian-card border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-obsidian-cyan transition-colors placeholder-obsidian-muted/30"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider">
                  Custom Dev Port (Optional)
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={customPort}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, "");
                    if (val !== "") {
                      const num = parseInt(val, 10);
                      if (num > 65535) val = "65535";
                    }
                    setCustomPort(val);
                  }}
                  placeholder="e.g. 5173 or 3000"
                  className="w-full bg-obsidian-card border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-obsidian-cyan transition-colors placeholder-obsidian-muted/30"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider mb-2">
                Configure Scaffolding Flags
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: "tailwind", label: "Tailwind CSS", color: "hover:border-cyan-500/30" },
                  { id: "router", label: "React Router", color: "hover:border-purple-500/30" },
                  { id: "axios", label: "Axios Client", color: "hover:border-blue-500/30" },
                  { id: "toast", label: "Toast Notifications", color: "hover:border-orange-500/30" },
                  { id: "socket", label: "WebSockets", color: "hover:border-green-500/30" },
                  { id: "printer", label: "Print Queue", color: "hover:border-emerald-500/30" },
                  { id: "env", label: "Setup Env", color: "hover:border-yellow-500/30" },
                  { id: "ui", label: "Launch UI", color: "hover:border-red-500/30" },
                ].map(({ id, label, color }) => {
                  const active = flags[id];
                  return (
                    <button
                      key={id}
                      onClick={() => handleToggleFlag(id)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-xs transition-all duration-200 cursor-pointer ${
                        active
                          ? "bg-obsidian-cyan/10 border-obsidian-cyan text-white shadow-[0_0_12px_rgba(0,254,230,0.08)]"
                          : `bg-obsidian-card border-white/5 text-obsidian-muted hover:bg-obsidian-card hover:text-obsidian-text ${color}`
                      }`}
                    >
                      <span className="font-medium">{label}</span>
                      <span
                        className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all ${
                          active ? "bg-obsidian-cyan border-obsidian-cyan" : "border-white/20 bg-transparent"
                        }`}
                      >
                        {active && <Check size={10} className="text-black stroke-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Run Dev Server Options */}
        {commandMode === "run" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider">
                  Firefox Developer Edition (-f)
                </label>
                <button
                  onClick={() => handleToggleFlag("firefox")}
                  className={`flex items-center justify-between px-3 py-2.5 w-full rounded-lg border text-xs transition-all cursor-pointer ${
                    flags.firefox
                      ? "bg-obsidian-cyan/10 border-obsidian-cyan text-white"
                      : "bg-obsidian-card border-white/5 text-obsidian-muted"
                  }`}
                >
                  <span>Open Firefox Dev Edition</span>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${flags.firefox ? "bg-obsidian-cyan border-obsidian-cyan" : "border-white/20"}`}>
                    {flags.firefox && <Check size={10} className="text-black stroke-3" />}
                  </span>
                </button>
              </div>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider">
                  Custom Dev Port (--port)
                </label>
                <input
                  type="text"
                  value={customPort}
                  onChange={(e) => setCustomPort(e.target.value.replace(/\D/g, ""))}
                  placeholder="e.g. 3000"
                  className="w-full bg-obsidian-card border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-obsidian-cyan"
                />
              </div>
            </div>
          </div>
        )}

        {/* Set API Options */}
        {commandMode === "set-api" && (
          <div className="space-y-2">
            <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider mb-2">
              Select API Methods & Auth Interceptor
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: "get", label: "GET (-get)" },
                { id: "post", label: "POST (-post)" },
                { id: "put", label: "PUT (-put)" },
                { id: "delete", label: "DELETE (-delete)" },
                { id: "patch", label: "PATCH (-patch)" },
                { id: "auth", label: "Auth Token Interceptor (-auth)" },
              ].map(({ id, label }) => {
                const active = flags[id];
                return (
                  <button
                    key={id}
                    onClick={() => handleToggleFlag(id)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg border text-xs transition-all cursor-pointer ${
                      active
                        ? "bg-obsidian-cyan/10 border-obsidian-cyan text-white"
                        : "bg-obsidian-card border-white/5 text-obsidian-muted"
                    }`}
                  >
                    <span className="font-mono text-xs">{label}</span>
                    <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center ${active ? "bg-obsidian-cyan border-obsidian-cyan" : "border-white/20"}`}>
                      {active && <Check size={10} className="text-black stroke-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Set Button Info */}
        {commandMode === "set-button" && (
          <div className="p-3 bg-obsidian-card rounded-lg border border-white/5 text-xs text-obsidian-muted leading-relaxed">
            Generates reusable, responsive <code className="font-mono text-white">src/components/Button.jsx</code> with custom variant, size, and dimension unit parsers (<code className="font-mono text-obsidian-cyan">vw</code>, <code className="font-mono text-obsidian-cyan">vh</code>, <code className="font-mono text-obsidian-cyan">rem</code>).
          </div>
        )}

        {/* Audit Info */}
        {commandMode === "audit" && (
          <div className="p-3 bg-obsidian-card rounded-lg border border-white/5 text-xs text-obsidian-muted leading-relaxed">
            Performs interactive dependency security audit using <code className="font-mono text-white">npm audit</code> with animated character streaming, vulnerability classification, semver guidance, and auto-fix capabilities.
          </div>
        )}

        {/* Live Command Display */}
        <div className="space-y-1.5">
          <label className="block text-[11px] font-mono text-obsidian-muted uppercase tracking-wider">
            Copy and run command
          </label>
          <div className="flex items-center gap-2 bg-obsidian-card border border-white/10 rounded-lg p-3 overflow-x-auto relative group">
            <Terminal size={14} className="text-obsidian-cyan shrink-0" />
            <code className="text-xs font-mono text-white whitespace-nowrap select-all pr-12 flex-1">
              {compileCommand()}
            </code>
            <button
              onClick={handleCopy}
              title="Copy to clipboard"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md bg-obsidian-bg hover:bg-[#1b1d28] border border-white/10 text-obsidian-muted hover:text-white transition-all cursor-pointer"
            >
              {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
