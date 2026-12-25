import { CheckCircle2, MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { formatPrice } from '../lib/format.js';
import { validateCustomer } from '../lib/validation.js';
import { buildOrderMessage } from '../lib/whatsapp.js';
import Button from './Button.jsx';
import Field from './Field.jsx';
import Photo from './Photo.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import { useWhatsAppForm } from './useWhatsAppForm.js';

function EmptyCart({ onBrowse }) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
      <span className="grid size-24 place-items-center rounded-full bg-cream text-brand-dark">
        <ShoppingBag aria-hidden="true" strokeWidth={1.5} className="size-10" />
      </span>
      <h3 className="mt-6 text-xl font-semibold">{t.cart.emptyTitle}</h3>
      <p className="mt-2 max-w-xs text-muted">{t.cart.emptyText}</p>
      <Button href="#menu" onClick={onBrowse} className="mt-7">{t.cart.browse}</Button>
    </div>
  );
}

function OrderSent({ url, onClear }) {
  const { t } = useLanguage();

  return (
    <div role="status" className="rounded-xl bg-cream p-4">
      <p className="flex items-center gap-2 font-semibold">
        <CheckCircle2 aria-hidden="true" className="size-5 text-veg" />
        {t.cart.sentTitle}
      </p>
      <p className="mt-1 text-sm text-gray-600">
        {t.cart.sentText}{' '}
        <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline">{t.form.openWhatsApp}</a>
      </p>
      <button type="button" onClick={onClear} className="mt-2 min-h-11 cursor-pointer text-sm font-semibold underline">
        {t.cart.clear}
      </button>
    </div>
  );
}

function CartContents() {
  const { lines, subtotal, setQuantity, clear } = useCart();
  const { t, pick } = useLanguage();
  // Delivery or packing charges, if any, are agreed on WhatsApp.
  const total = subtotal;
  const { formRef, onSubmit, register, sentUrl, clearSent } = useWhatsAppForm({
    initialValues: { name: '', phone: '' },
    validate: validateCustomer,
    buildMessage: (customer, language) => buildOrderMessage({ customer, lines, total }, language),
  });

  // A changed cart makes the message that was already opened out of date.
  useEffect(clearSent, [lines]);

  return (
    <div className="flex-1 overflow-y-auto overscroll-contain" data-lenis-prevent>
      <ul className="divide-y divide-line px-5 sm:px-6">
        {lines.map(({ item, quantity }) => (
          <li key={item.id} className="flex gap-4 py-5">
            <Photo src={item.image} alt="" className="size-20 shrink-0 rounded-xl" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold">{pick(item.name)}</h3>
                  <p className="text-sm text-muted">{t.cart.each(formatPrice(item.price))}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuantity(item.id, 0)}
                  aria-label={t.cart.removeAll(pick(item.name))}
                  className="-mt-2 -mr-2 grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-red-50 hover:text-nonveg"
                >
                  <Trash2 aria-hidden="true" className="size-4.5" />
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <QuantityStepper item={item} className="w-32" />
                <span className="font-semibold tabular-nums">{formatPrice(item.price * quantity)}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5 border-t border-line px-5 py-6 sm:px-6">
        <dl className="space-y-2">
          <div className="flex justify-between text-muted">
            <dt>{t.cart.subtotal}</dt>
            <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex justify-between text-xl font-semibold">
            <dt>{t.cart.total}</dt>
            <dd data-testid="cart-total" className="tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>
        <p className="text-sm text-muted">
          {t.cart.note}
        </p>
        <Field label={t.form.name} autoComplete="name" {...register('name')} />
        <Field label={t.form.phone} type="tel" inputMode="tel" autoComplete="tel" {...register('phone')} />
        <Button type="submit" className="w-full">
          <MessageCircle aria-hidden="true" className="size-5" />
          {t.cart.placeOrder}
        </Button>
        {sentUrl && <OrderSent url={sentUrl} onClear={clear} />}
      </form>
    </div>
  );
}

export default function Cart() {
  const { lines, count, isOpen, closeCart } = useCart();
  const { t } = useLanguage();
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      className="drawer"
      onClose={closeCart}
      // The dialog has no padding, so a click on it directly is a click outside.
      onClick={(event) => event.target === dialogRef.current && closeCart()}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line py-3 pr-3 pl-5 sm:pl-6">
          <h2 id="cart-title" className="text-xl font-semibold">
            {t.cart.title}{count > 0 && <span className="font-normal text-muted"> ({count})</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label={t.cart.close}
            className="grid size-12 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        {lines.length > 0 ? <CartContents /> : <EmptyCart onBrowse={closeCart} />}
      </div>
    </dialog>
  );
}
