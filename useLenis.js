import { useEffect } from 'react';
import Lenis from 'lenis';

// FIX: The original cleanup cancelled `id` but the rAF loop re-schedules
// itself recursively — cancelling only the first frame didn't stop the loop.
// Fixed by using a flag to break the recursive rAF + cancelling the last id.

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
    });

    let running = true;
    let rafId;

    function raf(time) {
      if (!running) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}