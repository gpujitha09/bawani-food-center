import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { formatPrice } from '../lib/format.js';
import Photo from './Photo.jsx';
import QuantityStepper from './QuantityStepper.jsx';

// The square-and-dot mark used on food packaging in India.
export function FoodTypeMark({ type }) {
  const { t } = useLanguage();
  const isVeg = type === 'veg';
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${isVeg ? 'text-veg' : 'text-nonveg'}`}>
      <span aria-hidden="true" className="grid size-4 place-items-center rounded-[3px] border-2 border-current">
        <span className="size-1.5 rounded-full bg-current" />
      </span>
      {isVeg ? t.menu.veg : t.menu.nonVeg}
    </span>
  );
}

export default function FoodCard({ item }) {
  const { getQuantity, setQuantity } = useCart();
  const { t, pick } = useLanguage();
  const name = pick(item.name);

  return (
    <article className="group flex h-full overflow-hidden rounded-card bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift sm:flex-col">
      <Photo
        src={item.image}
        alt={name}
        className="w-[36%] shrink-0 sm:aspect-[4/3] sm:w-full"
        imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <FoodTypeMark type={item.type} />
        <h3 className="mt-2 text-lg leading-snug font-semibold">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{pick(item.description)}</p>
        <div className="mt-auto pt-4">
          <p className="mb-3 text-xl font-semibold tabular-nums">{formatPrice(item.price)}</p>
          {getQuantity(item.id) > 0 ? (
            <QuantityStepper item={item} />
          ) : (
            <button
              type="button"
              onClick={() => setQuantity(item.id, 1)}
              aria-label={t.menu.addItem(name)}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-4 font-semibold transition-colors hover:bg-ink hover:text-white"
            >
              <Plus aria-hidden="true" className="size-4" />
              {t.menu.add}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
