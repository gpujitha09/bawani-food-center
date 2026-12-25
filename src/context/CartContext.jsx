import { createContext, use, useEffect, useMemo, useReducer, useState } from 'react';
import { menuItems } from '../data/menuData.js';

const STORAGE_KEY = 'bawani-cart';
export const MAX_QUANTITY = 99;

const CartContext = createContext(null);
const itemsById = new Map(menuItems.map((item) => [item.id, item]));

// Quantities are stored by item id only, so names and prices always come from
// menuData.js, even for a cart saved before a price change.
function cartReducer(quantities, action) {
  switch (action.type) {
    case 'set': {
      const { [action.id]: _removed, ...rest } = quantities;
      if (action.quantity < 1) return rest;
      return { ...quantities, [action.id]: Math.min(action.quantity, MAX_QUANTITY) };
    }
    case 'clear':
      return {};
    default:
      throw new Error(`Unknown cart action: ${action.type}`);
  }
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    return Object.fromEntries(
      Object.entries(saved).filter(([id, quantity]) =>
        itemsById.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_QUANTITY),
    );
  } catch {
    return {}; // storage blocked or damaged: start with an empty cart
  }
}

export function CartProvider({ children }) {
  const [quantities, dispatch] = useReducer(cartReducer, undefined, loadCart);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // The cart still works for this visit when storage is blocked.
    }
  }, [quantities]);

  const value = useMemo(() => {
    const lines = Object.entries(quantities).map(([id, quantity]) => ({ item: itemsById.get(id), quantity }));
    return {
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      subtotal: lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0),
      getQuantity: (id) => quantities[id] ?? 0,
      setQuantity: (id, quantity) => dispatch({ type: 'set', id, quantity }),
      clear: () => dispatch({ type: 'clear' }),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
    };
  }, [quantities, isOpen]);

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const cart = use(CartContext);
  if (!cart) throw new Error('useCart must be used inside CartProvider');
  return cart;
}
