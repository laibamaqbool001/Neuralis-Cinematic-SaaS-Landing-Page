import React from 'react';
import { motion } from 'framer-motion';

const quotes = [
  {
    quote: "Neuralis replaced four vendors and cut our AI infra bill by 62%. The Sentinel module alone paid for the whole platform.",
    name: 'Mira Okafor',
    role: 'CTO, Drift Labs',
  },
  {
    quote: "Shipping with Composer feels like cheating. Our content team went from 4 blogs a month to 30 — and quality went up.",
    name: 'Jonas Lindqvist',
    role: 'Head of Growth, Pylon',
  },
  {
    quote: "The fact that Conversa and Sentinel talk to each other natively is what sold us. Other suites are just SDK collections.",
    name: 'Priya Raghavan',
    role: 'VP Engineering, Halcyon',
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 md:py-32" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-14 max-w-3xl">
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-4">
            What teams are saying
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light tracking-tighter">
            Loved by the teams shipping{' '}
            <span className="text-zinc-500">tomorrow.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass rounded-3xl p-7 hover:border-white/20 transition-all duration-500"
              data-testid={`testimonial-${i}`}
            >
              <div className="font-display text-5xl text-cyan-400/40 leading-none">"</div>
              <blockquote className="mt-2 text-[15px] text-zinc-200 leading-relaxed">
                {q.quote}
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 pt-5 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400/30 to-pink-500/30 border border-white/10 flex items-center justify-center font-display font-semibold text-sm">
                  {q.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{q.name}</div>
                  <div className="text-xs text-zinc-500">{q.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}