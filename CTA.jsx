import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section id="start" className="relative py-24 md:py-36" data-testid="cta-section">
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#0a0a0c] via-[#0f0d18] to-[#0a0a0c] p-12 md:p-20 text-center"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-cyan-500/15 blur-[140px] rounded-full pointer-events-none" />
          <div className="absolute bg-grid bg-grid-fade inset-0 opacity-30 pointer-events-none" />

          <div className="relative">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-6">
              Ready when you are
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-light tracking-tighter text-balance max-w-3xl mx-auto">
              Ship AI features your{' '}
              <span className="bg-gradient-to-r from-cyan-300 to-pink-400 bg-clip-text text-transparent">
                customers will pay for.
              </span>
            </h2>
            <p className="mt-6 text-zinc-400 max-w-xl mx-auto">
              14-day free trial. No credit card. Cancel any time — but you won't.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="#start-trial"
                data-testid="cta-primary"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cyan-400 text-black font-medium text-sm hover:shadow-[0_0_32px_rgba(6,182,212,0.7)] transition-all duration-300"
              >
                Start your trial
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#book-call"
                data-testid="cta-secondary"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 text-sm text-white hover:bg-white/5 hover:border-white/30 transition-all duration-300"
              >
                Book a 20-min walkthrough
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}