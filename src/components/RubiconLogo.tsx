import React from "react";

interface RubiconLogoProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export function RubiconLogo({ size = 48, className = "", glow = true }: RubiconLogoProps) {
  // Direct CSS drop-shadow filters on the SVG elements avoid bounding box artifacts
  const cyanGlowStyle = glow 
    ? { filter: "drop-shadow(0px 0px 5px #00F2FE) drop-shadow(0px 0px 10px rgba(0, 242, 254, 0.75))" } 
    : undefined;

  const whiteGlowStyle = glow
    ? { filter: "drop-shadow(0px 0px 3px #FFFFFF)" }
    : undefined;

  return (
    <div 
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Background radial glow shadow effect if enabled */}
      {glow && (
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-[#00F2FE] to-[#4FACFE] rounded-full blur-xl opacity-20 animate-pulse"
          style={{ width: size, height: size }}
        />
      )}
      
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          {/* Metallic silver/white gradient for the R body */}
          <linearGradient id="silver-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>
          
          {/* Electric cyan to laser blue gradient for the arrow */}
          <linearGradient id="cyan-arrow-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00F2FE" />
            <stop offset="100%" stopColor="#4FACFE" />
          </linearGradient>

          {/* Mask to cut out clean gaps in the R body */}
          <mask id="r-body-cut">
            {/* White area preserves the R body */}
            <rect x="0" y="0" width="100" height="100" fill="white" />
            
            {/* Black diagonal line cuts the gap for the arrow */}
            <line 
              x1="5" 
              y1="85" 
              x2="85" 
              y2="5" 
              stroke="black" 
              strokeWidth="11" 
              strokeLinecap="round" 
            />
            
            {/* Black vertical line cuts the slot for the needle */}
            <line 
              x1="28" 
              y1="0" 
              x2="28" 
              y2="100" 
              stroke="black" 
              strokeWidth="2.8" 
            />
          </mask>
        </defs>

        {/* Clean, Solid, Sleek Silver 'R' Body with Evenodd Subtraction */}
        <path 
          d="M 24 25 H 54 C 68 25, 68 51, 54 51 H 36 V 85 H 24 Z M 36 35 H 52 C 58 35, 58 41, 52 41 H 36 Z M 36 51 L 58 85 H 72 L 46 51 Z" 
          fill="url(#silver-grad)" 
          fillRule="evenodd"
          mask="url(#r-body-cut)"
        />

        {/* Vertical Tapered Needle Spike - running straight down the stem slot, solid and unbroken */}
        <path 
          d="M 28 2 L 29.2 15 V 85 L 28 98 L 26.8 85 V 15 Z" 
          fill="#FFFFFF" 
          style={whiteGlowStyle}
        />

        {/* Diagonal Arrow shaft: starts at bottom-left, goes up-right at 45 deg */}
        <line 
          x1="12" 
          y1="78" 
          x2="62" 
          y2="28" 
          stroke="url(#cyan-arrow-grad)" 
          strokeWidth="8" 
          strokeLinecap="round"
          style={cyanGlowStyle}
        />
        
        {/* Beautiful, sharp 45-degree arrowhead pointing up-right */}
        <path 
          d="M 52 12 L 84 6 L 78 38 Z" 
          fill="url(#cyan-arrow-grad)"
          style={cyanGlowStyle}
        />
      </svg>
    </div>
  );
}
