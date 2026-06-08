import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Activity, Cpu, ShieldCheck, Sparkles } from 'lucide-react';

const stats = [
  { icon: Activity, label: 'Active flows',      value: '2,471' },
  { icon: Cpu,       label: 'Models running',    value: '14'    },
  { icon: ShieldCheck, label: 'Threats blocked', value: '98.7%' },
  { icon: Sparkles,  label: 'Generations / hr',  value: '54K'   },
];

export default function DashboardPreview() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y        = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const rotateX  = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -8]);
  const scale    = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.97]);

  return (
    <section
      id="dashboard"
      ref={ref}
      className="relative py-24 md:py-36 overflow-hidden"
      data-testid="dashboard-section"
    >
      {/* FIX: `bg-cyan-500/8` is not a valid Tailwind opacity — Tailwind uses
          multiples of 5 (5, 10, 15…). Changed to inline style so any
          opacity value works without needing a safelist entry. */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] blur-[160px] rounded-full pointer-events-none"
        style={{ background: 'rgba(6,182,212,0.08)' }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-4"
          >
            Mission control
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl md:text-6xl font-light tracking-tighter text-balance"
          >
            See every AI moving part{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-pink-400 bg-clip-text text-transparent">
              in one pane.
            </span>
          </motion.h2>
        </div>

        <motion.div
          style={{ y, rotateX, scale, transformPerspective: 1400 }}
          className="relative mx-auto max-w-6xl"
          data-testid="dashboard-frame"
        >
          {/* Floating chips */}
          <div className="absolute -top-6 left-8 z-20 flex gap-2">
            <span className="px-3 py-1 rounded-full glass-strong text-[11px] font-mono tracking-wider text-cyan-300">
              ● LIVE
            </span>
            <span className="px-3 py-1 rounded-full glass-strong text-[11px] font-mono tracking-wider text-zinc-300">
              us-east-1
            </span>
          </div>

          <div className="tracing-beam rounded-2xl p-px">
            <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0C] border border-white/10">
              <img
                src="https://static.prod-images.emergentagent.com/jobs/0186b61c-0d35-468d-b902-d675c07b5560/images/360a9402653513a5a569d7593053b4774d9111be129f2e3effd3094828811418.png"
                alt="Neuralis dashboard preview"
                className="w-full h-auto block"
                data-testid="dashboard-image"
              />
              <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/40 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass rounded-xl px-4 py-4 hover:border-white/20 transition-colors"
                data-testid={`dashboard-stat-${i}`}
              >
                <div className="flex items-center justify-between">
                  <s.icon size={16} className="text-cyan-400" />
                  <span className="font-mono text-[10px] tracking-widest text-zinc-500 uppercase">
                    24h
                  </span>
                </div>
                <div className="mt-3 font-display text-2xl font-medium">{s.value}</div>
                <div className="text-xs text-zinc-500 mt-0.5">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}