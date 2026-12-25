import { Minus, Plus } from 'lucide-react';
import { MAX_QUANTITY, useCart } from '../context/CartContext.jsx';

const buttonClass =
  'grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-ink hover:text-white disabled:cursor-not-allowed disabled:opacity-40';

export default function QuantityStepper({ item, className = '' }) {
  const { getQuantity, setQuantity } = useCart();
  const quantity = getQuantity(item.id);

  return (
    <div
      role="group"
      aria-label={`Quantity of ${item.name}`}
      className={`flex items-center justify-between rounded-full bg-orange-100 ${className}`}
    >
      <button
        type="button"
        className={buttonClass}
        aria-label={quantity === 1 ? `Remove ${item.name} from cart` : `Decrease ${item.name}`}
        onClick={() => setQuantity(item.id, quantity - 1)}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <span aria-live="polite" className="min-w-8 text-center font-semibold tabular-nums">{quantity}</span>
      <button
        type="button"
        className={buttonClass}
        aria-label={`Increase ${item.name}`}
        disabled={quantity >= MAX_QUANTITY}
        onClick={() => setQuantity(item.id, quantity + 1)}
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
