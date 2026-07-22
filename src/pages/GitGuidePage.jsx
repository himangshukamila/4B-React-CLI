import React from "react";
import { CodeBlock } from "../components/CodeBlock";

export const GitGuidePage = () => {
  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 font-grotesk text-white">
          Git Integration Guide
        </h1>
        <p className="text-sm text-[#b9cac6] leading-relaxed">
          Understanding how the react CLI automates version control configurations and simplifies remote workspace synchronization.
        </p>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Visual Diagram */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Git Lifecycle & Wrapper Pipeline
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-4">
          The CLI wraps standard version control stages (Workspace, Index/Staging, Local Commits, and Remote Tracking) into streamlined atomic operations. Below is the workflow mapped by the `react push` command:
        </p>

        {/* Responsive Flow SVG */}
        <div className="overflow-x-auto custom-scrollbar my-6">
          <svg viewBox="0 0 700 240" className="min-w-[650px] w-full h-auto bg-[#09090b]/80 border border-white/5 rounded-2xl p-4">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#00fee6" />
              </marker>
            </defs>
            
            {/* Workspace Node */}
            <rect x="20" y="60" width="120" height="60" rx="8" fill="rgba(210, 187, 255, 0.03)" stroke="#d2bbff" strokeWidth="1.5" />
            <text x="80" y="88" fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">WORKSPACE</text>
            <text x="80" y="104" fill="#b9cac6" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Local modified files</text>
 
            {/* Arrow 1 */}
            <line x1="140" y1="90" x2="190" y2="90" stroke="#00fee6" strokeWidth="1.5" markerEnd="url(#arrow)" strokeDasharray="3 3" />
            <text x="165" y="80" fill="#00fee6" fontSize="8" fontFamily="monospace" textAnchor="middle">git add .</text>
 
            {/* Staging Area Node */}
            <rect x="200" y="60" width="120" height="60" rx="8" fill="rgba(0, 254, 230, 0.02)" stroke="#00fee6" strokeWidth="1.5" />
            <text x="260" y="88" fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">STAGING AREA</text>
            <text x="260" y="104" fill="#b9cac6" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Staged file index</text>
 
            {/* Arrow 2 */}
            <line x1="320" y1="90" x2="370" y2="90" stroke="#00fee6" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="345" y="80" fill="#00fee6" fontSize="8" fontFamily="monospace" textAnchor="middle">git commit</text>
 
            {/* Local Commit Node */}
            <rect x="380" y="60" width="120" height="60" rx="8" fill="rgba(210, 187, 255, 0.03)" stroke="#d2bbff" strokeWidth="1.5" />
            <text x="440" y="88" fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">LOCAL COMMITS</text>
            <text x="440" y="104" fill="#b9cac6" fontSize="8" fontFamily="sans-serif" textAnchor="middle">Git version history</text>
 
            {/* Arrow 3 */}
            <line x1="500" y1="90" x2="550" y2="90" stroke="#00fee6" strokeWidth="1.5" markerEnd="url(#arrow)" />
            <text x="525" y="80" fill="#00fee6" fontSize="8" fontFamily="monospace" textAnchor="middle">git push</text>
 
            {/* Remote Origin Node */}
            <rect x="560" y="60" width="120" height="60" rx="8" fill="rgba(0, 254, 230, 0.05)" stroke="#00fee6" strokeWidth="2" />
            <text x="620" y="88" fill="#00fee6" fontSize="10" fontWeight="bold" fontFamily="monospace" textAnchor="middle">REMOTE ORIGIN</text>
            <text x="620" y="104" fill="#b9cac6" fontSize="8" fontFamily="sans-serif" textAnchor="middle">GitHub remote origin</text>
 
            {/* Custom Wrapper Details Banner */}
            <rect x="20" y="150" width="660" height="65" rx="10" fill="#12131a" stroke="rgba(255,255,255,0.03)" />
            
            <text x="40" y="176" fill="#00fee6" fontSize="10" fontWeight="bold" fontFamily="monospace">react push [-m "commit message"]</text>
            <text x="40" y="194" fill="#b9cac6" fontSize="9" fontFamily="sans-serif">
              Instantly initializes git (if needed), stages everything, commits (defaults to 'project setup via anshh CLI'), adds/checks remote, and pushes workspace.
            </text>
          </svg>
        </div>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Under the Hood Operations */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Git Commands Decoupled
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          Instead of manually maintaining tracking branches, remotes, and commit messages, the CLI provides atomic commands that parse directory states and execute the following Git chains.
        </p>

        <div className="space-y-8">
          {/* Initial setup push */}
          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">1. Remote Git Pushing &amp; URL Protection (react push)</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Triggered by calling <code className="text-white font-mono">react push --git &lt;url&gt;</code>, <code className="text-white font-mono">react push --github</code>, or <code className="text-white font-mono">/push</code> inside the Zenith agent loop. It sanitizes remote URLs, enforces <code className="text-white font-mono">.env</code> gitignore safety, and executes:
            </p>
            <CodeBlock code={`# Push with remote URL validation\nreact push --git https://github.com/username/my-repo.git\n\n# Push using default GitHub remote or custom commit message\nreact push --github -m "feat: initial project setup"`} />
            
            <div className="mt-3">
              <p className="text-[11px] font-semibold text-[#b9cac6]/60 font-mono uppercase tracking-wider mb-2">
                Equivalent Under-the-Hood Sequence:
              </p>
              <pre className="p-3 bg-[#09090b] rounded-lg border border-white/5 font-mono text-xs text-[#b9cac6] space-y-1 overflow-x-auto custom-scrollbar">
                <code># 1. Initialize local repository (skipped if already initialized)</code>{"\n"}
                <code className="text-white">git init</code>{"\n"}
                <code># 2. Check out standard production branch</code>{"\n"}
                <code className="text-white">git checkout -b main</code>{"\n"}
                <code># 3. Enforce .env Gitignore security rules</code>{"\n"}
                <code className="text-white">verifyAndSecureGitignore()</code>{"\n"}
                <code># 4. Stage all scaffolding directories</code>{"\n"}
                <code className="text-white">git add .</code>{"\n"}
                <code># 5. Commit workspace using custom message or default fallback</code>{"\n"}
                <code className="text-white">git commit -m "project setup via Zenith CLI"</code>{"\n"}
                <code># 6. Bind sanitized remote repository address</code>{"\n"}
                <code className="text-white">git remote add origin &lt;sanitized_url&gt;</code>{"\n"}
                <code># 7. Push local main branch to remote origin</code>{"\n"}
                <code className="text-white">git push -u origin main</code>
              </pre>
            </div>
          </div>

          <hr className="border-white/5" />

          {/* Subsequent updates */}
          <div>
            <h3 className="text-sm font-bold text-[#00fee6] font-mono mb-2">2. Subsequent Updates</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed mb-3">
              Once the remote tracking branch and origin link exist, subsequent runs of <code className="text-white font-mono">react push</code> stage changed files and push commits directly.
            </p>
            
            <div className="mt-3">
              <p className="text-[11px] font-semibold text-[#b9cac6]/60 font-mono uppercase tracking-wider mb-2">
                Equivalent Under-the-Hood Sequence:
              </p>
              <pre className="p-3 bg-[#09090b] rounded-lg border border-white/5 font-mono text-xs text-[#b9cac6] space-y-1 overflow-x-auto custom-scrollbar">
                <code># 1. Stage modified structures</code>{"\n"}
                <code className="text-white">git add .</code>{"\n"}
                <code># 2. Commit modifications using custom or default message</code>{"\n"}
                <code className="text-white">git commit -m "feat: configure socket connection"</code>{"\n"}
                <code># 3. Stream commit commits to production main</code>{"\n"}
                <code className="text-white">git push</code>
              </pre>
            </div>
          </div>

          <hr className="border-white/5" />

          {/* Security & Safety parameters */}
          <div>
            <h3 className="text-sm font-bold text-amber-400 font-mono mb-2">⚠️ Automated .env Gitignore &amp; Warning Skip Safeguards</h3>
            <p className="text-sm text-[#b9cac6] leading-relaxed">
              Every project creation and environment configuration command automatically updates your <code className="text-white font-mono">.gitignore</code> file to prevent <code className="text-cyan-400 font-mono">.env</code>, <code className="text-cyan-400 font-mono">.env.local</code>, and API credentials from ever leaking to public Git remotes.
            </p>
            <p className="text-sm text-[#b9cac6] leading-relaxed mt-2">
              If you trigger <code className="text-white">react push</code> with no new file changes, the CLI catches the empty commit status, logs a yellow warning tag (<code className="text-[#fbbf24] font-mono">⚠ skipped</code>), and safely proceeds to push the main branch without error.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
