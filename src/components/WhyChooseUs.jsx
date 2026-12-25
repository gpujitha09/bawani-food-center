import { CalendarHeart, CookingPot, Salad, UtensilsCrossed } from 'lucide-react';

const features = [
  {
    icon: CookingPot,
    title: 'Freshly Prepared Food',
    text: 'Dishes are cooked fresh, so noodles, manchuria and kebabs taste the way they should.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Delicious Variety',
    text: 'Indo-Chinese favourites, Indian breads, paneer, chicken and kebabs, all in one place.',
  },
  {
    icon: Salad,
    title: 'Quality Ingredients',
    text: 'Good food starts with good vegetables, paneer, chicken and spices.',
  },
  {
    icon: CalendarHeart,
    title: 'Food for Every Occasion',
    text: 'A plate for one, dinner for the family, or bulk orders for a full function.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <h2 className="section-title">Why Choose Us</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-card bg-cream p-7 transition-colors duration-300 hover:bg-orange-100">
              <Icon aria-hidden="true" strokeWidth={1.5} className="size-10 text-brand-dark" />
              <h3 className="mt-8 text-xl leading-snug font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-600">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
