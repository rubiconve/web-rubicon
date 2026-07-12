import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { ChevronDown, Sparkles, Volume2, VolumeX } from "lucide-react";
import { RubiconWordmark } from "./RubiconWordmark";
import { RubiconLogo } from "./RubiconLogo";

interface PortalHeroProps {
  onCross: () => void;
  isCrossing: boolean;
}

export function PortalHero({ onCross, isCrossing }: PortalHeroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollProgressRef = useRef(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [hasCrossedInternally, setHasCrossedInternally] = useState(false);

  // Framer Motion scroll-linked transformations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Text titles and buttons fade out first as user scrolls down
  const textOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.22], [0, -100]);

  // The giant portal ring scales up massive and fades past the viewer
  const portalScale = useTransform(scrollYProgress, [0, 0.75], [1, 28]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.65, 0.78], [1, 1, 0]);

  // Pathway/Platform scales up and shifts down to give the feeling of moving forward
  const pathwayScale = useTransform(scrollYProgress, [0, 0.72], [1, 5]);
  const pathwayY = useTransform(scrollYProgress, [0, 0.72], [0, 320]);
  const pathwayOpacity = useTransform(scrollYProgress, [0, 0.55, 0.72], [1, 1, 0]);

  // The human silhouette standing on the path approaches the camera and flies past
  const silhouetteScale = useTransform(scrollYProgress, [0, 0.68], [0.85, 4.5]);
  const silhouetteY = useTransform(scrollYProgress, [0, 0.68], [0, 220]);
  const silhouetteOpacity = useTransform(scrollYProgress, [0, 0.45, 0.68], [0.7, 0.95, 0]);

  // Concentric tunnel lines of light that scroll-zoom past to form the 3D threshold
  const tunnel1Scale = useTransform(scrollYProgress, [0.15, 0.7], [0.3, 15]);
  const tunnel1Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.62, 0.7], [0, 0.6, 0.6, 0]);

  const tunnel2Scale = useTransform(scrollYProgress, [0.32, 0.8], [0.2, 18]);
  const tunnel2Opacity = useTransform(scrollYProgress, [0.32, 0.48, 0.72, 0.8], [0, 0.6, 0.6, 0]);

  // Soft atmospheric portal bloom as we pass through the threshold (eye-safe & mobile friendly)
  const flashOpacity = useTransform(scrollYProgress, [0.66, 0.75, 0.85], [0, 0.35, 0]);

  // Update scroll value ref for canvas particle speed linkage
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      scrollProgressRef.current = latest;
      
      // Auto trigger the onCross callback when they scroll 75% down the walkthrough
      if (latest >= 0.74 && !hasCrossedInternally) {
        setHasCrossedInternally(true);
        onCross();
        
        // Play crossing sound once if enabled
        if (soundEnabled) {
          playCrossingSound(1.6);
        }
      } else if (latest < 0.65 && hasCrossedInternally) {
        // Allow resetting if they scroll all the way back up
        setHasCrossedInternally(false);
      }
    });
  }, [scrollYProgress, onCross, hasCrossedInternally, soundEnabled]);

  // Canvas interactive particle animation linked to scroll speed
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    class PortalParticle {
      angle: number;
      distance: number;
      speed: number;
      size: number;
      color: string;
      alpha: number;

      constructor() {
        this.angle = Math.random() * Math.PI * 2;
        const maxDist = Math.max(width, height) * 0.9;
        this.distance = 80 + Math.random() * maxDist;
        this.speed = (0.15 + Math.random() * 0.8) * 0.003;
        this.size = 0.5 + Math.random() * 2.2;
        
        // Match style guide colors exactly
        const colors = ["#00F2FE", "#4FACFE", "#0B0F19", "#ffffff", "#1e293b"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = 0.2 + Math.random() * 0.8;
      }

      update(scrollProgress: number) {
        // Orbit speed increases with scroll progress
        const speedMultiplier = 1.0 + scrollProgress * 18.0;
        this.angle += this.speed * speedMultiplier;
        
        // As scroll progress goes up, particles contract and speed outwards or inwards
        if (scrollProgress > 0.15) {
          // Accelerate zoom effect: expand radially outward past camera
          this.distance += (this.distance * 0.015) * speedMultiplier;
        }

        // Recycle particles
        if (this.distance > Math.max(width, height) * 1.2 || this.distance < 5) {
          this.distance = 50 + Math.random() * 150;
          this.angle = Math.random() * Math.PI * 2;
          this.size = 0.5 + Math.random() * 2.2;
          this.alpha = 0.2 + Math.random() * 0.8;
        }
      }

      draw(context: CanvasRenderingContext2D, centerX: number, centerY: number, scrollProgress: number) {
        const x = centerX + Math.cos(this.angle) * this.distance;
        const y = centerY + Math.sin(this.angle) * this.distance;

        context.save();
        context.globalAlpha = this.alpha;
        context.fillStyle = this.color;

        // Draw warp lines if they are scrolling down fast
        if (scrollProgress > 0.2) {
          context.strokeStyle = this.color;
          context.lineWidth = this.size * (1 + scrollProgress * 1.5);
          context.beginPath();
          // Draw trail pointing back to the center of the viewport
          const prevDist = this.distance / (1.02 + scrollProgress * 0.05);
          const px = centerX + Math.cos(this.angle) * prevDist;
          const py = centerY + Math.sin(this.angle) * prevDist;
          context.moveTo(px, py);
          context.lineTo(x, y);
          context.stroke();
        } else {
          context.beginPath();
          context.arc(x, y, this.size, 0, Math.PI * 2);
          context.fill();
        }
        context.restore();
      }
    }

    const particles: PortalParticle[] = [];
    const particleCount = 200;
    for (let i = 0; i < particleCount; i++) {
      particles.push(new PortalParticle());
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    const render = () => {
      const scrollVal = scrollProgressRef.current;
      
      // Clear with motion trailing
      if (scrollVal > 0.2) {
        ctx.fillStyle = `rgba(0, 0, 0, ${Math.max(0.08, 0.28 - scrollVal * 0.2)})`;
      } else {
        ctx.fillStyle = "#000000";
      }
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw subtle background radial gradient that moves with cursor
      ctx.save();
      const bgGrad = ctx.createRadialGradient(centerX, centerY, 50, centerX, centerY, Math.max(width, height) * 0.8);
      bgGrad.addColorStop(0, "rgba(11, 15, 25, 0.8)"); // Space dark
      bgGrad.addColorStop(0.5, "rgba(0, 0, 0, 0.95)");
      bgGrad.addColorStop(1, "#000000"); // Absolute black
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Update and draw particles
      particles.forEach((p) => {
        p.update(scrollVal);
        p.draw(ctx, centerX, centerY, scrollVal);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const playCrossingSound = (duration = 1.2) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        const audioCtx = new AudioCtx();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(55, audioCtx.currentTime); // Low rumble frequency
        osc.frequency.exponentialRampToValueAtTime(780, audioCtx.currentTime + duration); // Searing space sweep
        
        gainNode.gain.setValueAtTime(0.01, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.22, audioCtx.currentTime + 0.3);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
      }
    } catch (e) {
      console.log("Audio simulation blocked/unsupported", e);
    }
  };

  const triggerCrossing = () => {
    if (soundEnabled) {
      playCrossingSound(2.0);
    }
    
    // Smoothly scroll down the page to trigger the magnificent 3D transition
    const container = containerRef.current;
    if (container) {
      const targetY = container.offsetTop + container.offsetHeight;
      window.scrollTo({ top: targetY - window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[250vh] bg-black"
      id="portal-hero-container"
    >
      {/* Sticky viewport screen */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-between scanline-overlay">
        
        {/* Background Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />

        {/* 3D Perspective Grid Background linked to Scroll */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
          <div 
            className="absolute inset-0 cyber-grid opacity-30" 
            style={{
              perspective: "600px",
              transform: `rotateX(80deg) translateY(${scrollProgressRef.current * 150}px)`,
              transformOrigin: "center 80%",
            }}
          />
        </div>

        {/* Header Bar */}
        <header className="relative z-30 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <RubiconLogo size={40} glow={true} />
            <span className="text-xs font-mono text-[#00F2FE] tracking-widest uppercase hidden sm:inline-block">
              SYSTEM_SECURED
            </span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-full border border-slate-800 text-slate-400 hover:text-[#00F2FE] hover:border-[#00F2FE]/30 transition-all bg-black/40 backdrop-blur-sm cursor-pointer"
              title={soundEnabled ? "MUTE_AUDIO" : "ENABLE_AUDIO"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
            <span className="text-xs font-mono text-slate-500 hidden md:inline">
              COORDINATES: LAT 9.94.13 // LONG -84.09
            </span>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                const contactElement = document.getElementById("contacto");
                if (contactElement) {
                  contactElement.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="px-4 py-1.5 rounded-full border border-slate-800 text-xs font-mono tracking-wider hover:border-[#00F2FE] text-slate-300 hover:text-white transition-all bg-black/40 backdrop-blur-sm"
            >
              SECURE_CONNECT
            </a>
          </div>
        </header>

        {/* Cinematic Concentric Tunnel Rings (Zoom past the camera) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
          <motion.div 
            style={{ scale: tunnel1Scale, opacity: tunnel1Opacity }}
            className="absolute w-96 h-96 rounded-full border-2 border-dashed border-[#00F2FE]/15" 
          />
          <motion.div 
            style={{ scale: tunnel2Scale, opacity: tunnel2Opacity }}
            className="absolute w-[450px] h-[450px] rounded-full border border-dotted border-[#4FACFE]/20" 
          />
        </div>

        {/* Centered Graphic Area: Portal + Path + Silhouette */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
          
          {/* Floor Pathway (Style Guide Reference) */}
          <motion.div 
            style={{ 
              scale: pathwayScale, 
              y: pathwayY, 
              opacity: pathwayOpacity 
            }}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[42vh] origin-bottom pointer-events-none"
          >
            <svg viewBox="0 0 800 400" className="w-full h-full">
              <defs>
                <linearGradient id="path-line-glow" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#00F2FE" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#4FACFE" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#4FACFE" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="floor-ambient-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#0B0F19" stopOpacity="0.5" />
                  <stop offset="70%" stopColor="#000000" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="1" />
                </linearGradient>
              </defs>
              {/* Pathway platform trapezoid */}
              <path d="M 120 400 L 375 190 L 425 190 L 680 400 Z" fill="url(#floor-ambient-grad)" stroke="rgba(0, 242, 254, 0.12)" strokeWidth="1" />
              {/* Glowing Center Path Rail (Matches style guide image path light rail) */}
              <path d="M 400 400 L 400 190" stroke="url(#path-line-glow)" strokeWidth="4.5" strokeLinecap="round" />
              {/* Left and Right Perspective Guide Borders */}
              <path d="M 180 400 L 382 190" stroke="rgba(79, 172, 254, 0.2)" strokeWidth="1.2" />
              <path d="M 620 400 L 418 190" stroke="rgba(79, 172, 254, 0.2)" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Human Silhouette standing on the pathway */}
          <motion.div
            style={{ 
              scale: silhouetteScale, 
              y: silhouetteY, 
              opacity: silhouetteOpacity 
            }}
            className="absolute bottom-[10vh] left-1/2 -translate-x-1/2 pointer-events-none origin-bottom"
          >
            <svg width="45" height="110" viewBox="0 0 60 150" fill="none" className="filter drop-shadow-[0_0_8px_rgba(0,242,254,0.5)]">
              <defs>
                <linearGradient id="silver-grad-sil" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#CBD5E1" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
              </defs>

              {/* Base body shape - sleek dark fill */}
              <path 
                d="M 30,6 
                   C 26,6 23.5,9 23.5,13
                   C 23.5,16 24.2,17.5 25,19 
                   C 25.8,20.5 26.5,22.5 27,24
                   C 24,25.5 19.5,27 17.5,30
                   C 15,33 14,43 13,53
                   C 12,63 11.5,71 11,85
                   C 10.7,89 12,89 12.7,86
                   C 14,80 15.5,71 17,51
                   C 18,53 19,55 20,57
                   C 19.5,63 19,69 18.5,75
                   C 17.7,83 16.7,92 16,101
                   C 15.3,110 16.5,119 17.5,127
                   C 18.5,135 18.3,139 18.5,143
                   C 18.7,145 17,145.5 13.5,145.5
                   C 12,145.5 12.5,147 16.5,147
                   C 20,147 21.5,144 22,142
                   C 24,124 26,104 29,83.5
                   C 32,104 34,124 36,142
                   C 36.5,144 38,147 41.5,147
                   C 45.5,147 46,145.5 44.5,145.5
                   C 41,145.5 39.3,145 39.5,143
                   C 39.7,139 39.5,135 40.5,127
                   C 41.5,119 42.7,110 42,101
                   C 41.3,92 40.3,83 39.5,75
                   C 39,69 38.5,63 38,57
                   C 39,55 40,53 41,51
                   C 42.5,71 44,80 45.3,86
                   C 46,89 47.3,89 47,85
                   C 46.5,71 46,63 45,53
                   C 44,43 43,33 40.5,30
                   C 38.5,27 34,25.5 31,24
                   C 31.5,22.5 32,20.5 33,20.5
                   C 34,19 34.5,19 34.5,16.5
                   C 34.5,14 34,11 34,11
                   C 34,11 32,6 30,6 Z" 
                fill="#030712" 
                stroke="#1e293b"
                strokeWidth="1"
              />

              {/* Cyan rim lighting on the left edge (reflecting the portal glow) */}
              <path
                d="M 30,6 
                   C 26,6 23.5,9 23.5,13
                   C 23.5,16 24.2,17.5 25,19 
                   C 25.8,20.5 26.5,22.5 27,24
                   C 24,25.5 19.5,27 17.5,30
                   C 15,33 14,43 13,53
                   C 12,63 11.5,71 11,85
                   C 10.7,89 12,89 12.7,86
                   M 18.5,75
                   C 17.7,83 16.7,92 16,101
                   C 15.3,110 16.5,119 17.5,127
                   C 18.5,135 18.3,139 18.5,143
                   C 18.7,145 17,145.5 13.5,145.5"
                stroke="#00F2FE"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Blue rim lighting on the right edge */}
              <path
                d="M 30,6 
                   C 32,6 34,11 34,11
                   C 34,11 34.5,14 34.5,16.5
                   C 34.5,19 34,19 33,20.5
                   C 32,20.5 31.5,22.5 31,24
                   C 34,25.5 38.5,27 40.5,30
                   C 43,33 44,43 45,53
                   C 46,63 46.5,71 47,85
                   C 47.3,89 46,89 45.3,86
                   M 39.5,75
                   C 40.3,83 41.3,92 42,101
                   C 42.7,110 41.5,119 40.5,127
                   C 39.5,135 39.7,139 39.5,143
                   C 39.3,145 41,145.5 44.5,145.5"
                stroke="#4FACFE"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Sophisticated high-tech suit collar/jacket fold detailing */}
              <path 
                d="M 27,24 C 28.5,28 29,33 30,37 C 31,33 31.5,28 33,24" 
                stroke="#00F2FE" 
                strokeWidth="1.2" 
                opacity="0.65" 
              />
              <path 
                d="M 30,37 L 30,58" 
                stroke="#4FACFE" 
                strokeWidth="1" 
                opacity="0.5" 
              />
              
              {/* Subtle back ambient light reflection on the shoulders */}
              <path 
                d="M 17.5,30 C 22,34 26,29 30,29 C 34,29 38,34 40.5,30" 
                stroke="url(#silver-grad-sil)" 
                strokeWidth="1.2" 
                opacity="0.75" 
              />

              {/* Glowing technology core at heart level */}
              <circle cx="30" cy="36" r="1.5" fill="#FFFFFF" style={{ filter: "drop-shadow(0px 0px 4px #00F2FE)" }} />
            </svg>
          </motion.div>

          {/* Giant Glowing Portal Ring */}
          <motion.div
            style={{ 
              scale: portalScale, 
              opacity: portalOpacity 
            }}
            className="relative flex items-center justify-center w-64 h-64 md:w-80 md:h-80 rounded-full"
          >
            <div 
              className="w-full h-full relative flex items-center justify-center"
              style={{
                transform: "rotate(-12deg) scaleX(0.52)",
                transformOrigin: "center"
              }}
            >
              {/* Outer dotted decorative rings */}
              <div className="absolute w-[110%] h-[110%] rounded-full border border-dashed border-[#00F2FE]/20 animate-[spin_50s_linear_infinite]" />
              
              {/* The Actual Dual Segmented Portal Ring Vector */}
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full absolute"
                style={{ transformOrigin: "center" }}
              >
                <defs>
                  <linearGradient id="portal-grad-hero-spec" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00F2FE" />
                    <stop offset="100%" stopColor="#4FACFE" />
                  </linearGradient>
                  <filter id="ultra-glow-hero" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Segment 1: Top-Left Segment */}
                <path
                  d="M 144 44 A 75 75 0 0 0 44 144"
                  fill="none"
                  stroke="url(#portal-grad-hero-spec)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  filter="url(#ultra-glow-hero)"
                />

                {/* Segment 2: Bottom-Right Segment */}
                <path
                  d="M 56 156 A 75 75 0 0 0 156 56"
                  fill="none"
                  stroke="url(#portal-grad-hero-spec)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  filter="url(#ultra-glow-hero)"
                />

                {/* Portal warning dots from style guide */}
                <circle cx="150" cy="50" r="8" fill="#00F2FE" className="animate-ping" />
                <circle cx="150" cy="50" r="5" fill="#FFFFFF" />
              </svg>

              {/* Inner Portal Light Portal Center Core (Representation of the threshold view) */}
              <div className="absolute w-4/5 h-4/5 rounded-full bg-gradient-to-tr from-[#00F2FE]/10 to-[#4FACFE]/10 filter blur-sm flex items-center justify-center">
                <RubiconLogo size={44} glow={false} className="opacity-40" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Copywriting & Action Panel (Fades early as user scrolls) */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center px-4">
          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            className="max-w-4xl px-4 z-10"
          >
            {/* Brand Header */}
            <div className="flex justify-center mb-6">
              <RubiconWordmark size="lg" />
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-tight max-w-3xl mx-auto font-sans">
              "Hay decisiones que lo <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] font-black">cambian todo</span>. <br />
              Cruzar el Rubicón es la primera."
            </h1>

            {/* Focus area */}
            <p className="text-xs md:text-base text-slate-400 font-mono tracking-wider max-w-2xl mx-auto mb-10 leading-relaxed">
              Tu aliado estratégico en <span className="text-[#00F2FE] font-medium">SaaS</span>,{" "}
              <span className="text-white font-medium">Inteligencia Artificial</span> y{" "}
              <span className="text-[#4FACFE] font-medium">Eficiencia Corporativa</span>.
            </p>

            {/* Scroll Indicator & Manual Trigger */}
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={triggerCrossing}
                className="group relative px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] p-[2px] transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,242,254,0.25)] hover:shadow-[0_0_35px_rgba(0,242,254,0.5)] cursor-pointer"
              >
                <span className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                <div className="relative px-6 py-2.5 rounded-full bg-black hover:bg-transparent transition-colors duration-300 flex items-center gap-3">
                  <span className="text-xs md:text-sm font-mono tracking-widest text-white uppercase font-bold group-hover:text-black transition-colors">
                    CRUZAR EL RUBICÓN
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#00F2FE] group-hover:text-black group-hover:translate-y-0.5 transition-all" />
                </div>
              </button>
              
              <div className="flex items-center gap-2 mt-2 text-[10px] font-mono text-slate-500 tracking-widest uppercase animate-pulse">
                <span>DESLIZA PARA CRUZAR EL UMBRAL</span>
                <ChevronDown className="w-3 h-3 text-[#00F2FE]" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Soft, eye-safe portal lens bloom transition overlay (optimized for mobile) */}
        <motion.div 
          style={{ opacity: flashOpacity }}
          className="absolute inset-0 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] mix-blend-screen pointer-events-none z-30"
        />
        <motion.div 
          style={{ opacity: flashOpacity }}
          className="absolute inset-0 bg-[#00F2FE] opacity-20 pointer-events-none z-40 mix-blend-color-dodge"
        />

        {/* Footer info/stats */}
        <footer className="relative z-30 w-full max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-slate-500 font-mono text-[10px] gap-3">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>PORTAL_STATUS: ACTIVE</span>
          </div>
          <div className="flex items-center gap-4 text-slate-600">
            <span>ALGORITHM: SCROLL_3D_PERSPECTIVE</span>
            <span>•</span>
            <span>UPLINK: SECURED</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
