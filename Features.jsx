import React from 'react';
import { motion } from 'framer-motion';
import { Zap, GitBranch, Lock, Globe2, Layers, LineChart } from 'lucide-react';

const features = [
  { Icon: Zap,        title: 'Sub-100ms inference',  desc: 'Edge-distributed model routing keeps every request snappy.' },
  { Icon: GitBranch,  title: 'Versioned prompts',     desc: 'Promote, rollback and A/B test prompts like real code.' },
  { Icon: Lock,       title: 'SOC 2 + GDPR',          desc: 'Enterprise-grade compliance with private deployments.' },
  { Icon: Globe2,     title: '24 regions',             desc: 'Run models close to your users with auto-failover.' },
  { Icon: Layers,     title: 'Unified SDK',            desc: 'One client. Every modality. TypeScript-first.' },
  { Icon: LineChart,  title: 'Cost analytics',         desc: 'Per-token spend, per-team budgets, real-time alerts.' },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32" data-testid="features-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-4">
              Platform
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tighter text-balance">
              Built for production —{' '}
              <span className="text-zinc-500">not just demos.</span>
            </h2>
          </div>
          <p className="md:col-span-5 text-zinc-400 text-base md:text-[15px] leading-relaxed">
            Everything you need to ship AI features your customers actually trust. No
            stitched-together SDKs, no surprise bills, no surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06] border border-white/10 rounded-3xl overflow-hidden">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              className="group bg-[#0A0A0C] p-8 md:p-10 hover:bg-[#0F0F12] transition-colors duration-500 relative"
              data-testid={`feature-${i}`}
            >
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center mb-6 group-hover:bg-cyan-400/15 transition-colors">
                <f.Icon size={18} className="text-cyan-300" />
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
              <div className="absolute right-8 top-8 font-mono text-[10px] text-zinc-700">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}