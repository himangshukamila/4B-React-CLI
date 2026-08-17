import React, { useState, useRef } from "react";
import { Copy, Check, Terminal, ChevronRight } from "lucide-react";
import { toast } from "react-toastify";

// Simple syntax highlighter for bash and JS code
const highlightLine = (line, language) => {
  if (language === "bash") {
    // Comment lines
    if (line.trimStart().startsWith("#")) {
      return <span className="text-[#6a737d] italic">{line}</span>;
    }

    const parts = [];
    let remaining = line;
    let key = 0;

    // Process the line token by token
    const tokens = remaining.split(/(\s+)/);
    let isFirstWord = true;

    tokens.forEach((token) => {
      if (token.match(/^\s+$/)) {
        parts.push(<span key={key++}>{token}</span>);
        return;
      }

      // Commands (first word of line)
      if (isFirstWord && token.match(/^(react|anshh|npm|chmod|pkg|node)$/)) {
        parts.push(<span key={key++} className="text-obsidian-cyan font-semibold">{token}</span>);
        isFirstWord = false;
        return;
      }

      // Subcommands
      if (token.match(/^(install|link|run|dev|build|watch|doctor|update|list|make|env|asset|outdated)$/)) {
        parts.push(<span key={key++} className="text-obsidian-purple">{token}</span>);
        isFirstWord = false;
        return;
      }

      // Flags
      if (token.startsWith("--") || token === "-c" || token === "-g" || token === "-y") {
        parts.push(<span key={key++} className="text-[#fb923c]">{token}</span>);
        isFirstWord = false;
        return;
      }

      // URLs
      if (token.match(/^https?:\/\//)) {
        parts.push(<span key={key++} className="text-[#58a6ff] underline underline-offset-2">{token}</span>);
        isFirstWord = false;
        return;
      }

      // Env vars (VITE_*)
      if (token.match(/^VITE_/)) {
        parts.push(<span key={key++} className="text-[#fbbf24]">{token}</span>);
        isFirstWord = false;
        return;
      }

      // +x permission flag
      if (token === "+x") {
        parts.push(<span key={key++} className="text-[#fb923c]">{token}</span>);
        isFirstWord = false;
        return;
      }

      // File paths
      if (token.match(/\.(js|jsx|css|json|ts|env)$/) || token.includes("/")) {
        parts.push(<span key={key++} className="text-[#7ee787]">{token}</span>);
        isFirstWord = false;
        return;
      }

      parts.push(<span key={key++} className="text-obsidian-text">{token}</span>);
      isFirstWord = false;
    });

    return <>{parts}</>;
  }

  if (language === "javascript") {
    // Comments
    if (line.trimStart().startsWith("//")) {
      return <span className="text-[#6a737d] italic">{line}</span>;
    }

    const parts = [];
    let remaining = line;
    let key = 0;

    // Keywords
    const jsKeywords = /\b(import|export|from|const|let|var|function|return|if|else|new|true|false|null|undefined|async|await)\b/g;
    // Strings
    const stringPattern = /(["'`])(.*?)\1/g;

    // Simple approach: split by strings first, then highlight keywords in non-string parts
    let lastIndex = 0;
    const stringMatches = [...remaining.matchAll(stringPattern)];

    if (stringMatches.length === 0) {
      // No strings, just highlight keywords
      const keywordSegments = remaining.split(jsKeywords);
      keywordSegments.forEach((seg) => {
        if (seg.match(jsKeywords)) {
          parts.push(<span key={key++} className="text-obsidian-purple font-semibold">{seg}</span>);
        } else if (seg.match(/\b(console|socket|io|window|document|Math)\b/)) {
          parts.push(<span key={key++} className="text-obsidian-cyan">{seg}</span>);
        } else {
          parts.push(<span key={key++} className="text-obsidian-text">{seg}</span>);
        }
      });
    } else {
      stringMatches.forEach((match) => {
        // Text before the string
        const before = remaining.slice(lastIndex, match.index);
        if (before) {
          const keywordSegments = before.split(jsKeywords);
          keywordSegments.forEach((seg) => {
            if (seg.match(jsKeywords)) {
              parts.push(<span key={key++} className="text-obsidian-purple font-semibold">{seg}</span>);
            } else {
              parts.push(<span key={key++} className="text-obsidian-text">{seg}</span>);
            }
          });
        }
        // The string itself
        parts.push(<span key={key++} className="text-[#7ee787]">{match[0]}</span>);
        lastIndex = match.index + match[0].length;
      });
      // Remaining text after last string
      const after = remaining.slice(lastIndex);
      if (after) {
        parts.push(<span key={key++} className="text-obsidian-text">{after}</span>);
      }
    }

    return <>{parts}</>;
  }

  return <span className="text-obsidian-text">{line}</span>;
};

export const CodeBlock = ({ code, language = "bash" }) => {
  const [copied, setCopied] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const codeRef = useRef(null);

  const lines = code.split("\n");

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Copied to clipboard!", {
      position: "bottom-right",
      autoClose: 1500,
      hideProgressBar: true,
      theme: "dark",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`relative group rounded-lg overflow-hidden my-5 transition-all duration-300 ${
        isHovered
          ? "shadow-[0_0_20px_rgba(0,254,230,0.08)] border-obsidian-cyan/20"
          : "border-white/10"
      } border bg-obsidian-card`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Terminal-style header */}
      <div className="flex items-center justify-between bg-black/60 border-b border-white/5 px-4 py-2.5">
        <div className="flex items-center gap-3">
          {/* Traffic light dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57] opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e] opacity-80" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840] opacity-80" />
          </div>
          {/* Language label */}
          <div className="flex items-center gap-1.5">
            <Terminal size={12} className="text-obsidian-muted/60" />
            <span className="font-mono text-[10px] text-obsidian-muted/60 uppercase tracking-wider">{language}</span>
          </div>
        </div>

        {/* Copy button */}
        <button
          onClick={copyToClipboard}
          className={`flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded transition-all duration-200 cursor-pointer ${
            copied
              ? "bg-obsidian-cyan/10 text-obsidian-cyan border border-obsidian-cyan/20"
              : "text-obsidian-muted/60 hover:text-obsidian-cyan hover:bg-white/5 border border-transparent"
          }`}
          title="Copy to clipboard"
        >
          {copied ? (
            <>
              <Check size={12} className="text-obsidian-cyan" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span className="hidden sm:inline">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code body with line numbers */}
      <div ref={codeRef} className="overflow-x-auto py-3">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr
                key={idx}
                className="hover:bg-white/2 transition-colors group/line"
              >
                {/* Line number */}
                <td className="select-none text-right pr-4 pl-4 py-0 font-mono text-[11px] text-obsidian-muted/25 group-hover/line:text-obsidian-muted/50 transition-colors w-8 align-top leading-6 border-r border-white/4">
                  {idx + 1}
                </td>
                {/* Code content */}
                <td className="pl-4 pr-4 py-0 font-mono text-sm text-obsidian-text leading-6 whitespace-pre">
                  {line === "" ? (
                    <span>&nbsp;</span>
                  ) : (
                    highlightLine(line, language)
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bottom fade gradient */}
      <div className="h-px bg-linear-to-r from-transparent via-obsidian-cyan/10 to-transparent" />
    </div>
  );
};
