import React from "react";
import { CodeBlock } from "../components/CodeBlock";

export const CookbookPage = () => {
  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 font-grotesk text-white">
          Developer Cookbook
        </h1>
        <p className="text-sm text-[#b9cac6] leading-relaxed">
          Production-ready recipes, command patterns, and workflow setups for high-velocity React engineering.
        </p>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Recipe 1 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-2 font-grotesk">
          Scaffolding a Real-Time Dashboard App
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          Set up a client project with Tailwind styling, router navigation structure, and pre-wired WebSocket diagnostics modules. In an empty directory run:
        </p>

        <CodeBlock
          code={`# Scaffold non-interactively with tailwind, router, socket and toast templates\nanshh real-time-app --tailwind --router --socket --toast\n\n# Navigate to your new workspace\ncd real-time-app\n\n# Initialize local server\nanshh run`}
        />

        <p className="text-sm text-[#b9cac6] mt-4 mb-3 leading-relaxed">
          This command bootstraps your workspace, imports libraries, and injects configuration targets. The generated directory structure looks as follows:
        </p>

        {/* Directory structure tree layout */}
        <pre className="p-4 rounded-lg bg-black/40 border border-white/5 font-mono text-xs text-[#b9cac6] leading-relaxed my-4 overflow-x-auto custom-scrollbar">
          {`📂 real-time-app
├── 📂 public/assets/
├── 📂 src/
│   ├── 📂 services/
│   │   └── 📄 socket.js  (WebSocket client service)
│   ├── 📄 main.jsx       (Router context injected)
│   └── 📄 index.css      (Tailwind directives added)
│   └── 📂 anshh-watch/   (Watch proxy scripts)
└── 📄 .env`}
        </pre>

        <p className="text-sm text-[#b9cac6] mb-3 leading-relaxed">
          The generated service file <code className="text-white">src/services/socket.js</code> is pre-wired to capture connection lifecycle metrics:
        </p>

        <CodeBlock
          language="javascript"
          code={`import { io } from "socket.io-client";\n\nconst URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";\nexport const socket = io(URL, { autoConnect: true });\n\nsocket.on("connect", () => console.log("Socket connected:", socket.id));\nsocket.on("disconnect", (reason) => console.log("Socket disconnected:", reason));`}
        />
      </div>

      <hr className="border-white/5 my-10" />

      {/* Recipe 2 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-2 font-grotesk">
          Multi-Environment API Configuration
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          To manage API targets dynamically across development, staging, and production environments, use the built-in <code className="text-white font-mono">anshh env</code> commands to append and configure variables:
        </p>

        <CodeBlock
          code={`# Add the API target key to environment configuration\nanshh env add VITE_API_URL http://localhost:8080/api\n\n# List all environment definitions to audit\nanshh env list`}
        />

        <p className="text-sm text-[#b9cac6] mt-4 mb-3 leading-relaxed">
          Once defined, access the variables anywhere inside your React component workspace:
        </p>

        <CodeBlock
          language="javascript"
          code={`// src/components/Dashboard.jsx\nimport axios from "axios";\n\nconst fetchDashboardData = async () => {\n  const response = await axios.get(\`\${import.meta.env.VITE_API_URL}/stats\`)\n  return response.data;\n};`}
        />

        <div className="p-4 rounded-lg bg-[#00fee6]/5 border-l-2 border-[#00fee6] my-4 text-xs text-[#b9cac6] leading-relaxed">
          <strong className="text-white">Pro Tip:</strong> Environment variables must start with the <code className="text-[#00fee6] font-mono">VITE_</code> prefix to be exposed to your frontend client codebase.
        </div>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Recipe 3 */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-2 font-grotesk">
          One-Line Component &amp; Structure Scaffolding
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          Instantly structure standard layouts. Create a component subfolder and scaffold layout pages without writing boilerplate files manually:
        </p>

        <CodeBlock
          code={`# Create the component folder hierarchy\nreact make f components/charts\n\n# Create ChartWrapper.jsx template in components/charts\nreact make components ChartWrapper charts\n\n# Create a direct profile page inside pages directory\nreact make pages Profile`}
        />

        <p className="text-sm text-[#b9cac6] mt-4 leading-relaxed">
          This maps matching component boilerplates containing export declarations and clean layouts automatically, accelerating implementation speed.
        </p>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Recipe 4 */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-2 font-grotesk">
          Component Generators &amp; Instant Git Pushing
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          Use dedicated component generators to instantiate loaders, print pages, and form interfaces, then push directly to GitHub:
        </p>

        <CodeBlock
          code={`# Scaffold backdrop-blur Loader component\nreact set loader\n\n# Scaffold Socket.IO print queue page\nreact set printer\n\n# Scaffold styled Form with Lucide icons & Toast\nreact set form -name -email -message\n\n# Stage, commit, and push to GitHub remote with gitignore security\nreact push --github`}
        />

        <p className="text-sm text-[#b9cac6] mt-4 leading-relaxed">
          These generators construct complete React boilerplates with Lucide icons, state handlers, and socket listeners out-of-the-box.
        </p>
      </div>
    </div>
  );
};
