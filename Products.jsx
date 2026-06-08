import React from 'react';
import { motion } from 'framer-motion';
import { PenLine, MessagesSquare, ImageIcon, ShieldCheck, ArrowUpRight } from 'lucide-react';

const products = [
  {
    id: 'writing',
    eyebrow: '01 · Composer',
    title: 'AI Writing Tool',
    desc: 'Long-form drafts, marketing copy and technical documentation — co-written with a model that knows your brand voice.',
    accent: '#06B6D4',
    Icon: PenLine,
    image: 'https://static.prod-images.emergentagent.com/jobs/0186b61c-0d35-468d-b902-d675c07b5560/images/2c3d09bb34cc1af86e99525f3e973c8d3f4b498a18ae5952abe91e0b1349db24.png',
    span: 'md:col-span-7',
    height: 'h-[420px]',
  },
  {
    id: 'chat',
    eyebrow: '02 · Conversa',
    title: 'AI Chatbot',
    desc: 'Deploy an enterprise-grade chatbot trained on your knowledge base in minutes.',
    accent: '#EC4899',
    Icon: MessagesSquare,
    image: null,
    span: 'md:col-span-5',
    height: 'h-[420px]',
  },
  {
    id: 'image',
    eyebrow: '03 · Render',
    title: 'AI Image Generator',
    desc: 'Brand-safe imagery at scale. Generate, refine and version visuals from a single prompt.',
    accent: '#A78BFA',
    Icon: ImageIcon,
    image: 'https://static.prod-images.emergentagent.com/jobs/0186b61c-0d35-468d-b902-d675c07b5560/images/0920fe7153be43bad9fa14fa80b47efb55288c6ec418627051eea687da098ac1.png',
    span: 'md:col-span-5',
    height: 'h-[460px]',
  },
  {
    id: 'security',
    eyebrow: '04 · Sentinel',
    title: 'Cybersecurity AI Assistant',
    desc: 'Real-time threat detection, anomaly scoring and automated incident response — directly inside your stack.',
    accent: '#FACC15',
    Icon: ShieldCheck,
    image: 'https://static.prod-images.emergentagent.com/jobs/0186b61c-0d35-468d-b902-d675c07b5560/images/facdc812495440dab7682955fba7a3c3ba77a8ee19508f139c814ee8cf180507.png',
    span: 'md:col-span-7',
    height: 'h-[460px]',
  },
];

function ChatPreview() {
  return (
    <div className="relative w-full h-full p-6 flex flex-col gap-3 justify-end">
      <div className="self-start max-w-[80%] glass-strong rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-zinc-200">
        How do I onboard a new SaaS customer in under 90s?
      </div>
      <div className="self-end max-w-[80%] bg-pink-500/15 border border-pink-400/30 rounded-2xl rounded-br-sm px-4 py-3 text-sm text-white">
        I'll draft a guided 4-step flow, generate the welcome email and trigger the trial — want me to proceed?
      </div>
      <div className="self-start glass-strong rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-zinc-200 flex items-center gap-2">
        <span className="flex gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </span>
        thinking…
      </div>
    </div>
  );
}

function ProductCard({ p, idx }) {
  const { Icon, span, height, accent, image, id } = p;

  // FIX: `--accent` is a CSS custom property passed via inline style.
  // React does support custom properties in style objects, but some
  // linters warn about it. We keep it since Tailwind JIT can't
  // resolve dynamic accent values at build time.
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={`col-span-12 ${span}`}
      data-testid={`product-card-${id}`}
    >
      <div
        className={`group relative ${height} rounded-3xl overflow-hidden glass hover:border-white/20 transition-all duration-500`}
        style={{ '--accent': accent }}
      >
        {/* Glow on hover */}
        <div
          className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{ boxShadow: `inset 0 0 80px ${accent}22, 0 0 50px ${accent}33` }}
        />

        {/* Background image / preview */}
        <div className="absolute inset-0 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={p.title}
              className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
            />
          ) : (
            <ChatPreview />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative h-full p-7 md:p-9 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center border"
              style={{
                background: `${accent}15`,
                borderColor: `${accent}40`,
                color: accent,
              }}
            >
              <Icon size={20} />
            </div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-500">
              {p.eyebrow}
            </span>
          </div>

          <div className="max-w-md">
            <h3 className="font-display text-2xl md:text-3xl font-light tracking-tight text-white">
              {p.title}
            </h3>
            <p className="mt-3 text-sm md:text-[15px] text-zinc-400 leading-relaxed">
              {p.desc}
            </p>
            <a
              href={`#${id}`}
              data-testid={`product-link-${id}`}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium group/cta"
              style={{ color: accent }}
            >
              Explore
              <ArrowUpRight
                size={14}
                className="group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  return (
    <section id="products" className="relative py-24 md:py-36" data-testid="products-section">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="mb-16 md:mb-20 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-[11px] tracking-[0.22em] uppercase text-cyan-400 mb-4"
          >
            The Suite · Four Modules
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl md:text-6xl font-light tracking-tighter text-balance"
          >
            Every model you need.{' '}
            <span className="text-zinc-500">One unified API.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-12 gap-5 md:gap-6">
          {products.map((p, i) => (
            <ProductCard key={p.id} p={p} idx={i} />
          ))}
        </div>
      </div>
    </section>
  );
}