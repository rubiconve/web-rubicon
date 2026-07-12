import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Terminal, Database, Trash2, ShieldCheck, AlertCircle, RefreshCw } from "lucide-react";
import { Inquiry } from "../types";

interface InquiryDashboardProps {
  inquiries: Inquiry[];
  onDeleteInquiry: (id: string) => void;
  onRefresh: () => void;
}

export function InquiryDashboard({ inquiries, onDeleteInquiry, onRefresh }: InquiryDashboardProps) {
  const [filter, setFilter] = useState("");

  const filtered = inquiries.filter(
    (inq) => 
      inq.name.toLowerCase().includes(filter.toLowerCase()) ||
      inq.company.toLowerCase().includes(filter.toLowerCase()) ||
      inq.email.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-4xl mx-auto px-6 mb-16 overflow-hidden"
    >
      <div className="p-6 md:p-8 rounded-3xl bg-black border border-slate-900 font-mono text-xs text-slate-300 relative">
        {/* Neon top banner glow */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#4FACFE] to-transparent" />
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#00F2FE]" />
            <span className="text-[#00F2FE] font-bold uppercase tracking-wider">
              RUBICÓN_UPLINK_DB_CONSOLE_V1.4
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onRefresh}
              className="text-slate-500 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> [RESET]
            </button>
            <span className="text-emerald-400 font-bold text-[10px] bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-800/40">
              UPLINK_SECURE
            </span>
          </div>
        </div>

        {/* Database Search Filter */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
              $ grep -i
            </span>
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="buscar_registro_por_nombre_o_empresa..."
              className="w-full bg-slate-950 border border-slate-900 rounded-lg pl-24 pr-4 py-2.5 text-white focus:outline-none focus:border-[#4FACFE]"
            />
          </div>
          <div className="text-[10px] text-slate-500 whitespace-nowrap shrink-0">
            REGISTROS_ENCONTRADOS: {filtered.length} // TOTAL: {inquiries.length}
          </div>
        </div>

        {/* Data Table */}
        {filtered.length > 0 ? (
          <div className="overflow-x-auto border border-slate-900 rounded-xl bg-slate-950/40">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-900 bg-slate-950 text-slate-500 text-[10px] tracking-wider uppercase">
                  <th className="p-4">TRANSMISSION_ID</th>
                  <th className="p-4">IDENTIDAD (CLIENTE / EMPRESA)</th>
                  <th className="p-4">CANAL DE CONTACTO</th>
                  <th className="p-4">MARCA_TEMPORAL</th>
                  <th className="p-4">ESTADO</th>
                  <th className="p-4 text-center">ACCIONES</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {filtered.map((inq) => (
                  <tr key={inq.id} className="hover:bg-slate-900/30 transition-colors">
                    <td className="p-4 font-bold text-[#00F2FE]">
                      {inq.id.substring(0, 8)}
                    </td>
                    <td className="p-4">
                      <div className="font-bold text-white">{inq.name}</div>
                      <div className="text-slate-500 text-[10px]">{inq.company}</div>
                    </td>
                    <td className="p-4 text-slate-400">
                      {inq.email}
                    </td>
                    <td className="p-4 text-slate-500 text-[10px]">
                      {inq.timestamp}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-[#00F2FE]/10 border border-[#00F2FE]/20 text-[#00F2FE]">
                        {inq.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <button
                        onClick={() => onDeleteInquiry(inq.id)}
                        className="p-1.5 rounded text-red-500 hover:bg-red-500/10 hover:text-red-400 transition-all cursor-pointer"
                        title="ELIMINAR TRANSMISIÓN"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-12 text-center rounded-xl border border-dashed border-slate-900 flex flex-col items-center justify-center gap-3">
            <AlertCircle className="w-8 h-8 text-slate-600" />
            <div className="text-slate-500">NO_DATA: Ningún registro coincide con la búsqueda.</div>
          </div>
        )}

        {/* Security Warning Disclaimer */}
        <div className="mt-6 flex items-start gap-2 text-[10px] text-slate-500 leading-normal border-t border-slate-900 pt-4">
          <ShieldCheck className="w-4 h-4 text-[#00F2FE] shrink-0" />
          <span>
            ADVERTENCIA DE SEGURIDAD: Todos los datos recolectados se encriptan de manera local y se persisten en el almacenamiento del navegador de conformidad con las directivas internas del Umbral de Rubicón. Ningún dato sensible se expone a canales públicos no cifrados.
          </span>
        </div>
      </div>
    </motion.div>
  );
}
