import React from "react";

interface RubiconWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showSubtitle?: boolean;
}

export function RubiconWordmark({ className = "", size = "md", showSubtitle = true }: RubiconWordmarkProps) {
  const sizeClasses = {
    sm: "text-lg md:text-xl",
    md: "text-2xl md:text-3xl",
    lg: "text-3xl md:text-5xl",
    xl: "text-4xl md:text-7xl"
  };

  const portalSizes = {
    sm: "w-4 h-5 mx-0.5",
    md: "w-6 h-8 mx-1 md:w-7 md:h-9",
    lg: "w-9 h-12 mx-1.5 md:w-11 md:h-14",
    xl: "w-12 h-16 mx-2 md:w-18 md:h-24"
  };

  const letterSpacing = {
    sm: "tracking-[0.15em]",
    md: "tracking-[0.2em]",
    lg: "tracking-[0.25em]",
    xl: "tracking-[0.3em]"
  };

  const subtitleSpacing = {
    sm: "text-[6px] tracking-[0.2em] mt-0.5",
    md: "text-[9px] tracking-[0.35em] mt-1.5",
    lg: "text-xs tracking-[0.4em] mt-2",
    xl: "text-sm tracking-[0.5em] mt-3"
  };

  // Glow filters on the SVG path prevent clipping while creating a bright core
  const cyanGlowStyle = { filter: "drop-shadow(0px 0px 4px #00F2FE) drop-shadow(0px 0px 10px rgba(0, 242, 254, 0.6))" };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Wordmark row */}
      <div className="flex items-center font-bold text-white uppercase">
        <span className={`${sizeClasses[size]} ${letterSpacing[size]} font-sans font-extrabold`}>
          RUBIC
        </span>
        
        {/* The 3D Tilted Segmented Portal representation of 'O' */}
        <div className={`relative ${portalSizes[size]} flex items-center justify-center`}>
          {/* Subtle blue/cyan backglow */}
          <div 
            className="absolute inset-0 bg-[#00F2FE]/15 rounded-full blur-md opacity-50"
            style={{ 
              transform: "rotate(-12deg) scaleX(0.52)",
              transformOrigin: "center"
            }}
          />
          
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full relative z-10"
            style={{ 
              transform: "rotate(-12deg) scaleX(0.52)",
              transformOrigin: "center"
            }}
          >
            <defs>
              {/* Electric blue/cyan gradient */}
              <linearGradient id="wordmark-portal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00F2FE" />
                <stop offset="100%" stopColor="#4FACFE" />
              </linearGradient>
            </defs>

            {/* Segment 1: Left/Upper 3D arc */}
            <path 
              d="M 72 19 A 38 38 0 0 0 19 72" 
              fill="none" 
              stroke="url(#wordmark-portal-grad)" 
              strokeWidth="14" 
              strokeLinecap="round"
              style={cyanGlowStyle}
            />

            {/* Segment 2: Right/Lower 3D arc */}
            <path 
              d="M 28 81 A 38 38 0 0 0 81 28" 
              fill="none" 
              stroke="url(#wordmark-portal-grad)" 
              strokeWidth="14" 
              strokeLinecap="round"
              style={cyanGlowStyle}
            />

            {/* Glowing neon cut indicators (tiny bright core dots) */}
            <circle 
              cx="77" 
              cy="23" 
              r="4" 
              fill="#FFFFFF" 
              style={{ filter: "drop-shadow(0px 0px 3px #00F2FE)" }}
            />
            <circle 
              cx="23" 
              cy="77" 
              r="4" 
              fill="#FFFFFF" 
              style={{ filter: "drop-shadow(0px 0px 3px #00F2FE)" }}
            />
          </svg>
        </div>

        <span className={`${sizeClasses[size]} ${letterSpacing[size]} font-sans font-extrabold -ml-0.5`}>
          N
        </span>
      </div>

      {/* Subtitle "EL UMBRAL DEL" centered under the wordmark */}
      {showSubtitle && (
        <div className={`font-mono text-slate-400 uppercase text-center font-bold ${subtitleSpacing[size]}`}>
          EL UMBRAL DEL
        </div>
      )}
    </div>
  );
}
