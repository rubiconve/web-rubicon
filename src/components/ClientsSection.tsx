import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Activity, ArrowUpRight } from "lucide-react";

export function ClientsSection() {
  // Active Clients (Working currently)
  const activeClients = [
    {
      id: "bait",
      name: "BAIT",
      tagline: "Sincronización Logística LATAM",
      description: "Optimización de la cadena de frío y distribución a gran escala con Inteligencia Artificial predictiva de Rubicón.",
      metric: "+34% Eficiencia",
      logo: (
        <svg viewBox="0 0 100 100" className="w-12 h-12 rounded-xl">
          <rect width="100" height="100" rx="20" fill="#1436A9" />
          {/* Cloud bite in top right */}
          <path d="M 68,-5 C 68,12 82,25 102,22 L 102,-5 Z" fill="#FFFFFF" />
          {/* Text "bait" lowercase in modern geometric sans-serif */}
          <text 
            x="48" 
            y="65" 
            fill="#FFFFFF" 
            fontFamily="'Inter', 'Century Gothic', sans-serif" 
            fontWeight="900" 
            fontSize="32" 
            textAlign="center"
            textAnchor="middle" 
            letterSpacing="-1.5"
          >
            bait
          </text>
        </svg>
      )
    },
    {
      id: "ccsmeat",
      name: "CCS MEAT CO.",
      tagline: "Automatización Industrial",
      description: "Control de inventarios y trazabilidad de lotes protegiendo los canales corporativos de distribución nacional.",
      metric: "99.9% Precisión",
      logo: (
        <svg viewBox="0 0 120 120" className="w-12 h-12">
          {/* Circular black badge matching CCS Meat Co logo */}
          <circle cx="60" cy="60" r="58" fill="#111111" />
          <circle cx="60" cy="60" r="53" stroke="#FFFFFF" strokeWidth="1" fill="none" opacity="0.85" />
          <circle cx="60" cy="60" r="50" stroke="#FFFFFF" strokeWidth="0.5" fill="none" opacity="0.4" />
          
          {/* Spatula (crossed) */}
          <g transform="translate(60, 40) rotate(-45) translate(-15, -15)">
            <rect x="8" y="0" width="14" height="16" rx="2" fill="#FFFFFF" />
            {/* Slots in spatula */}
            <rect x="11" y="3" width="1.5" height="10" fill="#111" />
            <rect x="14" y="3" width="1.5" height="10" fill="#111" />
            <rect x="17" y="3" width="1.5" height="10" fill="#111" />
            {/* Neck & Handle */}
            <path d="M 13,16 L 14,24 L 16,24 L 17,16 Z" fill="#FFFFFF" />
            <rect x="13.5" y="24" width="3" height="16" rx="1" fill="#FFFFFF" />
          </g>
          
          {/* Fork (crossed) */}
          <g transform="translate(60, 40) rotate(45) translate(-15, -15)">
            <path d="M 9,4 L 10,18 L 20,18 L 21,4 L 19,4 L 18,14 L 16,14 L 15,4 L 13,4 L 12,14 L 11,14 L 10,4 Z" fill="#FFFFFF" />
            {/* Neck & Handle */}
            <path d="M 13.5,18 L 14,24 L 16,24 L 16.5,18 Z" fill="#FFFFFF" />
            <rect x="13.5" y="24" width="3" height="16" rx="1" fill="#FFFFFF" />
          </g>

          {/* Est 2019 */}
          <text x="32" y="42" fill="#FFFFFF" fontSize="5.5" fontFamily="monospace" opacity="0.7" textAnchor="middle">est.</text>
          <text x="88" y="42" fill="#FFFFFF" fontSize="5.5" fontFamily="monospace" opacity="0.7" textAnchor="middle">2019</text>

          {/* CCS MEAT CO. */}
          <text 
            x="60" 
            y="74" 
            fill="#FFFFFF" 
            fontSize="11.5" 
            fontFamily="'Impact', 'Arial Black', sans-serif" 
            fontWeight="900" 
            textAnchor="middle" 
            letterSpacing="0.5"
          >
            CCS MEAT CO.
          </text>
          
          {/* Three red stars & lines below */}
          <line x1="26" y1="83" x2="44" y2="83" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.5" />
          <g transform="translate(50, 83) scale(0.7)">
            <path d="M 0,-3 L 1,-1 L 3,-1 L 1.5,0.5 L 2,2.5 L 0,1.5 L -2,2.5 L -1.5,0.5 L -3,-1 L -1,-1 Z" fill="#EF4444" />
          </g>
          <g transform="translate(60, 83) scale(0.7)">
            <path d="M 0,-3 L 1,-1 L 3,-1 L 1.5,0.5 L 2,2.5 L 0,1.5 L -2,2.5 L -1.5,0.5 L -3,-1 L -1,-1 Z" fill="#EF4444" />
          </g>
          <g transform="translate(70, 83) scale(0.7)">
            <path d="M 0,-3 L 1,-1 L 3,-1 L 1.5,0.5 L 2,2.5 L 0,1.5 L -2,2.5 L -1.5,0.5 L -3,-1 L -1,-1 Z" fill="#EF4444" />
          </g>
          <line x1="76" y1="83" x2="94" y2="83" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.5" />
        </svg>
      )
    }
  ];

  // Upcoming Commercial / Retail Clients (Coming Soon)
  const upcomingRetail = [
    {
      name: "BURGER KING",
      badge: "COMING SOON",
      badgeColor: "bg-amber-500/10 border-amber-500/30 text-amber-400",
      logo: (
        <svg viewBox="0 0 100 100" className="w-10 h-10">
          {/* Blue enclosing crescent of the BK logo */}
          <path d="M 18,24 C 0,42 10,80 48,84 C 72,85 85,72 86,60 C 86,70 72,78 48,76 C 18,74 10,45 24,28 C 26,26 22,25 18,24 Z" fill="#1D4ED8" />
          {/* Two golden-orange hamburger buns */}
          <path d="M 26,45 C 26,30 74,30 74,45 Z" fill="#F59E0B" />
          <path d="M 26,55 C 26,70 74,70 74,55 Z" fill="#D97706" />
          {/* Slanted bold red text BURGER KING */}
          <g transform="rotate(-11 50 50)">
            <text x="50" y="46" fill="#EF4444" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="9" textAnchor="middle" letterSpacing="-0.3">BURGER</text>
            <text x="50" y="55" fill="#EF4444" fontFamily="'Arial Black', sans-serif" fontWeight="900" fontSize="9" textAnchor="middle" letterSpacing="-0.3">KING</text>
          </g>
        </svg>
      )
    },
    {
      name: "FORUM",
      badge: "PRÓXIMAMENTE",
      badgeColor: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
      logo: (
        <svg viewBox="0 0 100 100" className="w-10 h-10 rounded-xl">
          {/* Dark blue container background matching Forum Supermayorista logo */}
          <rect width="100" height="100" rx="18" fill="#002D54" />
          {/* Crimson circle with hole (O) */}
          <circle cx="50" cy="42" r="21" fill="#E11D48" />
          <circle cx="50" cy="42" r="9" fill="#002D54" />
          {/* Orange-yellow smile curve beneath it */}
          <path d="M 22,58 C 30,73 70,73 78,58 C 70,66 30,66 22,58 Z" fill="#F97316" />
        </svg>
      )
    }
  ];

  // Upcoming Banking / FinTech Clients in Venezuela (Coming Soon)
  const upcomingBanks = [
    {
      name: "BANCO PLAZA",
      badge: "PRÓXIMO NÚCLEO",
      logo: (
        <svg viewBox="0 0 150 100" className="w-12 h-10 rounded-lg">
          <rect width="150" height="100" rx="12" fill="#000000" />
          {/* Serif Banco Plaza Text */}
          <text 
            x="75" 
            y="35" 
            fill="#FFFFFF" 
            fontFamily="'Times New Roman', Times, serif" 
            fontWeight="bold" 
            fontSize="13.5" 
            textAnchor="middle" 
            letterSpacing="0.8"
          >
            BANCO PLAZA
          </text>
          
          {/* Logo Ribbon/Line elements exactly like Banco Plaza logo */}
          <path d="M 28,52 L 56,52 L 51,59 L 33,59 Z" fill="#FFFFFF" opacity="0.9" />
          <path d="M 53,55 L 97,55 L 97,61 L 53,61 Z" fill="#FFFFFF" opacity="0.8" />
          <path d="M 94,52 L 122,52 L 117,59 L 99,59 Z" fill="#FFFFFF" opacity="0.9" />
          
          {/* Cursive text "Tú cuentas" */}
          <text 
            x="105" 
            y="81" 
            fill="#FFFFFF" 
            fontFamily="'Brush Script MT', cursive, sans-serif" 
            fontStyle="italic" 
            fontSize="12.5" 
            textAnchor="middle"
          >
            Tú cuentas
          </text>
        </svg>
      )
    },
    {
      name: "FIVENCA",
      badge: "CASA DE BOLSA",
      logo: (
        <svg viewBox="0 0 150 60" className="w-12 h-10 rounded-lg bg-slate-950 p-1 border border-slate-900">
          {/* Diagonal Fivenca ribbon bars */}
          <g transform="translate(14, 8)">
            <path d="M 5,2 L 25,2 L 18,10 L -2,10 Z" fill="#0A4275" />
            <path d="M 0,13 L 20,13 L 13,21 L -7,21 Z" fill="#105C94" />
            <path d="M -5,24 L 15,24 L 8,32 L -12,32 Z" fill="#1E85A8" />
            <path d="M -10,35 L 10,35 L 3,43 L -17,43 Z" fill="#29A6C2" />
          </g>
          {/* Sleek Fivenca typography */}
          <text 
            x="80" 
            y="26" 
            fill="#FFFFFF" 
            fontFamily="'Inter', sans-serif" 
            fontWeight="300" 
            fontSize="15" 
            letterSpacing="1"
          >
            FIVENCA
          </text>
          <text 
            x="80" 
            y="40" 
            fill="#94A3B8" 
            fontFamily="'Inter', sans-serif" 
            fontWeight="500" 
            fontSize="5.8" 
            letterSpacing="2.2"
          >
            CASA DE BOLSA
          </text>
        </svg>
      )
    }
  ];

  return (
    <section 
      id="clientes"
      className="relative py-28 md:py-36 bg-black border-y border-slate-900/60 overflow-hidden"
    >
      {/* Background soft circular glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#00F2FE]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-[300px] h-[300px] bg-red-500/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left md:flex md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-[0.3em] block mb-3">
              ECOSISTEMA DE IMPACTO REAL
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
              Clientes que ya cruzaron el portal
            </h2>
            <p className="text-slate-400 font-sans mt-3 text-sm md:text-base leading-relaxed">
              Nuestros clientes activos con los que ya nos encontramos operando integraciones cognitivas definitivas.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex items-center justify-center gap-2 font-mono text-[10px] text-emerald-400 bg-emerald-500/5 border border-emerald-500/20 px-3.5 py-1.5 rounded-full">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            SISTEMAS OPERATIVOS EN VIVO
          </div>
        </div>

        {/* 1. ACTIVE CLIENTS CARDS (GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {activeClients.map((client) => (
            <div 
              key={client.id}
              className="group relative p-8 rounded-3xl bg-slate-950/70 border border-slate-900/80 hover:border-[#00F2FE]/30 transition-all duration-300 backdrop-blur-sm overflow-hidden"
            >
              {/* Corner accent glow */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#00F2FE]/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-black border border-slate-900 flex items-center justify-center transition-all group-hover:border-[#00F2FE]/20 group-hover:bg-[#00F2FE]/5">
                    {client.logo}
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-bold text-white tracking-wide">
                      {client.name}
                    </h3>
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block mt-0.5">
                      {client.tagline}
                    </span>
                  </div>
                </div>
                
                {/* Metric Badge */}
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#00F2FE]/10 border border-[#00F2FE]/30 text-[#00F2FE]">
                  {client.metric}
                </span>
              </div>

              <p className="text-slate-400 font-sans text-sm leading-relaxed mb-6">
                {client.description}
              </p>

              <div className="pt-4 border-t border-slate-900/60 flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  SISTEMAS_ACTIVOS
                </span>
                <span className="text-slate-400 group-hover:text-white transition-colors flex items-center gap-1">
                  Ver especificaciones <ArrowUpRight className="w-3 h-3 text-[#00F2FE]" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 2. UPCOMING COMMERCIAL INTEGRATIONS (COMING SOON) */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-8">
            <span className="h-[1px] w-8 bg-slate-800" />
            <h3 className="font-mono text-xs text-slate-500 uppercase tracking-[0.25em]">
              Sincronizaciones y Establecimientos en Curso (Coming Soon)
            </h3>
            <span className="h-[1px] flex-1 bg-slate-900/60" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {upcomingRetail.map((retail, idx) => (
              <div 
                key={idx}
                className="group relative p-6 rounded-2xl bg-slate-950/40 border border-slate-900/60 hover:border-slate-800 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-black border border-slate-900/80 flex items-center justify-center">
                    {retail.logo}
                  </div>
                  {/* Small badge */}
                  <span className={`px-2 py-0.5 rounded-full text-[8px] font-mono font-bold border ${retail.badgeColor}`}>
                    {retail.badge}
                  </span>
                </div>

                <div>
                  <h4 className="font-sans text-sm font-bold text-slate-300 group-hover:text-white transition-colors tracking-wider">
                    {retail.name}
                  </h4>
                  <span className="font-mono text-[9px] text-slate-500 block mt-1 tracking-widest uppercase">
                    Fase: Migración_Flujo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. PROXIMAS INTEGRACIONES FINANCIERAS (VENEZUELAN BANKS / FINANCIAL CORES) */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <span className="h-[1px] w-8 bg-slate-800" />
            <h3 className="font-mono text-xs text-slate-500 uppercase tracking-[0.25em]">
              Próximas Integraciones Financieras (Venezuela Tech-Banking)
            </h3>
            <span className="h-[1px] flex-1 bg-slate-900/60" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
            {upcomingBanks.map((bank, idx) => (
              <div 
                key={idx}
                className="group relative p-5 rounded-2xl bg-slate-950/30 border border-slate-900/50 hover:border-slate-800 transition-all duration-300 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 flex items-center justify-center">
                    {bank.logo}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-slate-400 group-hover:text-white transition-colors tracking-wide">
                      {bank.name}
                    </h4>
                    <span className="font-mono text-[8px] text-slate-500 tracking-wider block mt-0.5">
                      Próxima Migración // Core
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-block px-2 py-0.5 rounded-full text-[8px] font-mono font-semibold bg-blue-500/5 border border-blue-500/15 text-[#4FACFE]">
                    {bank.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
