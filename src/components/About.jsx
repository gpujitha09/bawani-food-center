import { CalendarHeart, CookingPot, Salad, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import Photo from './Photo.jsx';

const highlightIcons = {
  fresh: CookingPot,
  variety: UtensilsCrossed,
  quality: Salad,
  occasions: CalendarHeart,
};

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Photo
          src="images/sections/kitchen.webp"
          alt={t.about.imageAlt}
          className="aspect-[4/3] rounded-card shadow-soft sm:aspect-[16/10] lg:aspect-[4/5]"
          imgClassName="object-[50%_35%]"
        />
        <div>
          <h2 className="section-title max-w-lg">{t.about.title}</h2>
          <div className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-gray-600">
            {t.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ul className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {Object.entries(highlightIcons).map(([id, Icon]) => (
              <li key={id} className="flex items-center gap-4 border-b border-line py-5">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-7 shrink-0 text-brand-dark" />
                <span className="font-medium">{t.about.highlights[id]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
