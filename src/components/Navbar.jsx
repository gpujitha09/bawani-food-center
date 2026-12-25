import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { navLinks } from '../data/navigation.js';
import Button from './Button.jsx';
import Logo from './Logo.jsx';

// The id of the nav section currently in the middle of the screen.
function useActiveSection() {
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    for (const { id } of navLinks) observer.observe(document.getElementById(id));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const { count, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      toggleRef.current.focus();
    };
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onDesktop = () => setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktop);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="relative block rounded-lg px-4 py-3 font-medium text-muted transition-colors after:absolute after:inset-x-4 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform hover:text-ink aria-[current]:text-ink aria-[current]:after:scale-x-100"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
            className="relative grid size-12 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
          >
            <ShoppingBag aria-hidden="true" className="size-6" />
            {count > 0 && (
              <span className="absolute top-0.5 right-0.5 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-brand px-1 text-xs font-bold tabular-nums">
                {count}
              </span>
            )}
          </button>
          <div className="hidden sm:block">
            <Button href="#menu">Order Now</Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-12 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-6" /> : <MenuIcon aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-lift lg:hidden"
        data-lenis-prevent
      >
        <ul className="container-page py-3">
          {navLinks.map(({ id, label }) => (
            <li key={id} className="border-b border-line">
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className="block py-4 text-lg font-medium aria-[current]:font-semibold"
              >
                {label}
              </a>
            </li>
          ))}
          <li className="py-4">
            <Button href="#menu" onClick={() => setMenuOpen(false)} className="w-full">Order Now</Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
