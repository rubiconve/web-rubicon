import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Database, 
  Cpu, 
  GitBranch, 
  Workflow, 
  TrendingUp, 
  Terminal, 
  BarChart3, 
  Binary, 
  Layers,
  ChevronRight,
  Activity
} from "lucide-react";
import { Technology } from "../types";

export function EcosystemSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedTech, setSelectedTech] = useState<Technology | null>(null);
  const [activeTab, setActiveTab] = useState<"ALL" | "INFRASTRUCTURE" | "AI_DATA" | "AUTOMATION">("ALL");

  const technologies: Technology[] = [
    {
      id: "python",
      name: "Python",
      category: "INFRASTRUCTURE",
      iconName: "python",
      description: "Lenguaje nuclear para la creación de algoritmos robustos, automatizaciones nativas y conectividad de APIs de alta densidad.",
      specifications: [
        "Desarrollo de microservicios con FastAPI y Django",
        "Scripts de scraping y procesamiento masivo de datos",
        "Integración nativa con SDKs de Inteligencia Artificial"
      ],
      metrics: "Eficiencia de Cómputo: 98.4% // Latencia: <45ms"
    },
    {
      id: "sql",
      name: "SQL & Bases de Datos",
      category: "INFRASTRUCTURE",
      iconName: "sql",
      description: "Modelado relacional y optimización de consultas complejas para la toma de decisiones críticas con latencia cero.",
      specifications: [
        "Diseño de esquemas PostgreSQL y Cloud SQL relacionales",
        "Optimización de queries complejas y tuning de índices",
        "Arquitectura de almacenamiento distribuido y replicación"
      ],
      metrics: "Queries por segundo: 12,500/s // Integridad: 100%"
    },
    {
      id: "prog_adv",
      name: "Programación Avanzada",
      category: "INFRASTRUCTURE",
      iconName: "ts",
      description: "Desarrollo full-stack con TypeScript, Go y Rust, garantizando resiliencia y tipado estricto en flujos corporativos.",
      specifications: [
        "Arquitecturas desacopladas de alto tráfico",
        "Sistemas concurrentes libres de bloqueos",
        "Control de calidad estricto con validaciones robustas"
      ],
      metrics: "SLA de Disponibilidad: 99.99% // Fallos de compilación: 0"
    },
    {
      id: "big_data",
      name: "Big Data Pipelines",
      category: "AI_DATA",
      iconName: "bigdata",
      description: "Canalización e ingesta masiva de registros no estructurados para transformarlos en fuentes únicas de verdad empresarial.",
      specifications: [
        "Flujos ETL automatizados e ingesta por lotes",
        "Data Warehousing seguro para agregaciones históricas",
        "Limpieza y anonimización de datos sensibles"
      ],
      metrics: "Procesamiento: 4.8 TB/día // Precisión ETL: 99.998%"
    },
    {
      id: "machine_learning",
      name: "Machine Learning",
      category: "AI_DATA",
      iconName: "ml",
      description: "Implementación de redes neuronales y algoritmos supervisados para identificar correlaciones ocultas en tu negocio.",
      specifications: [
        "Modelos de regresión avanzada para estimación de ventas",
        "Clasificación automática de perfiles de clientes",
        "Procesamiento de Lenguaje Natural (NLP) para automatizar soporte"
      ],
      metrics: "Exactitud de Modelo: 96.5% // Tiempo de entrenamiento: <2h"
    },
    {
      id: "stats",
      name: "Estadística Aplicada",
      category: "AI_DATA",
      iconName: "stats",
      description: "Fundamentos matemáticos estrictos detrás de cada decisión, evitando falsos positivos y sesgos en tus métricas.",
      specifications: [
        "Diseño y monitoreo de pruebas A/B de conversión",
        "Modelos de correlación lineal y análisis de varianza",
        "Segmentación de cohortes y retención analítica"
      ],
      metrics: "Intervalo de Confianza: 95% // Valor p: <0.01"
    },
    {
      id: "predictive",
      name: "Modelado Predictivo",
      category: "AI_DATA",
      iconName: "predictive",
      description: "Simulación de escenarios económicos y proyecciones de demanda para anticipar movimientos financieros.",
      specifications: [
        "Proyecciones de flujo de caja multimonedas",
        "Detección temprana de fugas de inventario y churn de clientes",
        "Simulaciones de Monte Carlo para análisis de riesgo"
      ],
      metrics: "Reducción de Incertidumbre: 82% // Margen de error: <3.2%"
    },
    {
      id: "n8n",
      name: "n8n (Workflows Autónomos)",
      category: "AUTOMATION",
      iconName: "n8n",
      description: "Orquestación de flujos de trabajo autónomos sin fricciones, conectando CRM, ERP y bases de datos en tiempo real.",
      specifications: [
        "Integración de APIs con n8n auto-hospedado seguro",
        "Disparadores condicionales complejos y webhooks dinámicos",
        "Sistemas de alerta automatizados por Slack y correo electrónico"
      ],
      metrics: "Flujos Automatizados: +150 // Ahorro de horas hombre: 94%"
    }
  ];

  // Selected default technology on first view
  useEffect(() => {
    if (!selectedTech) {
      setSelectedTech(technologies[0]);
    }
  }, []);

  // Handle mouse moves for 3D Parallax effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const filteredTechs = activeTab === "ALL" 
    ? technologies 
    : technologies.filter(t => t.category === activeTab);

  // Helper to map icon string to actual Lucide component
  const renderTechIcon = (name: string, size = 20) => {
    switch (name) {
      case "python": return <Terminal size={size} />;
      case "sql": return <Database size={size} />;
      case "ts": return <Binary size={size} />;
      case "bigdata": return <Layers size={size} />;
      case "ml": return <Cpu size={size} />;
      case "stats": return <BarChart3 size={size} />;
      case "predictive": return <TrendingUp size={size} />;
      case "n8n": return <Workflow size={size} />;
      default: return <GitBranch size={size} />;
    }
  };

  return (
    <section 
      id="ecosistema"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen py-24 md:py-32 px-6 bg-[#0B0F19] overflow-hidden"
    >
      {/* Visual cyber neon laser grid background */}
      <div className="absolute inset-0 pointer-events-none cyber-grid opacity-20" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-between h-full">
        
        {/* Header Block */}
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00F2FE]/20 bg-[#00F2FE]/5 text-[#00F2FE] text-xs font-mono tracking-widest uppercase mb-4">
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              EL ECOSISTEMA
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Nuestra Matriz <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]">Tecnológica</span>
            </h2>
            <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] mt-4" />
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 p-1 bg-slate-950/60 border border-slate-800 rounded-full max-w-max">
            {(["ALL", "INFRASTRUCTURE", "AI_DATA", "AUTOMATION"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-mono tracking-widest transition-all uppercase cursor-pointer ${
                  activeTab === tab 
                    ? "bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-black font-bold" 
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab === "ALL" ? "TODAS" : tab === "INFRASTRUCTURE" ? "INFRA & CÓDIGO" : tab === "AI_DATA" ? "INTELIGENCIA & DATOS" : "AUTOMATIZACIÓN"}
              </button>
            ))}
          </div>
        </div>

        {/* Floating Matrix Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: The Interactive 3D Nodes Matrix */}
          <div className="lg:col-span-7 flex flex-col justify-center min-h-[400px] relative p-6 bg-slate-950/40 border border-slate-900 rounded-3xl overflow-hidden backdrop-blur-sm">
            <div className="absolute top-4 left-4 text-[10px] font-mono text-slate-500">
              AXIS_REACTION: X={mousePos.x.toFixed(2)} | Y={mousePos.y.toFixed(2)}
            </div>
            
            {/* Ambient vector circular graph behind nodes */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 rounded-full border border-dashed border-slate-800/60 animate-[spin_50s_linear_infinite]" />
              <div className="w-56 h-56 rounded-full border border-dotted border-[#00F2FE]/10" />
            </div>

            {/* Floating nodes with responsive 3D parallax offsets */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6 relative z-10 p-4">
              {filteredTechs.map((tech, index) => {
                // Different depths for distinct floating velocities
                const depths = [12, 24, 18, 30, 15, 28, 20, 26];
                const depth = depths[index % depths.length];
                
                // Calculate individual transformation offsets
                const tx = mousePos.x * depth;
                const ty = mousePos.y * depth;
                
                const isSelected = selectedTech?.id === tech.id;

                return (
                  <motion.div
                    key={tech.id}
                    onClick={() => setSelectedTech(tech)}
                    style={{
                      x: tx,
                      y: ty,
                    }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className={`p-5 rounded-2xl border flex flex-col justify-between h-36 cursor-pointer select-none transition-all duration-300 relative overflow-hidden group ${
                      isSelected 
                        ? "bg-gradient-to-br from-slate-900 to-slate-950 border-[#00F2FE] shadow-[0_0_20px_rgba(0,242,254,0.15)]" 
                        : "bg-slate-950/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60"
                    }`}
                  >
                    {/* Top corner category color dot */}
                    <div className={`absolute top-3 right-3 w-2 h-2 rounded-full ${
                      tech.category === "INFRASTRUCTURE" ? "bg-blue-400" : tech.category === "AI_DATA" ? "bg-purple-500" : "bg-emerald-400"
                    }`} />

                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                      isSelected 
                        ? "bg-[#00F2FE]/10 text-[#00F2FE]" 
                        : "bg-slate-900 text-slate-400 group-hover:text-white"
                    }`}>
                      {renderTechIcon(tech.iconName, 22)}
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white tracking-tight">{tech.name}</h4>
                      <span className="text-[9px] font-mono text-slate-500">
                        {tech.category === "INFRASTRUCTURE" ? "INFRAESTRUCTURA" : tech.category === "AI_DATA" ? "INTELIGENCIA" : "AUTÓNOMO"}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Block: Diagnostics detail card */}
          <div className="lg:col-span-5 flex flex-col">
            <AnimatePresence mode="wait">
              {selectedTech && (
                <motion.div
                  key={selectedTech.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="p-8 rounded-3xl bg-slate-950/90 border border-slate-800/80 backdrop-blur-md flex-1 flex flex-col justify-between relative overflow-hidden shadow-2xl"
                >
                  {/* Decorative neon linear flare */}
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F2FE] to-transparent" />
                  
                  <div>
                    {/* Diagnostic code header */}
                    <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
                      <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                        DIAGNOSTICS // {selectedTech.id}_MODULE
                      </span>
                      <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        CORE_OPTIMIZED
                      </span>
                    </div>

                    {/* Main Identity */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#00F2FE]/10 border border-[#00F2FE]/30 flex items-center justify-center text-[#00F2FE]">
                        {renderTechIcon(selectedTech.iconName, 28)}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white tracking-tight">{selectedTech.name}</h3>
                        <span className="text-xs font-mono text-[#00F2FE] tracking-widest uppercase">
                          {selectedTech.category}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {selectedTech.description}
                    </p>

                    {/* Technical Specifications */}
                    <div className="space-y-3 mb-8">
                      <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                        Especificaciones de Implementación
                      </h4>
                      {selectedTech.specifications.map((spec, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-slate-400">
                          <ChevronRight className="w-4 h-4 text-[#00F2FE] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real-time statistics telemetry */}
                  <div className="pt-6 border-t border-slate-900 bg-slate-950/40 p-4 rounded-xl">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">
                      Métricas Operacionales
                    </span>
                    <div className="text-xs font-mono text-[#00F2FE] font-bold">
                      {selectedTech.metrics}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
