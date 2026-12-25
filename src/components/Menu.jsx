import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { categories, menuItems } from '../data/menuData.js';
import { siteConfig } from '../data/siteConfig.js';
import { ScrollTrigger } from '../lib/gsap.js';
import FoodCard from './FoodCard.jsx';

// Footer links point at #menu-<category>, which also selects that filter.
function categoryFromHash(hash) {
  const id = hash.replace('#menu-', '');
  return categories.some((category) => category.id === id) ? id : null;
}

export default function Menu() {
  const { language, t, pick } = useLanguage();
  const [active, setActive] = useState(() => categoryFromHash(window.location.hash) ?? 'all');
  const filters = [{ id: 'all', name: t.menu.all }, ...categories.map(({ id, name }) => ({ id, name: pick(name) }))];
  const items = active === 'all' ? menuItems : menuItems.filter((item) => item.category === active);

  // Listens for clicks, not hashchange, so clicking the same link twice works.
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#menu-"]');
      const category = link && categoryFromHash(link.hash);
      if (category) setActive(category);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Filtering and switching language change the page height, so scroll positions are measured again.
  useEffect(() => ScrollTrigger.refresh(), [active, language]);

  return (
    <section id="menu" className="bg-cream py-20 lg:py-28">
      {categories.map(({ id }) => <span key={id} id={`menu-${id}`} />)}
      <div className="container-page">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="section-title">{t.menu.title}</h2>
          {siteConfig.showSampleNotice && (
            <p className="max-w-md text-muted">
              {t.menu.sampleNotice}
            </p>
          )}
        </div>

        <div
          role="group"
          aria-label={t.menu.filterLabel}
          className="-mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {filters.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              onClick={() => setActive(id)}
              className="min-h-11 shrink-0 cursor-pointer rounded-full border border-line bg-white px-5 font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
              {name}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {t.menu.shown(items.length)}
        </p>

        {items.length > 0 ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {items.map((item) => <li key={item.id}><FoodCard item={item} /></li>)}
          </ul>
        ) : (
          <p className="mt-8 rounded-card bg-white p-10 text-center text-muted">
            {t.menu.empty}
          </p>
        )}
      </div>
    </section>
  );
}
