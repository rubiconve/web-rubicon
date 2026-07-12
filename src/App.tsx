import React, { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronUp, Terminal, ShieldAlert } from "lucide-react";
import { PortalHero } from "./components/PortalHero";
import { ManifestoSection } from "./components/ManifestoSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { SolutionsSection } from "./components/SolutionsSection";
import { ClientsSection } from "./components/ClientsSection";
import { ContactSection } from "./components/ContactSection";
import { InquiryDashboard } from "./components/InquiryDashboard";
import { RubiconWordmark } from "./components/RubiconWordmark";
import { RubiconLogo } from "./components/RubiconLogo";
import { Inquiry } from "./types";

export default function App() {
  const [hasCrossed, setHasCrossed] = useState(false);
  const [isCrossing, setIsCrossing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("portal");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // local inquiries state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showInquiryDashboard, setShowInquiryDashboard] = useState(false);

  // Load inquiries from localStorage on mount
  useEffect(() => {
    const existing = localStorage.getItem("rubicon_inquiries");
    if (existing) {
      try {
        setInquiries(JSON.parse(existing));
      } catch (e) {
        console.error("Failed to parse local inquiries", e);
      }
    }
  }, []);

  // Update inq status locally
  const handleNewInquiry = (newInq: Inquiry) => {
    setInquiries((prev) => [...prev, newInq]);
  };

  const handleDeleteInquiry = (id: string) => {
    const updated = inquiries.filter((inq) => inq.id !== id);
    setInquiries(updated);
    localStorage.setItem("rubicon_inquiries", JSON.stringify(updated));
  };

  const handleRefreshInquiries = () => {
    const existing = localStorage.getItem("rubicon_inquiries");
    if (existing) {
      try {
        setInquiries(JSON.parse(existing));
      } catch (e) {
        console.error("Failed to parse local inquiries", e);
      }
    }
  };

  // Crossing the portal event handler
  const handleCross = () => {
    setHasCrossed(true);
  };

  // Scroll tracking for sticky nav, active section highlighting, and back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const thresholdCross = window.innerHeight * 1.3;
      const thresholdReset = window.innerHeight * 0.7;
      
      // Back to top visibility
      setShowScrollTop(scrollPos > 400);

      // Section active highlighter logic
      const sections = ["manifiesto", "ecosistema", "soluciones", "clientes", "contacto"];
      let currentSection = "portal";

      if (!hasCrossed && scrollPos > thresholdCross) {
        setHasCrossed(true);
      } else if (hasCrossed && scrollPos < thresholdReset) {
        setHasCrossed(false);
      }

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const offsetTop = element.offsetTop - 120;
          const offsetHeight = element.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            currentSection = sectionId;
            break;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasCrossed]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-[#00F2FE] selection:text-black font-sans">
      
      {/* 🎬 Section 1: EL PORTAL (Hero Section always mounted, scrollable) */}
      <PortalHero onCross={handleCross} isCrossing={isCrossing} />

      {/* STICKY GLASSMORPHIC HEADER */}
      {hasCrossed && (
        <header className="fixed top-0 inset-x-0 z-40 bg-black/60 backdrop-blur-md border-b border-slate-900/80 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <RubiconLogo size={32} glow={false} />
              <RubiconWordmark size="sm" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8 text-xs font-mono tracking-widest uppercase">
              {[
                { label: "Manifiesto", id: "manifiesto" },
                { label: "Ecosistema", id: "ecosistema" },
                { label: "Soluciones", id: "soluciones" },
                { label: "Clientes", id: "clientes" },
                { label: "Contacto", id: "contacto" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative py-1 cursor-pointer hover:text-[#00F2FE] transition-colors ${
                    activeSection === item.id ? "text-[#00F2FE]" : "text-slate-400"
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#00F2FE]" />
                  )}
                </button>
              ))}
            </nav>

            {/* Desktop CTA Booking */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={() => scrollToSection("contacto")}
                className="px-5 py-2 rounded-full bg-white text-black font-mono text-xs tracking-widest uppercase hover:bg-[#00F2FE] hover:shadow-[0_0_15px_rgba(0,242,254,0.4)] transition-all font-bold cursor-pointer"
              >
                Agendar Asesoría
              </button>
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile slide-down menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-black border-b border-slate-900 px-6 py-6 font-mono text-xs tracking-widest uppercase flex flex-col gap-5 animate-fade-in">
              {[
                { label: "Manifiesto", id: "manifiesto" },
                { label: "Ecosistema", id: "ecosistema" },
                { label: "Soluciones", id: "soluciones" },
                { label: "Clientes", id: "clientes" },
                { label: "Contacto", id: "contacto" }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-1 cursor-pointer ${
                    activeSection === item.id ? "text-[#00F2FE]" : "text-slate-400"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contacto")}
                className="w-full py-3 rounded-xl bg-white text-black font-mono text-xs tracking-widest uppercase text-center font-bold mt-2"
              >
                Agendar Asesoría
              </button>
            </div>
          )}
        </header>
      )}

      {/* MAIN SECTIONS WRAPPER */}
      {/* Mounted at all times but reveals content smoothly upon crossing the threshold */}
      <main className={`transition-all duration-1000 ${hasCrossed ? "opacity-100" : "opacity-0 blur-md pointer-events-none"}`}>
        
        {/* 👥 Section 2: EL MANIFIESTO */}
        <ManifestoSection />

        {/* ⚙️ Section 3: EL ECOSISTEMA */}
        <EcosystemSection />

        {/* 💼 Section 4: ARQUITECTURA DE SOLUCIONES */}
        <SolutionsSection />

        {/* 🤝 Section 5: CLIENTES QUE YA CRUZARON LA LÍNEA */}
        <ClientsSection />

        {/* 📞 Section 6: EL PUNTO DE NO RETORNO & TERMINAL */}
        <ContactSection 
          onNewInquiry={handleNewInquiry}
          onToggleDashboard={() => setShowInquiryDashboard(!showInquiryDashboard)}
          dashboardActive={showInquiryDashboard}
          totalInquiries={inquiries.length}
        />

        {/* Database Terminal review console */}
        {showInquiryDashboard && (
          <InquiryDashboard 
            inquiries={inquiries}
            onDeleteInquiry={handleDeleteInquiry}
            onRefresh={handleRefreshInquiries}
          />
        )}

      </main>

      {/* PERSISTENT FOOTER */}
      {hasCrossed && (
        <footer className="bg-black py-12 border-t border-slate-900/40 text-center text-slate-500 font-mono text-[10px] tracking-widest px-6 relative z-30">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <RubiconLogo size={24} glow={false} />
              <span className="text-slate-300 font-bold">RUBICÓN © 2026</span>
            </div>
            <div className="text-slate-600">
              CROSSED THE THRESHOLD. NO REVERSE PATHWAY.
            </div>
            <div className="flex items-center gap-4">
              <a href="#manifiesto" onClick={(e) => { e.preventDefault(); scrollToSection("manifiesto"); }} className="hover:text-white transition-colors">MANIFIESTO</a>
              <span>•</span>
              <a href="#contacto" onClick={(e) => { e.preventDefault(); scrollToSection("contacto"); }} className="hover:text-white transition-colors">SOPORTE_UPLINK</a>
            </div>
          </div>
        </footer>
      )}

      {/* PERSISTENT FLOATERS */}
      {/* Elegant back to top portal button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-slate-950 border border-slate-800 hover:border-[#00F2FE] hover:shadow-[0_0_15px_rgba(0,242,254,0.3)] text-[#00F2FE] transition-all cursor-pointer group hover:-translate-y-1"
          title="VOLVER AL PORTAL"
        >
          <ChevronUp className="w-5 h-5 group-hover:animate-bounce" />
        </button>
      )}

    </div>
  );
}
