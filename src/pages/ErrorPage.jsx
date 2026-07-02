import React from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import FuzzyText from "../components/FuzzyText";

export const ErrorPage = ({ onBack }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 relative z-20">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono mb-6 uppercase tracking-wider">
        <AlertCircle size={12} />
        <span>ERROR_CODE_404</span>
      </div>

      {/* Fuzzy Text glitched 404 */}
      <div className="my-2 select-none">
        <FuzzyText
          baseIntensity={0.2}
          hoverIntensity={0.65}
          enableHover={true}
          fuzzRange={35}
          glitchMode={true}
          glitchInterval={2000}
          glitchDuration={250}
          gradient={["#ef4444", "#fb923c"]}
          fontSize="clamp(4rem, 15vw, 12rem)"
          fontWeight={900}
        >
          404
        </FuzzyText>
      </div>

      <h1 className="text-3xl font-extrabold text-white mb-2 font-grotesk tracking-tight mt-6">
        Page Not Found
      </h1>
      
      <p className="text-sm text-[#b9cac6] max-w-md mb-8 leading-relaxed capitalize">
        this page cant be found ask admin for access
      </p>

      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-black bg-[#00fee6] hover:bg-[#00fee6]/90 transition-all rounded-md px-6 py-2.5 shadow-[0_0_15px_rgba(0,254,230,0.25)] hover:shadow-[0_0_25px_rgba(0,254,230,0.4)] cursor-pointer"
      >
        <ArrowLeft size={16} />
        <span>Back to Documentation</span>
      </button>
    </div>
  );
};

export default ErrorPage;
