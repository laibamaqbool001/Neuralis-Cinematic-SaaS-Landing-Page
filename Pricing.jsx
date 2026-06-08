import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    desc: 'For solo builders shipping their first AI feature.',
    features: [
      '10K tokens / month',
      '1 workspace',
      'Community support',
      'Composer + Conversa',
      'Public model registry',
    ],
    cta: 'Start free',
    accent: 'rgba(255,255,255,0.15)',
  },
  {
    name: 'Studio',
    monthly: 49,
    yearly: 39,
    desc: 'For growing teams scaling AI in production.',
    features: [
      '2M tokens / month',
      '5 workspaces',
      'Priority email + chat',
      'All four modules',
      'Sentinel threat scoring',
      'Versioned prompts',
    ],
    cta: 'Start 14-day trial',
    accent: '#06B6D4',
    featured: true,
  },
  {
    name: 'Enterprise',
    monthly: null,
    yearly: null,
    desc: 'Mission-critical AI for global engineering orgs.',
    features: [
      'Custom token volume',
      'Unlimited workspaces',
      'Dedicated solutions team',
      'Private deployment / VPC',
      'SOC2 + HIPAA + GDPR',
      'On-call SLA, 24/7',
    ],
    cta: 'Talk to sales',
    accent: '#EC4899',
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="relative py-24 md:py-36" data-testid="pricing-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-4">
            Plans
          </p>
          <h2 className="font-display text-4xl md:text-6xl font-light tracking-tighter text-balance">
            Predictable pricing.{' '}
            <span className="text-zinc-500">No hidden tokens.</span>
          </h2>

          <div
            className="mt-8 inline-flex items-center gap-1 p-1 rounded-full glass"
            data-testid="billing-toggle"
          >
            <button
              data-testid="billing-monthly"
              onClick={() => setYearly(false)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                !yearly ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              data-testid="billing-yearly"
              onClick={() => setYearly(true)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                yearly ? 'bg-white text-black' : 'text-zinc-400 hover:text-white'
              }`}
            >
              Yearly
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  yearly
                    ? 'bg-cyan-400/20 text-cyan-700'
                    : 'bg-cyan-400/15 text-cyan-300'
                }`}
              >
                −20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tiers.map((t, i) => {
            const price = yearly ? t.yearly : t.monthly;
            const isFree = price === 0;
            const isCustom = price === null;

            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                // FIX: `conic-border` uses `border: 1px solid transparent` +
                // a padding-box/border-box background trick. Applying it to
                // the outer wrapper (not the inner card) prevents the
                // `overflow-hidden` on the inner div from clipping the border.
                className={`relative rounded-3xl ${
                  t.featured ? 'conic-border p-px' : 'border border-white/10'
                }`}
                data-testid={`pricing-tier-${t.name.toLowerCase()}`}
              >
                <div
                  className={`relative h-full p-8 bg-[#0A0A0C] ${
                    t.featured ? 'rounded-[calc(1.5rem-1px)]' : 'rounded-3xl'
                  }`}
                >
                  {t.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-cyan-400 text-black text-[10px] font-mono tracking-widest uppercase">
                      Most Loved
                    </div>
                  )}

                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-xl font-medium">{t.name}</h3>
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{
                        background: t.accent,
                        boxShadow: `0 0 14px ${t.accent}`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{t.desc}</p>

                  <div className="mt-7 mb-7 flex items-end gap-1.5">
                    {isCustom ? (
                      <span className="font-display text-5xl font-light">Custom</span>
                    ) : (
                      <>
                        <span className="font-display text-5xl font-light tracking-tight">
                          ${price}
                        </span>
                        {!isFree && (
                          <span className="text-zinc-500 text-sm pb-2">
                            / {yearly ? 'mo, billed yearly' : 'month'}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <a
                    href="#start"
                    data-testid={`pricing-cta-${t.name.toLowerCase()}`}
                    className={`block w-full text-center py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                      t.featured
                        ? 'bg-cyan-400 text-black hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]'
                        : 'border border-white/15 text-white hover:bg-white/5 hover:border-white/30'
                    }`}
                  >
                    {t.cta}
                  </a>

                  <ul className="mt-8 space-y-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <Check size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}