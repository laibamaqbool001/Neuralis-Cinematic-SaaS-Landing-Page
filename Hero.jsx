import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Hero3D from '@/components/Hero3D';

// FIX: The uploaded Hero.jsx was actually a duplicate of an older Hero3D file
// (it exported a Canvas directly with OrbitControls but was named Hero3D).
// The real Hero section component is written here, importing Hero3D properly.

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
      data-testid="hero-section"
    >
      {/* GSAP-animated glow layers (App.jsx targets these classes) */}
      <div className="hero-glow-cyan absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-cyan-500/20 blur-[140px] pointer-events-none" />
      <div className="hero-glow-pink absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-pink-500/0 blur-[140px] pointer-events-none" />

      {/* Grid */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-40 pointer-events-none" />

      {/* Three.js canvas — sits behind text */}
      <div className="hero-canvas-wrap absolute inset-0">
        <Hero3D />
      </div>

      {/* Text content */}
      <div className="hero-text-wrap relative z-10 max-w-5xl mx-auto px-6 md:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-6"
        >
          The Unified AI Suite
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-light tracking-tighter text-balance leading-[0.92]"
        >
          Intelligence that{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
            ships.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-7 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed"
        >
          Composer · Conversa · Render · Sentinel — four production-ready AI
          modules, one unified API, zero vendor sprawl.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="#start"
            data-testid="hero-cta-primary"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cyan-400 text-black font-medium text-sm hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] transition-all duration-300"
          >
            Start building free
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a
            href="#products"
            data-testid="hero-cta-secondary"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/15 text-sm text-white hover:bg-white/5 hover:border-white/30 transition-all duration-300"
          >
            See the suite
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-12 font-mono text-[11px] tracking-widest text-zinc-600 uppercase"
        >
          Trusted by 4,000+ engineering teams
        </motion.p>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </section>
  );
}