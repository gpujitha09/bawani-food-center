import { CalendarHeart, CookingPot, Salad, UtensilsCrossed } from 'lucide-react';
import Photo from './Photo.jsx';

const highlights = [
  { icon: CookingPot, title: 'Freshly prepared food' },
  { icon: UtensilsCrossed, title: 'A variety of delicious dishes' },
  { icon: Salad, title: 'Quality ingredients' },
  { icon: CalendarHeart, title: 'Food for everyday cravings and special occasions' },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Photo
          src="images/sections/kitchen.webp"
          alt="A cook tossing food in a flaming wok"
          className="aspect-[4/3] rounded-card shadow-soft sm:aspect-[16/10] lg:aspect-[4/5]"
          imgClassName="object-[50%_35%]"
        />
        <div>
          <h2 className="section-title max-w-lg">Good Food. Great Taste. Happy Moments.</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            Bawani Fast Food Center brings together the food people love to share: noodles straight from the wok,
            saucy manchuria, soft rumali roti, rich paneer curries, chicken specials and kebabs.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-gray-600">
            Stop by for a quick bite, order for the family, or let us help with the food for your next function.
          </p>
          <ul className="mt-10 grid gap-x-10 border-t border-line sm:grid-cols-2">
            {highlights.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4 border-b border-line py-5">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-7 shrink-0 text-brand-dark" />
                <span className="font-medium">{title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
