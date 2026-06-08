import React, { useEffect } from 'react';
import '@/App.css';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustedBy from '@/components/TrustedBy';
import Products from '@/components/Products';
import DashboardPreview from '@/components/DashboardPreview';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Lenis smooth scroll synced with GSAP ScrollTrigger ───────────
// FIX: ScrollTrigger.scrollerProxy is deprecated in GSAP 3.12+.
//      Use the ticker/requestAnimationFrame approach instead.
function useLenisWithGSAP() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
    });

    // Sync lenis scroll position → GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Named function so gsap.ticker.remove gets the same reference
    const lenisRaf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(lenisRaf);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenisRaf);
      // FIX: ScrollTrigger.kill() does not exist.
      // Correct way is to kill each trigger individually.
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
}

// ── Hero 3D scene scroll animations ─────────────────────────────
// FIX: GSAP cannot animate CSS `color` on Three.js meshes via DOM.
//      Only animating transform properties that actually work on the
//      canvas wrapper element. Three.js handles its own color changes.
function useHeroSceneAnimations() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Canvas wrapper parallax
      gsap.to('.hero-canvas-wrap', {
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -80,
        scale: 1.05,
        ease: 'none',
      });

      // Hero text parallax
      gsap.to('.hero-text-wrap', {
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 60,
        opacity: 0,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);
}

// ── Hero background glow shift on scroll ─────────────────────────
// FIX: GSAP cannot tween backgroundImage strings (they're not numeric).
//      Animate opacity of layered glow divs instead.
function useHeroBackgroundAnimation() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-glow-cyan', {
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        opacity: 0,
        ease: 'none',
      });

      gsap.to('.hero-glow-pink', {
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        opacity: 0.6,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);
}

// FIX: removed extra leading space before `function App()`
function App() {
  useLenisWithGSAP();
  useHeroSceneAnimations();
  useHeroBackgroundAnimation();

  return (
    <div className="App relative bg-[#050505] text-white overflow-x-hidden" data-testid="app-root">
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Products />
        <DashboardPreview />
        <Features />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;