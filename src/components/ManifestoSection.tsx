import React from "react";
import { motion } from "motion/react";
import { ShieldCheck, Target, Eye, FlameKindling } from "lucide-react";

export function ManifestoSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section 
      id="manifiesto" 
      className="relative min-h-screen py-24 md:py-32 px-6 flex flex-col justify-center overflow-hidden bg-gradient-to-b from-[#020205] via-[#05070e] to-[#0b0f19]"
    >
      {/* Background decoration: floating particles and code lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-10 text-[10px] font-mono text-[#00F2FE] tracking-widest leading-relaxed select-none">
          {`01001111 01010101 01010100 <br/>
          const rubiconCore = true; <br/>
          function crossBoundary() { <br/>
            state.reversed = false; <br/>
            return "SUCCESS"; <br/>
          }`}
        </div>
        <div className="absolute bottom-1/4 right-10 text-[10px] font-mono text-[#4FACFE] tracking-widest leading-relaxed select-none text-right">
          {`SYSTEM_DECISION_MATRIX: OK <br/>
          INITIATING_SAAS_ENGINE_V2 <br/>
          THRESHOLD_STATUS: IRREVERSIBLE_SUCCESS <br/>
          import { aiEngine } from '@rubicon/core'`}
        </div>
        
        {/* Subtle grid elements */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="mb-16 md:mb-24 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00F2FE]/20 bg-[#00F2FE]/5 text-[#00F2FE] text-xs font-mono tracking-widest uppercase mb-4">
            <FlameKindling className="w-3.5 h-3.5 animate-pulse" />
            EL MANIFIESTO
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Gobierno Corporativo <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]">&amp; Visión Estratégica</span>
          </h2>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] mt-4" />
        </div>

        {/* Quiénes Somos / Main Manifesto Hero */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start mb-20"
        >
          <motion.div 
            variants={itemVariants}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-md relative overflow-hidden group hover:border-[#00F2FE]/30 transition-all duration-300">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#00F2FE] to-[#4FACFE]" />
              <div className="w-12 h-12 rounded-lg bg-[#00F2FE]/10 flex items-center justify-center text-[#00F2FE] mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">Quiénes Somos</h3>
              <p className="text-slate-300 font-sans leading-relaxed text-sm md:text-base">
                Fundada con la premisa de que la tecnología no debe ser un accesorio, sino el núcleo de la estrategia empresarial. En <span className="text-[#00F2FE] font-bold">Rubicón</span>, transformamos la complejidad técnica en ventaja competitiva irreversible.
              </p>
              <div className="mt-6 text-xs font-mono text-slate-500">
                // CRITICAL_ASSET // STABLE_FOUNDATION
              </div>
            </div>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="lg:col-span-7 space-y-6 md:space-y-8"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              Diseñamos la estructura digital para marcas que no admiten mediocridad ni retroceso.
            </h3>
            <p className="text-slate-400 font-sans text-sm md:text-base leading-relaxed">
              En el mundo corporativo contemporáneo, el letargo digital es letal. No somos simples consultores de software; nos convertimos en el engranaje tecnológico central de tu organización. Cuando cruzas el Rubicón, dejas atrás los sistemas obsoletos y entras en una era de automatización autogestionada, SaaS integrado y predictibilidad financiera absoluta.
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-800/60 pt-6 font-mono text-xs text-slate-500">
              <div>
                <span className="text-[#00F2FE]">01.</span> EFICIENCIA INMEDIATA
              </div>
              <div>
                <span className="text-[#4FACFE]">02.</span> MODELADO PREDICTIVO
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Misión and Visión Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {/* Misión Card */}
          <motion.div 
            variants={itemVariants}
            className="group relative p-8 rounded-2xl bg-gradient-to-b from-slate-900/50 to-slate-950/80 border border-slate-800/60 hover:border-[#00F2FE]/40 transition-all duration-300 backdrop-blur-md overflow-hidden"
          >
            {/* Top-right tech corner glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#00F2FE]/10 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="w-12 h-12 rounded-lg bg-[#00F2FE]/10 flex items-center justify-center text-[#00F2FE] mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            
            <h4 className="text-xl font-bold text-white mb-4 group-hover:text-[#00F2FE] transition-colors">
              Nuestra Misión
            </h4>
            
            <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
              Impulsar a las empresas hacia el futuro mediante soluciones SaaS disruptivas, automatización inteligente y analítica avanzada, convirtiéndonos en su aliado tecnológico definitivo.
            </p>
            
            <div className="h-1 w-12 bg-[#00F2FE] mt-8 group-hover:w-full transition-all duration-500" />
          </motion.div>

          {/* Visión Card */}
          <motion.div 
            variants={itemVariants}
            className="group relative p-8 rounded-2xl bg-gradient-to-b from-slate-900/50 to-slate-950/80 border border-slate-800/60 hover:border-[#4FACFE]/40 transition-all duration-300 backdrop-blur-md overflow-hidden"
          >
            {/* Top-right tech corner glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#4FACFE]/10 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="w-12 h-12 rounded-lg bg-[#4FACFE]/10 flex items-center justify-center text-[#4FACFE] mb-6 group-hover:scale-110 transition-transform">
              <Eye className="w-6 h-6" />
            </div>
            
            <h4 className="text-xl font-bold text-white mb-4 group-hover:text-[#4FACFE] transition-colors">
              Nuestra Visión
            </h4>
            
            <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
              Ser el estándar global de transformación digital, donde cruzar hacia Rubicón sea el sinónimo universal de eficiencia, innovación and liderazgo incontestable en el mercado.
            </p>
            
            <div className="h-1 w-12 bg-[#4FACFE] mt-8 group-hover:w-full transition-all duration-500" />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
