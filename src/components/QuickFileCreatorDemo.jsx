import React, { useState } from "react";
import { Folder, File, Plus, ChevronDown, ChevronRight, FileCode, CheckCircle } from "lucide-react";
import { CodeBlock } from "./CodeBlock";

export const QuickFileCreatorDemo = () => {
  const [fileTree, setFileTree] = useState({
    "src/components": ["Header.jsx", "Navbar.jsx"],
    "src/pages": ["DocsPage.jsx", "ErrorPage.jsx"],
    "src/hooks": ["useScroll.js"],
    "src/services": ["api.js"]
  });

  const [selectedFolder, setSelectedFolder] = useState("src/components");
  const [fileName, setFileName] = useState("");
  const [activeFile, setActiveFile] = useState(null);
  const [previewContent, setPreviewContent] = useState("");
  const [previewName, setPreviewName] = useState("");
  const [expandedFolders, setExpandedFolders] = useState({
    "src/components": true,
    "src/pages": true,
    "src/hooks": true,
    "src/services": true
  });
  const [showStatus, setShowStatus] = useState(false);

  const getTemplate = (name, folder) => {
    const cleanName = name.replace(/\.(js|jsx)$/, "");
    if (cleanName.toLowerCase() === "wrapper") {
      return `const Wrapper = ({ children }) => {\n  return (\n    <>\n      <div className="h-screen w-screen relative">\n        {children}\n      </div>\n    </>\n  );\n};\nexport default WrapperComponent;`;
    }
    if (cleanName.toLowerCase() === "loader") {
      return `const Loader = () => {\n  return (\n    <>\n      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">\n        <div className="h-12 w-12 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>\n      </div>\n    </>\n  );\n};\nexport default Loader;`;
    }
    const isHook = folder.includes("hooks") || cleanName.startsWith("use");
    if (isHook) {
      return `import { useState, useEffect } from "react";\n\nexport const ${cleanName} = () => {\n  const [state, setState] = useState(null);\n\n  useEffect(() => {\n    // hook logic\n  }, []);\n\n  return state;\n};`;
    }
    return `const ${cleanName} = () => {\n  return (\n    <div className="p-4 bg-[#12131a] text-white rounded-lg">\n      <h3>${cleanName} Component</h3>\n    </div>\n  );\n};\nexport default ${cleanName};`;
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!fileName.trim()) return;

    // Sanitize extension
    let nameWithExt = fileName.trim();
    const isHook = selectedFolder.includes("hooks");
    const defaultExt = isHook ? ".js" : ".jsx";
    if (!nameWithExt.endsWith(".js") && !nameWithExt.endsWith(".jsx")) {
      nameWithExt += defaultExt;
    }

    // Add to tree
    setFileTree((prev) => {
      const currentList = prev[selectedFolder] || [];
      if (currentList.includes(nameWithExt)) return prev; // Avoid duplicates
      return {
        ...prev,
        [selectedFolder]: [...currentList, nameWithExt]
      };
    });

    // Auto-expand folder
    setExpandedFolders((prev) => ({
      ...prev,
      [selectedFolder]: true
    }));

    // Set active file and code preview
    const generatedCode = getTemplate(nameWithExt, selectedFolder);
    setPreviewContent(generatedCode);
    setPreviewName(nameWithExt);
    setActiveFile(`${selectedFolder}/${nameWithExt}`);
    setFileName("");

    // Trigger visual toast-like status indicator
    setShowStatus(true);
    setTimeout(() => setShowStatus(false), 2500);
  };

  const toggleFolder = (folder) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folder]: !prev[folder]
    }));
  };

  const handleFileSelect = (folder, file) => {
    const code = getTemplate(file, folder);
    setPreviewContent(code);
    setPreviewName(file);
    setActiveFile(`${folder}/${file}`);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6 border border-white/5 rounded-2xl bg-black/40 overflow-hidden shadow-xl p-5 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#00fee6]/5 to-transparent pointer-events-none" />
      
      {/* File Creator Configuration Panel */}
      <div className="lg:col-span-7 flex flex-col justify-between space-y-4 relative z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-mono font-bold text-[#00fee6] bg-[#00fee6]/10 px-2 py-0.5 rounded border border-[#00fee6]/15 uppercase tracking-wider">
              Setup Wizard Feature
            </span>
            <h4 className="text-sm font-bold text-white font-grotesk">Quick File Creator Panel</h4>
          </div>
          <p className="text-xs text-[#b9cac6] leading-relaxed">
            Pre-scaffold utility files or page components inside the Visual Setup Wizard before creating your directory structure. Try generating <code className="text-[#00fee6] font-mono">Wrapper</code> or <code className="text-[#00fee6] font-mono">Loader</code> to see tailored boilerplates.
          </p>
        </div>

        {/* Action Form */}
        <form onSubmit={handleCreate} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#b9cac6]/60 uppercase tracking-wider">
                Destination Folder
              </label>
              <select
                value={selectedFolder}
                onChange={(e) => setSelectedFolder(e.target.value)}
                className="w-full bg-[#12131a] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#00fee6] transition-colors"
              >
                {Object.keys(fileTree).map((folder) => (
                  <option key={folder} value={folder}>
                    {folder}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] font-mono text-[#b9cac6]/60 uppercase tracking-wider">
                File Name
              </label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                placeholder="e.g. Wrapper or useAuth"
                className="w-full bg-[#12131a] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#00fee6] transition-colors placeholder-[#b9cac6]/30"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold font-mono transition-all cursor-pointer bg-[#00fee6]/10 border border-[#00fee6]/20 text-[#00fee6] hover:bg-[#00fee6]/20 hover:border-[#00fee6]/40 hover:shadow-[0_0_15px_rgba(0,254,230,0.1)] active:scale-[0.98]"
          >
            <Plus size={14} />
            <span>Generate & Sync File</span>
          </button>
        </form>

        {/* Live Code Preview */}
        {previewContent && (
          <div className="border border-white/5 rounded-xl overflow-hidden bg-black/50 p-3.5 space-y-2 mt-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#d2bbff] flex items-center gap-1">
                <FileCode size={12} />
                {previewName}
              </span>
              <span className="text-[9px] font-mono text-[#b9cac6]/40">Boilerplate Output</span>
            </div>
            <div className="max-h-[140px] overflow-y-auto text-[11px] custom-scrollbar">
              <CodeBlock language="javascript" code={previewContent} />
            </div>
          </div>
        )}
      </div>

      {/* Simulated Live Memory Map / File Tree */}
      <div className="lg:col-span-5 border border-white/5 rounded-xl bg-black/60 p-4 relative flex flex-col h-[320px] justify-between">
        <div className="absolute inset-x-0 top-0 bg-[#12131a]/40 border-b border-white/5 px-4 py-2 rounded-t-xl flex justify-between items-center">
          <span className="text-[10px] font-mono text-[#b9cac6] font-bold uppercase tracking-wider">Memory Map Sync</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#7ee787] animate-pulse" />
        </div>

        {/* Folder items */}
        <div className="overflow-y-auto mt-7 flex-1 custom-scrollbar text-xs font-mono py-2 space-y-1">
          {Object.entries(fileTree).map(([folder, files]) => {
            const isExpanded = expandedFolders[folder];
            return (
              <div key={folder} className="space-y-0.5">
                {/* Folder Header */}
                <button
                  onClick={() => toggleFolder(folder)}
                  className="flex items-center gap-1.5 text-white/80 hover:text-white cursor-pointer py-0.5 w-full text-left"
                >
                  {isExpanded ? <ChevronDown size={14} className="text-[#00fee6]" /> : <ChevronRight size={14} className="text-[#b9cac6]/60" />}
                  <Folder size={14} className="text-[#d2bbff]" />
                  <span>{folder.split("/")[1]}</span>
                </button>

                {/* Folder Files */}
                {isExpanded && (
                  <div className="pl-4 border-l border-white/5 ml-1.5 space-y-0.5">
                    {files.map((file) => {
                      const fileId = `${folder}/${file}`;
                      const isHighlighted = activeFile === fileId;
                      return (
                        <button
                          key={file}
                          onClick={() => handleFileSelect(folder, file)}
                          className={`flex items-center gap-1.5 py-0.5 w-full text-left rounded px-1 transition-all cursor-pointer ${
                            isHighlighted
                              ? "text-[#00fee6] bg-[#00fee6]/5 font-semibold"
                              : "text-[#b9cac6] hover:text-white/80"
                          }`}
                        >
                          <File size={12} className={isHighlighted ? "text-[#00fee6]" : "text-[#b9cac6]/50"} />
                          <span className="truncate">{file}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sync Status Banner (Moved outside tree container as a centered floating toast) */}
      {showStatus && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#09090b]/95 border border-[#7ee787]/35 text-[#7ee787] px-4 py-2 rounded-xl text-xs font-mono flex items-center gap-2 shadow-2xl backdrop-blur-md animate-[scaleIn_0.2s_ease-out]">
          <CheckCircle size={14} className="text-[#7ee787]" />
          <span>Synced tree with setup builder memory map</span>
        </div>
      )}
    </div>
  );
};
