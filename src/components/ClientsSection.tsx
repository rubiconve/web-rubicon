import React from "react";
import { Cpu, Globe, KeyRound, Sparkles, Compass, Gauge, Hexagon, ShieldAlert } from "lucide-react";

export function ClientsSection() {
  // Fictitious enterprise logos with minimalist vector layout
  const clientLogos = [
    { name: "NEXUS CORP", icon: <Hexagon className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "VORTEX ENG", icon: <Gauge className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "AETHER GLB", icon: <Globe className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "KRONOS FIN", icon: <KeyRound className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "HELIOS SAAS", icon: <Compass className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "NESTED AI", icon: <Cpu className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
    { name: "QUANTUM LOGIC", icon: <Sparkles className="w-5 h-5 text-slate-400 group-hover:text-[#00F2FE]" /> },
  ];

  // Double the list to ensure infinite wrapping looks seamless
  const duplicatedLogos = [...clientLogos, ...clientLogos, ...clientLogos];

  return (
    <section 
      id="clientes"
      className="relative py-20 bg-black border-y border-slate-900/60 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <span className="text-xs font-mono text-slate-500 uppercase tracking-[0.3em] block mb-2">
          CLIENTES QUE YA CRUZARON LA LÍNEA
        </span>
        <div className="h-[1px] w-12 bg-slate-800 mx-auto" />
      </div>

      {/* Infinite horizontal ticker container */}
      <div className="relative w-full flex overflow-x-hidden pointer-events-none md:pointer-events-auto">
        
        {/* Left and Right blur shadows to fade logos on edges */}
        <div className="absolute top-0 left-0 w-24 md:w-48 h-full bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-24 md:w-48 h-full bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Sliding row of logos */}
        <div className="flex gap-12 md:gap-24 items-center whitespace-nowrap animate-ticker py-4 hover:[animation-play-state:paused]">
          {duplicatedLogos.map((client, index) => (
            <div 
              key={index}
              className="inline-flex items-center gap-3.5 group cursor-pointer transition-all duration-300"
            >
              {/* Minimalist vector representation */}
              <div className="w-10 h-10 rounded-lg bg-slate-950/80 border border-slate-900 flex items-center justify-center transition-all group-hover:border-[#00F2FE]/30 group-hover:bg-[#00F2FE]/5">
                {client.icon}
              </div>
              <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-slate-400 group-hover:text-white transition-colors">
                {client.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
