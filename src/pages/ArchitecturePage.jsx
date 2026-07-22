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
          Technical specifications, runtime processes, and high-performance native engines driving Zenith CLI.
        </p>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Scaffolding Lifecycle */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Scaffolding Lifecycle &amp; Performance Engine
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          The CLI executes a decoupled 4-stage pipeline powered by native <code className="text-white font-mono">node:fs/promises</code> for instant file I/O operations.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">1. CLI &amp; Zenith Agent Parsing</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Reads prompt overrides, path targets (e.g. <code className="text-white">zenith</code> or <code className="text-white">react .</code>), and package flags. Spawns the interactive Zenith Agent loop or the web wizard on port 3002 when <code className="text-[#00fee6]">--ui</code> is passed.
            </p>
            <CodeBlock code={`zenith\n# or flags mode\nreact my-app --ui --port 3000`} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">2. Native Config &amp; Skeleton Resolve (2x-3x Faster I/O)</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Uses asynchronous <code className="text-white font-mono">node:fs/promises</code> to clone Vite + React base skeletons, create directory paths, transform asset links, and configure root templates concurrently using <code className="text-white font-mono">Promise.all()</code>.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">3. AST Code &amp; .env Gitignore Protection</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Parses context providers, imports, and CSS rules into target files (<code className="text-white">main.jsx</code>, <code className="text-white">index.css</code>). Automatically ensures <code className="text-white font-mono">.env</code> is added to <code className="text-white font-mono">.gitignore</code> to prevent secret leaks.
            </p>
            <CodeBlock
              language="javascript"
              code={`// main.jsx injection template\nimport { BrowserRouter } from "react-router-dom";\n\nReactDOM.createRoot(document.getElementById("root")).render(\n  <BrowserRouter>\n    <App />\n  </BrowserRouter>\n);`}
            />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">4. Single-Command Batch Install &amp; Auto Package Manager Detection</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Detects the developer's fastest installed package manager with priority (<code className="text-[#00fee6] font-mono">bun</code> → <code className="text-[#00fee6] font-mono">pnpm</code> → <code className="text-[#00fee6] font-mono">yarn</code> → <code className="text-[#00fee6] font-mono">npm</code>) and executes all library additions in a single batch installation command, reducing project setup from ~60s down to <strong>2–4s</strong>.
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
          The <code className="text-white font-mono">react watch</code> utility spawns a background logging engine to pipe client-side network requests directly back to your active shell terminal:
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
