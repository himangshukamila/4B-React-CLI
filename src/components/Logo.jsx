import React from "react";

export const Logo = ({ className = "w-5 h-5 shrink-0" }) => {
  return (
    <svg
      id="Layer_1"
      version="1.1"
      viewBox="0 0 500 500"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
           id="logo-linear-gradient-2"
           x1="110.2"
           y1="209.7"
           x2="238.89999"
           y2="116"
           gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00ced1" />
          <stop offset=".3" stopColor="#02b1cb" />
          <stop offset="1" stopColor="#0969bd" />
          <stop offset="1" stopColor="#0a64bc" />
        </linearGradient>
        <linearGradient
           id="logo-linear-gradient1-9"
           x1="140.60001"
           y1="241.8"
           x2="357.10001"
           y2="241.8"
           gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0a64bc" />
          <stop offset="0" stopColor="#0969bd" />
          <stop offset=".7" stopColor="#02b1cb" />
          <stop offset="1" stopColor="#00ced1" />
        </linearGradient>
        <linearGradient
           id="logo-linear-gradient2-9"
           x1="267.79999"
           y1="218.8"
           x2="267.79999"
           y2="305.79999"
           gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00ced1" />
          <stop offset=".3" stopColor="#03a9c9" />
          <stop offset=".8" stopColor="#0877bf" />
          <stop offset="1" stopColor="#0a64bc" />
        </linearGradient>
      </defs>
      <g transform="translate(578.336,832.80383)">
        <rect
           style={{ fill: "#ffffff", strokeWidth: 0.808181 }}
           id="rect22"
           width="500"
           height="500"
           x="-578.336"
           y="-832.80383"
           ry="250" />
        <g transform="matrix(1.564053,0,0,1.564053,-710.99228,-892.17352)">
          <path
             d="m 140.6,214.1 c -13.9,0 -24.3,-8.9 -23.7,-20.6 0.3,-5.6 3.4,-10.2 8,-14 13.7,-11.4 109.9,-87.3 109.9,-87.3 v 48.1 l -52.2,40.1 -42.1,33.7 z"
             id="path20"
             style={{ fill: "url(#logo-linear-gradient-2)" }} />
          <path
             d="m 286.4,271.1 c 0,0 8,0.1 12.6,-1.3 8.4,-2.6 15.9,-6.6 19,-16.9 0.3,-1 0.6,-2 0.7,-3 1.9,-10.2 -0.7,-23.4 -9.9,-29.4 -8.3,-5.4 -18.7,-6.2 -28.3,-6.4 -11.1,-0.3 -22.3,-0.3 -33.4,-0.4 -21.9,-0.1 -43.8,0 -65.6,0.2 -13.7,0 -27.3,0.2 -41,0.2 l 42.1,-33.7 c 0,0 61.7,-0.3 90.7,0 75.3,0.5 102.8,62.6 70.4,99 -8.1,9.1 -20.8,16.7 -38.7,21.4 -6.9,1.8 -14,2.6 -21.2,2.6 -11.8,-0.1 -34.8,0 -34.8,0 l 37.4,-32.1 z"
             id="path21"
             style={{ fill: "url(#logo-linear-gradient1-9)" }} />
          <polygon
             points="286.4,271.1 249,303.2 249,227.9 286.6,227.9 "
             id="polygon21"
             style={{ fill: "url(#logo-linear-gradient2-9)" }} />
          <polygon
             points="234.9,227.9 234.9,303.3 192.8,271.3 192.9,227.9"
             id="polygon22"
             style={{ fill: "#f72d37" }} />
          <path
             d="m 249.1,92.3 c 0,0 26.6,-0.1 17.4,0 23.1,0.3 46.2,13 56.1,34.3 7.7,16.5 4.8,33.8 -2.6,49.8 0,0.1 -2.2,5.9 -2.3,5.8 0,0 -28.7,-11.3 -28.7,-11.3 0.4,0.2 2.9,-3.5 3.1,-3.8 9.6,-13.7 7.2,-34.1 -7.8,-42.9 -5.3,-3.1 -11.2,-5 -17.2,-6.4 0,0 -0.7,-0.1 -0.7,-0.2"
             id="path22"
             style={{ fill: "#00c68f" }} />
          <polyline
             points="286.4 117.6 286.5 166.1 249 166.1 249.1 92.3"
             id="polyline22"
             style={{ fill: "#11a876" }} />
        </g>
      </g>
    </svg>
  );
};
