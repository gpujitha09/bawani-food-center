import { Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { useLanguage } from '../context/LanguageContext.jsx';
import { navSections } from '../data/navigation.js';
import Button from './Button.jsx';
import LanguageSwitcher from './LanguageSwitcher.jsx';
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
    for (const id of navSections) observer.observe(document.getElementById(id));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar() {
  const { count, openCart } = useCart();
  const { t } = useLanguage();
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
    const desktop = window.matchMedia('(min-width: 80rem)');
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
      <div className="container-page flex h-18 items-center justify-between gap-2 sm:gap-4">
        <Logo />

        <nav aria-label={t.nav.main} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navSections.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="relative block rounded-lg px-3 py-3 font-medium whitespace-nowrap text-muted transition-colors after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-brand after:transition-transform hover:text-ink aria-[current]:text-ink aria-[current]:after:scale-x-100"
                >
                  {t.nav.links[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center sm:gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={openCart}
            aria-label={t.nav.openCart(count)}
            className="relative grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream"
          >
            <ShoppingBag aria-hidden="true" className="size-6" />
            {count > 0 && (
              <span className="absolute top-0.5 right-0.5 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-brand px-1 text-xs font-bold tabular-nums">
                {count}
              </span>
            )}
          </button>
          <div className="hidden sm:block">
            <Button href="#menu">{t.nav.orderNow}</Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.nav.close : t.nav.open}
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-cream xl:hidden"
          >
            {menuOpen ? <X aria-hidden="true" className="size-6" /> : <MenuIcon aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label={t.nav.mobile}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-line bg-white shadow-lift xl:hidden"
        data-lenis-prevent
      >
        <ul className="container-page py-3">
          {navSections.map((id) => (
            <li key={id} className="border-b border-line">
              <a
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={active === id ? 'location' : undefined}
                className="block py-4 text-lg font-medium aria-[current]:font-semibold"
              >
                {t.nav.links[id]}
              </a>
            </li>
          ))}
          <li className="py-4">
            <Button href="#menu" onClick={() => setMenuOpen(false)} className="w-full">{t.nav.orderNow}</Button>
          </li>
        </ul>
      </nav>
    </header>
  );
}
