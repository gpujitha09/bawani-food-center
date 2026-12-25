import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap, ScrollTrigger } from './gsap.js';

// Lenis runs on GSAP's ticker so that scrolling, ScrollTrigger and the Three.js
// stage share one frame loop. Do not also set autoRaf: it would advance twice.
// Lenis honours prefers-reduced-motion by default.
export function createSmoothScroll(options = {}) {
  const lenis = new Lenis({ anchors: true, ...options, autoRaf: false });
  const tick = (time) => lenis.raf(time * 1000); // seconds to milliseconds

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0); // keep scroll and animation in step after a slow frame

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33); // GSAP's default
      lenis.destroy();
    },
  };
}
