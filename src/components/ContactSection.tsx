import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Briefcase, User, Send, CheckCircle2, ShieldCheck, Database, FileText } from "lucide-react";
import { Inquiry } from "../types";

interface ContactSectionProps {
  onNewInquiry: (inquiry: Inquiry) => void;
  onToggleDashboard: () => void;
  dashboardActive: boolean;
  totalInquiries: number;
}

export function ContactSection({ onNewInquiry, onToggleDashboard, dashboardActive, totalInquiries }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  
  // Submission & loading states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitPhase, setSubmitPhase] = useState("");
  const [success, setSuccess] = useState(false);
  const [generatedKey, setGeneratedKey] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !company || !email) return;

    setIsSubmitting(true);
    setSuccess(false);

    // Simulate high-tech transmission phases
    const phases = [
      "ESTABLECIENDO ENLACE SEGURO...",
      "CODIFICANDO DATOS CORPORATIVOS...",
      "TRANSMITIENDO COORDENADAS AL PORTAL...",
      "CONEXIÓN CRIPTOGRÁFICA ESTABLECIDA..."
    ];

    let phaseIndex = 0;
    setSubmitPhase(phases[0]);

    const interval = setInterval(() => {
      phaseIndex++;
      if (phaseIndex < phases.length) {
        setSubmitPhase(phases[phaseIndex]);
      } else {
        clearInterval(interval);
        
        // Generate high-tech access token
        const randomHex = Array.from({ length: 16 }, () => 
          Math.floor(Math.random() * 16).toString(16)
        ).join("").toUpperCase();
        
        const newKey = `RBC-${randomHex.substring(0, 4)}-${randomHex.substring(4, 8)}-${randomHex.substring(8, 12)}`;
        setGeneratedKey(newKey);

        const newInquiry: Inquiry = {
          id: randomHex,
          name,
          company,
          email,
          timestamp: new Date().toLocaleString("es-ES", { hour12: false }),
          status: "TRANSMITIDO"
        };

        // Persist inquiry in storage
        const existing = localStorage.getItem("rubicon_inquiries");
        const list = existing ? JSON.parse(existing) : [];
        list.push(newInquiry);
        localStorage.setItem("rubicon_inquiries", JSON.stringify(list));

        // Call parent hooks
        onNewInquiry(newInquiry);

        // Success phase
        setIsSubmitting(false);
        setSuccess(true);
        setName("");
        setCompany("");
        setEmail("");
      }
    }, 850);
  };

  return (
    <section 
      id="contacto"
      className="relative min-h-screen py-24 md:py-32 px-6 bg-gradient-to-b from-[#020205] to-black flex flex-col justify-center overflow-hidden"
    >
      {/* Laser spotlight beam directing focus to the center card */}
      <div className="absolute top-0 inset-x-0 flex justify-center pointer-events-none">
        <div className="w-[1px] h-[500px] bg-gradient-to-b from-[#00F2FE] via-[#4FACFE]/50 to-transparent shadow-[0_0_20px_#00F2FE] opacity-40" />
        <div className="absolute top-0 w-[150px] h-[450px] bg-gradient-to-b from-[#00F2FE]/10 to-transparent blur-xl opacity-30" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto">
        
        {/* Header Title Block */}
        <div className="mb-12 md:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-mono tracking-widest uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5 animate-pulse" />
            EL PUNTO DE NO RETORNO
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Toma la Decisión
          </h2>
          <p className="text-slate-400 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base leading-relaxed">
            ¿Estás listo para hacer a tu empresa competitiva, eficiente e invencible? Cruza el umbral tecnológico definitivo.
          </p>
          <div className="h-[2px] w-24 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] mt-6 mx-auto" />
        </div>

        {/* Dynamic content cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Main Booking Form / Success Ticket */}
          <div className="md:col-span-8 p-8 md:p-10 rounded-3xl bg-slate-950/80 border border-slate-900 shadow-2xl backdrop-blur-md relative overflow-hidden">
            
            {/* Top linear glow */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00F2FE] to-transparent" />

            <AnimatePresence mode="wait">
              {isSubmitting ? (
                /* Processing secure uplink */
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 flex flex-col items-center justify-center text-center font-mono"
                >
                  <div className="relative w-20 h-20 mb-8">
                    <div className="absolute inset-0 rounded-full border-4 border-[#00F2FE]/10" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-[#00F2FE] border-r-[#4FACFE] animate-spin" />
                  </div>
                  <span className="text-xs text-slate-500 uppercase tracking-widest block mb-2">
                    UPLINK_STATUS: TRANSMITTING
                  </span>
                  <div className="text-sm text-white font-bold tracking-wider animate-pulse">
                    {submitPhase}
                  </div>
                </motion.div>
              ) : success ? (
                /* Success booking receipt */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">Transmisión Completada</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto mb-8 font-sans">
                    Tu solicitud de asesoría estratégica ha sido codificada y guardada exitosamente. Tu enlace con el umbral está asegurado.
                  </p>

                  {/* Cryptographic Key Ticket */}
                  <div className="p-6 rounded-2xl bg-black border border-slate-900 max-w-md mx-auto mb-8 text-left font-mono">
                    <div className="flex justify-between text-[10px] text-slate-500 mb-4 pb-2 border-b border-slate-900">
                      <span>SECURE_RECEIPT_V1</span>
                      <span>RUBICON_SYSTEM</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">IDENTIDAD:</span>
                        <span className="text-white font-bold">CLIENT_ESTABLISHED</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">CÓDIGO DE ACCESO:</span>
                        <span className="text-[#00F2FE] font-black">{generatedKey}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2 rounded-full border border-slate-800 text-xs font-mono text-slate-400 hover:text-white hover:border-[#00F2FE] transition-colors cursor-pointer"
                  >
                    Agendar Otra Transmisión
                  </button>
                </motion.div>
              ) : (
                /* Standard Contact Form */
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Name field */}
                  <div>
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2">
                      Nombre Completo
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej: Alejandro Magno"
                        className="w-full bg-black border border-slate-900 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-[#00F2FE] focus:ring-1 focus:ring-[#00F2FE]/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Company field */}
                  <div>
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2">
                      Empresa / Organización
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Ej: Macedonia Corp"
                        className="w-full bg-black border border-slate-900 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-[#00F2FE] focus:ring-1 focus:ring-[#00F2FE]/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="text-xs font-mono text-slate-400 uppercase tracking-widest block mb-2">
                      Correo Electrónico
                        </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500">
                        <Mail className="w-4 h-4" />
                      </div>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Ej: macedonia@rubicon.com"
                        className="w-full bg-black border border-slate-900 rounded-xl pl-11 pr-4 py-3.5 text-white placeholder-slate-600 font-sans text-sm focus:outline-none focus:border-[#00F2FE] focus:ring-1 focus:ring-[#00F2FE]/50 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Action CTA Trigger */}
                  <button
                    type="submit"
                    className="w-full group py-4 rounded-xl bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] p-[2px] transition-all duration-300 transform active:scale-[0.98] shadow-[0_0_20px_rgba(0,242,254,0.15)] hover:shadow-[0_0_40px_rgba(0,242,254,0.4)] font-bold tracking-widest text-black cursor-pointer"
                  >
                    <div className="w-full h-full py-3 bg-black group-hover:bg-transparent rounded-[10px] flex items-center justify-center gap-2 transition-colors">
                      <span className="font-mono text-xs text-white group-hover:text-black uppercase font-bold tracking-widest">
                        Agendar Asesoría Estratégica
                      </span>
                      <Send className="w-4 h-4 text-[#00F2FE] group-hover:text-black transition-colors" />
                    </div>
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Quick links & Inquiry Console Launcher */}
          <div className="md:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-950/40 border border-slate-900 flex flex-col justify-between font-mono text-xs">
              <span className="text-[#00F2FE] block mb-3 font-bold">// ENLACES_RÁPIDOS</span>
              <div className="space-y-2 text-slate-400">
                <div>Ubicación: Global // Remoto</div>
                <div>Correo: info@rubicon.io</div>
                <div>Horario: 24/7 Monitoreo</div>
              </div>
            </div>

            {/* Launch Console Trigger */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-900 space-y-4">
              <div className="flex items-center gap-2 text-slate-300 font-bold font-mono text-xs">
                <Database className="w-4 h-4 text-[#00F2FE]" />
                REGISTROS_LOCALES ({totalInquiries})
              </div>
              <p className="text-[11px] text-slate-500 font-sans leading-normal">
                Para verificar el cumplimiento de almacenamiento y auditar tus reservas en tiempo real, puedes lanzar nuestra terminal local segura.
              </p>
              <button
                onClick={onToggleDashboard}
                className={`w-full py-2.5 rounded-lg border text-xs font-mono tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  dashboardActive 
                    ? "bg-[#00F2FE]/10 border-[#00F2FE] text-[#00F2FE]" 
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-[#00F2FE]"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                {dashboardActive ? "CERRAR TERMINAL" : "ABRIR CONSOLA"}
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
