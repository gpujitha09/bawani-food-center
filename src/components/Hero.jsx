import { ArrowRight, MessageCircle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { gsap, media } from '../lib/gsap.js';
import { whatsappUrl } from '../lib/whatsapp.js';
import Button from './Button.jsx';
import HeroIngredients from './HeroIngredients.jsx';

export default function Hero() {
  const sectionRef = useRef(null);

  // The plates roll into place, then turn slowly as the page scrolls.
  useEffect(() => {
    const mm = gsap.matchMedia(sectionRef);
    mm.add(media.motionOK, () => {
      gsap.from('[data-plate]', { xPercent: 30, rotation: 100, duration: 1.4, stagger: 0.12 });
      gsap.to('[data-plate-turn]', {
        rotation: 50,
        ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
      });
    });
    return () => mm.revert();
  }, []);

  const base = import.meta.env.BASE_URL;

  return (
    <section id="home" ref={sectionRef} className="relative overflow-hidden bg-cream">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 bg-brand sm:h-72 lg:inset-y-0 lg:right-0 lg:left-auto lg:h-auto lg:w-[36%]"
      />

      <div className="container-page relative grid items-center gap-10 pt-12 pb-10 sm:pt-16 lg:min-h-[min(46rem,calc(100dvh-4.5rem))] lg:grid-cols-[1.02fr_1fr] lg:gap-6 lg:py-14">
        <div className="max-w-xl">
          <h1 className="text-[2.6rem] leading-[1.08] font-bold tracking-tight sm:text-6xl xl:text-[4.25rem]">
            Delicious Food, Made Fresh for You!
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-gray-600">
            Enjoy delicious fast food, flavourful Indian dishes and freshly prepared favourites at Bawani Fast
            Food Center.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="#menu">
              Explore Our Menu
              <ArrowRight aria-hidden="true" className="size-5" />
            </Button>
            <Button href={whatsappUrl()} external variant="secondary">
              <MessageCircle aria-hidden="true" className="size-5" />
              Order on WhatsApp
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm sm:max-w-md lg:max-w-[36rem]">
          <div data-plate className="absolute top-0 right-0 w-[90%]">
            <img
              data-plate-turn
              src={`${base}images/sections/hero-platter.webp`}
              alt="Tandoori chicken platter with fresh salad and lime"
              width="1000"
              height="1000"
              fetchPriority="high"
              className="aspect-square w-full rounded-full shadow-[0_30px_50px_-18px_rgb(67_20_7/0.55)]"
            />
          </div>
          <div data-plate className="absolute bottom-0 left-0 w-[44%]">
            <img
              data-plate-turn
              src={`${base}images/sections/hero-noodles.webp`}
              alt="Bowl of vegetable noodles with spring onion"
              width="600"
              height="600"
              className="aspect-square w-full rounded-full shadow-[0_24px_36px_-14px_rgb(67_20_7/0.5)] ring-8 ring-white"
            />
          </div>
          <HeroIngredients />
        </div>
      </div>
    </section>
  );
}
