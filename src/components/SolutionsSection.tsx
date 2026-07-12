import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileSpreadsheet, 
  Layers3, 
  Coins, 
  Check, 
  ArrowRight, 
  Settings2, 
  Smartphone,
  Play,
  RotateCcw,
  Sparkles,
  Calculator
} from "lucide-react";
import { Solution } from "../types";

export function SolutionsSection() {
  const [selectedSolutionId, setSelectedSolutionId] = useState<string | null>(null);

  // Solutions data structure
  const solutions: Solution[] = [
    {
      id: "pos",
      title: "POS & Facturación Electrónica",
      subtitle: "Control total en el punto de venta.",
      iconName: "pos",
      description: "Infraestructura robusta para la emisión de comprobantes fiscales electrónicos en tiempo real, garantizando cumplimiento impositivo absoluto sin degradar la experiencia de venta.",
      highlights: [
        "Sincronización fuera de línea con reconexión transparente",
        "Firma digital criptográfica integrada",
        "Conectividad directa con agencias tributarias (SAT, DIAN, AFIP, etc.)"
      ],
      architecture: ["Point of Sale (SPA)", "Cryptographic Agent (Golang)", "Secure Database Gateway", "Tax Authority API Proxy"],
      technicalSpecs: "Latencia de Firma: <120ms // Tolerancia a desconexión: 72 horas"
    },
    {
      id: "erp",
      title: "ERP & Inventarios Inteligentes",
      subtitle: "Gestión de recursos sin fricción.",
      iconName: "erp",
      description: "Administración holística de tus recursos físicos e intangibles. Algoritmos de previsión integrados para calcular puntos de re-orden de manera automatizada.",
      highlights: [
        "Predicción inteligente de desabasto basado en estacionalidad",
        "Trazabilidad completa de lotes y números de serie",
        "Consolidación automática de órdenes de compra con proveedores"
      ],
      architecture: ["Inventory Core", "n8n Purchase Dispatcher", "Timeseries Prediction Engine", "Relational Database"],
      technicalSpecs: "Actualización de Stock: Tiempo Real // Automatización de Compras: Algorítmica"
    },
    {
      id: "cashflow",
      title: "Flujos de Caja & Multimonedas",
      subtitle: "Estabilidad financiera global.",
      iconName: "cashflow",
      description: "Monitoreo y predicción de flujos monetarios expuestos a mercados internacionales y volatilidad cambiaria. Coberturas automáticas simuladas.",
      highlights: [
        "Consolidación en tiempo real de cuentas bancarias globales",
        "Análisis de exposición cambiaria e índice de riesgo",
        "Cálculo automatizado de variaciones por diferencia en cambio"
      ],
      architecture: ["Bank API Gateway (Plaid/OpenBanking)", "Treasury Dashboard", "Exchange Mitigation Engine", "Ledger Database"],
      technicalSpecs: "Soporte Cambiario: +120 divisas // Actualización de tasas: Cada 10 min"
    }
  ];

  // Live Interactive Mini-Simulator states
  // POS Simulator states
  const [posItems, setPosItems] = useState([
    { id: 1, name: "Licencia SaaS Enterprise", price: 149.00, count: 1 },
    { id: 2, name: "Dispositivo IoT POS", price: 89.00, count: 0 },
  ]);
  const [invoiceAuthorized, setInvoiceAuthorized] = useState(false);
  const [authorizing, setAuthorizing] = useState(false);

  // ERP Simulator states
  const [erpStock, setErpStock] = useState(15);
  const [erpReorderTriggered, setErpReorderTriggered] = useState(false);

  // Cashflow Simulator states
  const [cashflowAmount, setCashflowAmount] = useState(1000);
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const exchangeRates: Record<string, number> = {
    USD: 1.0,
    EUR: 0.91,
    COP: 4150.0,
    MXN: 17.10
  };

  const handleUpdatePosCount = (id: number, delta: number) => {
    setPosItems(posItems.map(item => {
      if (item.id === id) {
        return { ...item, count: Math.max(0, item.count + delta) };
      }
      return item;
    }));
    setInvoiceAuthorized(false);
  };

  const triggerInvoiceAuthorization = () => {
    setAuthorizing(true);
    setTimeout(() => {
      setAuthorizing(false);
      setInvoiceAuthorized(true);
    }, 1200);
  };

  const resetSimulator = () => {
    setPosItems([
      { id: 1, name: "Licencia SaaS Enterprise", price: 149.00, count: 1 },
      { id: 2, name: "Dispositivo IoT POS", price: 89.00, count: 0 },
    ]);
    setInvoiceAuthorized(false);
    setErpStock(15);
    setErpReorderTriggered(false);
    setCashflowAmount(1000);
  };

  const renderSolutionIcon = (name: string) => {
    switch (name) {
      case "pos": return <Smartphone className="w-8 h-8 text-[#00F2FE]" />;
      case "erp": return <Layers3 className="w-8 h-8 text-[#4FACFE]" />;
      case "cashflow": return <Coins className="w-8 h-8 text-amber-400" />;
      default: return <FileSpreadsheet className="w-8 h-8 text-white" />;
    }
  };

  return (
    <section 
      id="soluciones"
      className="relative min-h-screen py-24 md:py-32 px-6 bg-gradient-to-b from-[#0B0F19] via-[#05070e] to-[#020205] overflow-hidden"
    >
      {/* Background radial spotlights */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-[#00F2FE]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#4FACFE]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        
        {/* Title block */}
        <div className="mb-16 md:mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00F2FE]/20 bg-[#00F2FE]/5 text-[#00F2FE] text-xs font-mono tracking-widest uppercase mb-4">
            <Settings2 className="w-3.5 h-3.5 animate-spin" />
            NUESTRAS SOLUCIONES
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white max-w-3xl mx-auto">
            Arquitectura de Sistemas <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] to-[#4FACFE]">Irreversible</span>
          </h2>
          <p className="text-slate-400 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base">
            Estructuras operacionales diseñadas para empresas que buscan automatización táctica, consistencia tributaria y visibilidad financiera impecable.
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] mt-6 mx-auto" />
        </div>

        {/* Dynamic Solution Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {solutions.map((sol) => {
            const isSelected = selectedSolutionId === sol.id;
            
            return (
              <motion.div
                key={sol.id}
                onClick={() => {
                  setSelectedSolutionId(selectedSolutionId === sol.id ? null : sol.id);
                  resetSimulator();
                }}
                className={`p-8 rounded-3xl bg-slate-950/80 border transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-[420px] cursor-pointer group ${
                  isSelected 
                    ? "border-[#00F2FE] shadow-[0_0_30px_rgba(0,242,254,0.15)] ring-1 ring-[#00F2FE]/50" 
                    : "border-slate-800/80 hover:border-[#00F2FE]/40 hover:shadow-[0_0_20px_rgba(0,242,254,0.1)]"
                }`}
              >
                {/* Decorative neon linear flare on selected */}
                {isSelected && (
                  <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F2FE] to-transparent" />
                )}

                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {renderSolutionIcon(sol.iconName)}
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                      SYSTEM_{sol.id.toUpperCase()}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-[#00F2FE] transition-colors">
                    {sol.title}
                  </h3>
                  
                  <p className="text-sm font-mono text-[#00F2FE] mb-4">
                    {sol.subtitle}
                  </p>

                  <p className="text-slate-400 text-sm leading-relaxed font-sans">
                    {sol.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-900/60 flex items-center justify-between">
                  <span className="text-xs font-mono text-slate-500">
                    {isSelected ? "CONSOLA_ABIERTA" : "VER_ARQUITECTURA"}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-[#00F2FE] group-hover:translate-x-1.5 transition-transform">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Immersive Selected Architecture Drawer & Interactive Live Simulator */}
        <AnimatePresence>
          {selectedSolutionId && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.4 }}
              className="p-8 md:p-12 rounded-3xl bg-slate-950/90 border border-slate-800 backdrop-blur-md overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#00F2FE]/10 to-transparent rounded-bl-full pointer-events-none" />
              
              {/* Inside Grid: Left = Architecture Blocks, Right = Live Simulator */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                
                {/* Left side: Technical Specs */}
                <div className="lg:col-span-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block mb-2">
                      TECHNICAL_SPECIFICATIONS_SHEET
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-6">
                      {solutions.find(s => s.id === selectedSolutionId)?.title}
                    </h3>
                    
                    <div className="space-y-4 mb-8">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                        Arquitectura de Componentes
                      </h4>
                      <div className="flex flex-col gap-2">
                        {solutions.find(s => s.id === selectedSolutionId)?.architecture.map((layer, index) => (
                          <div 
                            key={index}
                            className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-3 font-mono text-xs text-slate-300"
                          >
                            <span className="w-5 h-5 rounded-full bg-[#00F2FE]/10 text-[#00F2FE] flex items-center justify-center font-bold text-[10px]">
                              0{index + 1}
                            </span>
                            <span>{layer}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-900 font-mono text-xs text-slate-500">
                    <div>{solutions.find(s => s.id === selectedSolutionId)?.technicalSpecs}</div>
                  </div>
                </div>

                {/* Right side: Live Functional Playground */}
                <div className="lg:col-span-6 p-6 md:p-8 rounded-2xl bg-black border border-slate-900 flex flex-col justify-between min-h-[350px]">
                  
                  {/* Simulator: POS & Facturación */}
                  {selectedSolutionId === "pos" && (
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Calculator className="w-3.5 h-3.5 text-[#00F2FE]" />
                            Generador de Facturas
                          </span>
                          <span className="text-[10px] font-mono text-emerald-500">DIAN_SERVICE: LIVE</span>
                        </div>

                        {/* Items in basket */}
                        <div className="space-y-3 mb-6">
                          {posItems.map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-slate-900/60 border border-slate-800/60">
                              <div>
                                <h5 className="text-xs text-white font-bold">{item.name}</h5>
                                <span className="text-[10px] font-mono text-slate-400">${item.price.toFixed(2)} USD</span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <button 
                                  onClick={() => handleUpdatePosCount(item.id, -1)}
                                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white text-xs cursor-pointer"
                                >
                                  -
                                </button>
                                <span className="text-xs font-mono text-white w-4 text-center">{item.count}</span>
                                <button 
                                  onClick={() => handleUpdatePosCount(item.id, 1)}
                                  className="w-6 h-6 rounded bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white text-xs cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Total calculation */}
                        <div className="flex justify-between items-center py-2.5 border-t border-slate-900 text-xs font-mono">
                          <span className="text-slate-400">Total Facturado:</span>
                          <span className="text-white font-bold text-base">
                            ${posItems.reduce((acc, it) => acc + (it.price * it.count), 0).toFixed(2)} USD
                          </span>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="pt-4 flex flex-col gap-2">
                        {invoiceAuthorized ? (
                          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-emerald-400 flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <Check className="w-4 h-4 text-emerald-400" />
                              FACTURA ELECTRÓNICA AUTORIZADA
                            </div>
                            <span className="text-[9px] font-mono text-slate-500 leading-tight">
                              UUID: 8F2A-00C9-23AA-F781 // CUFE: c2f489a71de02...
                            </span>
                          </div>
                        ) : (
                          <button
                            onClick={triggerInvoiceAuthorization}
                            disabled={authorizing || posItems.reduce((acc, it) => acc + it.count, 0) === 0}
                            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] hover:opacity-90 font-mono text-xs tracking-widest text-black font-bold disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                          >
                            {authorizing ? (
                              <>
                                <span className="w-3.5 h-3.5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                                AUTORIZANDO...
                              </>
                            ) : (
                              "GENERAR Y AUTORIZAR FACTURA"
                            )}
                          </button>
                        )}
                        <button 
                          onClick={resetSimulator}
                          className="text-[10px] font-mono text-slate-500 hover:text-white flex items-center justify-center gap-1 py-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Reiniciar Simulación
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Simulator: ERP & Inventarios */}
                  {selectedSolutionId === "erp" && (
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Layers3 className="w-3.5 h-3.5 text-[#4FACFE]" />
                            Previsión de Inventarios
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">REORDER_POINT: &lt;10</span>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 mb-6 text-center">
                          <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">
                            NIVEL DE STOCK ACTUAL (SERVIDORES IoT)
                          </span>
                          <div className={`text-4xl font-bold font-mono transition-colors ${erpStock <= 10 ? "text-red-400" : "text-[#00F2FE]"}`}>
                            {erpStock} uds
                          </div>
                        </div>

                        {/* Inventory slider controller */}
                        <div className="space-y-2 mb-6">
                          <div className="flex justify-between text-xs font-mono text-slate-400">
                            <span>Ajustar Stock:</span>
                            <span>{erpStock <= 10 ? "⚠️ Stock Crítico" : "✅ Stock Seguro"}</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="50" 
                            value={erpStock}
                            onChange={(e) => {
                              const val = parseInt(e.target.value);
                              setErpStock(val);
                              if (val <= 10) {
                                setErpReorderTriggered(true);
                              } else {
                                setErpReorderTriggered(false);
                              }
                            }}
                            className="w-full accent-[#4FACFE] bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>

                      {/* Automation output message */}
                      <div className="pt-4 flex flex-col gap-2">
                        {erpReorderTriggered ? (
                          <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 text-red-400 flex flex-col gap-1.5">
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <Sparkles className="w-4 h-4 text-red-400 animate-pulse" />
                              DISPARO DE ORDEN DE RE-COMPRA (n8n)
                            </div>
                            <span className="text-[9px] font-mono text-slate-500 leading-tight">
                              Webhook enviado a Proveedor Core. Orden de compra #PO-9921 generada automáticamente por bajo stock.
                            </span>
                          </div>
                        ) : (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 text-slate-400 text-xs text-center">
                            Ajusta el nivel de stock por debajo de <span className="text-[#4FACFE] font-bold">10 unidades</span> para ver el flujo automático de reabastecimiento en tiempo real.
                          </div>
                        )}
                        <button 
                          onClick={resetSimulator}
                          className="text-[10px] font-mono text-slate-500 hover:text-white flex items-center justify-center gap-1 py-1"
                        >
                          <RotateCcw className="w-3 h-3" /> Reiniciar Simulación
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Simulator: Flujos de caja */}
                  {selectedSolutionId === "cashflow" && (
                    <div className="flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                            <Coins className="w-3.5 h-3.5 text-amber-400" />
                            Mitigador Cambiario Multidivisa
                          </span>
                          <span className="text-[10px] font-mono text-amber-400">EXCHANGE: OK</span>
                        </div>

                        {/* Amount inputs */}
                        <div className="space-y-4 mb-6">
                          <div>
                            <label className="text-[10px] font-mono text-slate-500 uppercase block mb-1.5">Monto de exposición (USD)</label>
                            <input 
                              type="number"
                              value={cashflowAmount}
                              onChange={(e) => setCashflowAmount(Math.max(0, parseFloat(e.target.value) || 0))}
                              className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-white font-mono text-sm focus:outline-none focus:border-[#00F2FE]"
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-2">
                            {(["EUR", "COP", "MXN"] as const).map(curr => (
                              <button
                                key={curr}
                                onClick={() => setSelectedCurrency(curr)}
                                className={`py-2 rounded-lg border font-mono text-xs cursor-pointer ${
                                  selectedCurrency === curr 
                                    ? "bg-amber-400/10 border-amber-400 text-amber-300" 
                                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                                }`}
                              >
                                {curr}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Calculation report */}
                        <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 text-xs space-y-2">
                          <div className="flex justify-between font-mono">
                            <span className="text-slate-400">Conversión Directa:</span>
                            <span className="text-white font-bold">
                              {(cashflowAmount * exchangeRates[selectedCurrency]).toLocaleString(undefined, {
                                style: "currency",
                                currency: selectedCurrency
                              })}
                            </span>
                          </div>
                          <div className="flex justify-between font-mono text-emerald-400">
                            <span>Sistemas de Cobertura Rubicón:</span>
                            <span>Asegurado a tasa fija</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4">
                        <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800 text-[10px] font-mono text-slate-500 leading-relaxed">
                          // ALERTA COBERTURA: Exposición de {cashflowAmount.toLocaleString()} USD mitigada automáticamente mediante derivados de tesorería y arbitraje algorítmico adaptativo.
                        </div>
                        <button 
                          onClick={resetSimulator}
                          className="text-[10px] font-mono text-slate-500 hover:text-white flex items-center justify-center gap-1 py-2.5 mt-2"
                        >
                          <RotateCcw className="w-3 h-3" /> Reiniciar Simulación
                        </button>
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
