import React from "react";

export const BenchmarksPage = () => {
  const speedData = [
    { name: "Zenith CLI", time: 0.8, color: "bg-[#00fee6]", width: "20%" },
    { name: "npm create vite@latest", time: 3.2, color: "bg-[#d2bbff]", width: "65%" },
    { name: "create-react-app", time: 45.0, color: "bg-[#545a69]", width: "100%" },
  ];

  const sizeData = [
    { name: "Zenith Base Layout", size: "48 KB" },
    { name: "Vite React Template", size: "128 KB" },
    { name: "CRA Default build", size: "320 KB" },
  ];

  const featureComparison = [
    { feature: "Zenith Interactive Agent Hub", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Single-Command Batch Installs (2-4s)", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Auto Package Manager (bun/pnpm/yarn)", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Automated .env Gitignore Security", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Component Generators (loader/printer/form)", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Font & Image Asset Exporters", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Built-in API Watcher Interceptor", cli: "Yes", vite: "No", cra: "No" },
    { feature: "Git Remote Automation & URL Check", cli: "Yes", vite: "No", cra: "No" },
  ];

  return (
    <div className="max-w-2xl mx-auto py-4">
      {/* Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight mb-2 font-grotesk text-white">
          Performance Benchmarks
        </h1>
        <p className="text-sm text-[#b9cac6] leading-relaxed">
          Comparing generation speed, build sizes, and engine optimizations between Zenith CLI and traditional bundlers.
        </p>
      </div>

      <hr className="border-white/5 my-8" />

      {/* Speed section */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Project Creation &amp; Batch Install Time
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          Average duration measured to clone, extract templates, batch install dependencies, and execute internal configurations (shorter is better):
        </p>

        <div className="space-y-4 p-5 rounded-lg bg-black/40 border border-white/5">
          {speedData.map(({ name, time, color, width }) => (
            <div key={name} className="space-y-1">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-white">{name}</span>
                <span className="text-[#b9cac6]">{time}s</span>
              </div>
              <div className="w-full bg-[#12131a] rounded h-2 overflow-hidden">
                <div
                  className={`h-full rounded ${color}`}
                  style={{ width }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Size section */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          First Contentful Production Build Size
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          Gzipped bundle assets size generated on initial client build compilation (smaller is better):
        </p>

        <ul className="space-y-3 pl-5 list-disc text-sm text-[#b9cac6] leading-relaxed">
          {sizeData.map(({ name, size }) => (
            <li key={name}>
              <strong className="text-white">{name}</strong> — {size}
            </li>
          ))}
        </ul>
      </div>

      <hr className="border-white/5 my-10" />

      {/* Feature matrix */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-white mb-4 font-grotesk">
          Feature Scaffolding Matrix
        </h2>
        <p className="text-sm text-[#b9cac6] leading-relaxed mb-6">
          Comparison of automatic configurations and out-of-the-box features:
        </p>

        <div className="overflow-x-auto rounded-lg border border-white/5">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/5 bg-[#12131a]/40 text-[#b9cac6]">
                <th className="p-3 font-semibold font-mono uppercase tracking-wider">Features</th>
                <th className="p-3 font-semibold font-mono uppercase tracking-wider text-[#00fee6] text-center">Zenith CLI</th>
                <th className="p-3 font-semibold font-mono uppercase tracking-wider text-center">Vite Base</th>
                <th className="p-3 font-semibold font-mono uppercase tracking-wider text-center">CRA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[#e2e1eb]">
              {featureComparison.map(({ feature, cli, vite, cra }, idx) => (
                <tr key={idx} className="hover:bg-white/[0.01] transition-colors">
                  <td className="p-3 font-medium text-white">{feature}</td>
                  <td className="p-3 text-center font-semibold text-[#00fee6]">{cli}</td>
                  <td className="p-3 text-center text-white/40">{vite}</td>
                  <td className="p-3 text-center text-white/40">{cra}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
