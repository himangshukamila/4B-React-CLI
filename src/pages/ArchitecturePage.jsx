import React from "react";
import { CodeBlock } from "../components/CodeBlock";

export const ArchitecturePage = () => {
  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 font-grotesk text-white">
          Under the Hood
        </h1>
        <p className="text-sm text-[#b9cac6] leading-relaxed">
          Technical specifications, runtime processes, and code injection schemas driving the anshh CLI scaffolding engine.
        </p>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Scaffolding Lifecycle */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Scaffolding Lifecycle
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          The CLI executes a decoupled 4-stage pipeline to parse, clone, inject, and link your application environment.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">1. CLI Parameters Parsing</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Reads prompt overrides, path targets (e.g. <code className="text-white">anshh .</code>), and package flags. If the <code className="text-[#00fee6]">--ui</code> parameter is specified, a secure temporary Web UI setup wizard is spawned on port 3002.
            </p>
            <CodeBlock code={`anshh my-app --ui --port 3000`} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">2. Config & Skeleton Resolve</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Clones the core Vite + React ESM template base skeleton containing essential configurations (<code className="text-white">package.json</code>, <code className="text-white">vite.config.js</code>) and sets up target asset directories under <code className="text-white">public/assets/</code>.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">3. AST Code Injection</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Dynamically parses imports, context providers, CSS configurations, and server scripts directly inside target files (like <code className="text-white">main.jsx</code> or <code className="text-white">index.css</code>) using specific token anchors.
            </p>
            <CodeBlock
              language="javascript"
              code={`// main.jsx injection template\nimport { BrowserRouter } from "react-router-dom";\n\nReactDOM.createRoot(document.getElementById("root")).render(\n  <BrowserRouter>\n    <App />\n  </BrowserRouter>\n);`}
            />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">4. Dependency Linking & Diagnostics</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Runs the local dependency installers (npm, yarn, or pnpm), structures component folders, and executes the <code className="text-white">anshh doctor</code> audit checklist to verify compilation readiness.
            </p>
          </div>
        </div>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Proxy Interceptor Pipeline */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Proxy Interceptor Pipeline
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          The <code className="text-white font-mono">anshh watch</code> utility spawns a background logging engine to pipe client-side network requests directly back to your active shell terminal:
        </p>

        <ol className="list-decimal pl-5 space-y-3 text-sm text-[#b9cac6] leading-relaxed">
          <li>
            <strong>Browser Interception</strong> — The proxy script generated in <code className="text-white font-mono">src/anshh-watch/client.js</code> hijacks global browser API handlers (<code className="text-[#00fee6]">window.fetch</code> and <code className="text-[#00fee6]">XMLHttpRequest</code>) to record request details.
          </li>
          <li>
            <strong>WebSocket Streaming</strong> — Transmits request payloads and status records to the local logger server running on port <code className="text-white">4570</code>.
          </li>
          <li>
            <strong>Console Output</strong> — The server parses the log data, filters credentials, and prints colorized records in real-time.
          </li>
        </ol>
      </div>
    </div>
  );
};
