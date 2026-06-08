import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Products', href: '#products' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#docs' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'backdrop-blur-xl bg-black/60 border-b border-white/10' : ''
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group" data-testid="logo-link">
          <div className="relative w-7 h-7">
            <div className="absolute inset-0 rounded-md bg-cyan-400/80 blur-md group-hover:blur-lg transition-all" />
            <div className="relative w-7 h-7 rounded-md bg-gradient-to-br from-cyan-300 to-cyan-600 flex items-center justify-center">
              <div className="w-3 h-3 rotate-45 border border-black/80" />
            </div>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">Neuralis</span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-${l.label.toLowerCase()}`}
              className="text-sm text-zinc-400 hover:text-white transition-colors duration-300 relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#signin"
            data-testid="signin-btn"
            className="text-sm text-zinc-300 hover:text-white px-3 py-2 transition-colors"
          >
            Sign in
          </a>
          <a
            href="#start"
            data-testid="navbar-cta-btn"
            className="text-sm font-medium px-4 py-2 rounded-full bg-cyan-400 text-black hover:shadow-[0_0_24px_rgba(6,182,212,0.6)] transition-all duration-300"
          >
            Start free
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          data-testid="mobile-menu-toggle"
          onClick={() => setOpen((s) => !s)}
          className="md:hidden p-2 text-white"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-xl">
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-zinc-300 hover:text-white text-sm"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#start"
              data-testid="mobile-cta-btn"
              className="text-sm font-medium px-4 py-2 rounded-full bg-cyan-400 text-black text-center"
            >
              Start free
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
}