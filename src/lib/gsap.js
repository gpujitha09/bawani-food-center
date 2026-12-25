// Import GSAP and its plugins from here, never from 'gsap' directly, so that
// plugins are registered exactly once and survive tree shaking.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 0.9 });

// For gsap.matchMedia(): put decorative motion behind `motionOK`.
export const media = {
  isDesktop: '(min-width: 900px)',
  isMobile: '(max-width: 899.98px)',
  motionOK: '(prefers-reduced-motion: no-preference)',
  reduceMotion: '(prefers-reduced-motion: reduce)',
};

export { gsap, ScrollTrigger, SplitText };
