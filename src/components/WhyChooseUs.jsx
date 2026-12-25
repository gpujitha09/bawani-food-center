import { CalendarHeart, CookingPot, Salad, UtensilsCrossed } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';

const featureIcons = {
  fresh: CookingPot,
  variety: UtensilsCrossed,
  quality: Salad,
  occasions: CalendarHeart,
};

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <h2 className="section-title">{t.why.title}</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {Object.entries(featureIcons).map(([id, Icon]) => (
            <li key={id} className="rounded-card bg-cream p-7 transition-colors duration-300 hover:bg-orange-100">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 text-brand-dark" />
              <h3 className="mt-8 text-xl leading-snug font-semibold">{t.why.features[id].title}</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{t.why.features[id].text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
