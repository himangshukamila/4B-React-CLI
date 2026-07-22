import React from "react";

export const Logo = ({ className = "w-6 h-6 shrink-0" }) => {
  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
    >
      <defs>
        <linearGradient id="zenith-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00fee6" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>

        <linearGradient id="zenith-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d2bbff" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#00fee6" />
        </linearGradient>

        <linearGradient id="zenith-grad-glow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00fee6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#d2bbff" stopOpacity="0.2" />
        </linearGradient>

        <filter id="zenith-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Rounded Container Outer Ring */}
      <rect
        x="25"
        y="25"
        width="450"
        height="450"
        rx="120"
        fill="#09090b"
        stroke="url(#zenith-grad-1)"
        strokeWidth="12"
        strokeOpacity="0.5"
      />

      {/* Zenith Peak Background Accent Diamond */}
      <path
        d="M 120,250 L 250,120 L 380,250 L 250,380 Z"
        stroke="url(#zenith-grad-glow)"
        strokeWidth="3"
        strokeDasharray="8 8"
        opacity="0.3"
      />

      {/* Zenith 'Z' Emblem Main Geometry */}
      <g filter="url(#zenith-glow)">
        {/* Top Horizontal Blade */}
        <path
          d="M 120 140 L 380 140 L 320 200 L 170 200 Z"
          fill="url(#zenith-grad-1)"
        />

        {/* Diagonal Core Spire */}
        <path
          d="M 380 140 L 170 360 L 120 360 L 320 200 Z"
          fill="url(#zenith-grad-2)"
        />

        {/* Bottom Horizontal Base */}
        <path
          d="M 120 360 L 380 360 L 330 300 L 180 300 Z"
          fill="url(#zenith-grad-1)"
        />

        {/* Zenith Peak Star Emblem */}
        <polygon
          points="390,110 404,125 390,140 376,125"
          fill="#00fee6"
        />
      </g>
    </svg>
  );
};

export default Logo;
