import React, { useEffect, useState } from "react";

export const LoadingPage = ({ onComplete }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Stage 1: Wait for text animation to finish zoom out
    const textAnimDuration = 2000;
    const fadeStartTimeout = setTimeout(() => {
      setFadeOut(true);
    }, textAnimDuration);

    // Stage 2: Wait for backdrop fade transition to complete
    const backdropFadeDuration = 400;
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, textAnimDuration + backdropFadeDuration);

    return () => {
      clearTimeout(fadeStartTimeout);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[200] bg-black flex items-center justify-center transition-opacity duration-300 ease-out ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Inline styles for custom cubic logo animation */}
      <style>{`
        @keyframes logoCinematic {
          0% {
            opacity: 0;
            transform: scale(0.9);
            letter-spacing: 0.4em;
            filter: blur(8px);
          }
          25% {
            opacity: 1;
            transform: scale(1);
            letter-spacing: 0.25em;
            filter: blur(0px);
          }
          70% {
            opacity: 1;
            transform: scale(1.05);
            letter-spacing: 0.25em;
            filter: blur(0px);
          }
          100% {
            opacity: 0;
            transform: scale(1.4);
            letter-spacing: 0.2em;
            filter: blur(4px);
          }
        }
        .cinematic-text {
          animation: logoCinematic 2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* Grid pattern background */}
      <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />

      {/* Glowing neon center accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[#00fee6]/[0.02] rounded-full blur-3xl pointer-events-none" />

      {/* Cinematic Logo Text */}
      <h1 className="cinematic-text text-2xl md:text-4xl tracking-widest text-white font-heading select-none text-glow-cyan text-center uppercase">
        4B React CLI
      </h1>
    </div>
  );
};
