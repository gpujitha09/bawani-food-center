import { useEffect, useRef } from 'react';

// Decorative 3D lime and onion beside the plates. Three.js and the models load
// only on large screens with motion allowed, after the page itself has loaded.
// If WebGL or a file is unavailable the hero simply shows without them.
const CONDITION = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)';

export default function HeroIngredients() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia(CONDITION).matches || navigator.connection?.saveData) return undefined;
    let cancelled = false;
    let destroy = () => {};

    async function start() {
      try {
        const { createIngredients } = await import('../lib/ingredients.js');
        const scene = await createIngredients(canvasRef.current);
        if (cancelled) return scene.destroy();
        destroy = scene.destroy;
        canvasRef.current.style.opacity = 1;
      } catch (error) {
        if (!cancelled) console.warn('Hero 3D accents are unavailable:', error);
      }
    }

    const timer = setTimeout(start, 1200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      destroy();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-[8%] hidden size-[116%] opacity-0 transition-opacity duration-700 lg:block"
    />
  );
}
