import { useLanguage } from '../context/LanguageContext.jsx';
import { categories } from '../data/menuData.js';
import { navSections } from '../data/navigation.js';
import { photoCredits } from '../data/photoCredits.js';
import { siteConfig } from '../data/siteConfig.js';
import { whatsappUrl } from '../lib/whatsapp.js';
import Logo from './Logo.jsx';
import SocialLinks from './SocialLinks.jsx';

const linkClass = 'inline-block py-1.5 text-gray-300 transition-colors hover:text-white';

function LinkList({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3">
        {links.map(({ href, label }) => <li key={href}><a href={href} className={linkClass}>{label}</a></li>)}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const { t, pick } = useLanguage();

  return (
    <footer className="on-dark bg-ink pt-16 pb-8 text-white">
      <div className="container-page">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.3fr]">
          <div>
            <Logo onDark />
            <p className="mt-5 mb-6 max-w-xs leading-relaxed text-gray-300">{t.footer.text}</p>
            <SocialLinks />
          </div>
          <LinkList title={t.footer.quickLinks} links={navSections.map((id) => ({ href: `#${id}`, label: t.nav.links[id] }))} />
          <LinkList title={t.footer.menu} links={categories.map(({ id, name }) => ({ href: `#menu-${id}`, label: pick(name) }))} />
          <div>
            <h2 className="font-semibold">{t.footer.contact}</h2>
            <address className="mt-3 text-gray-300 not-italic">
              <a href={`tel:${siteConfig.phoneLink}`} className={linkClass}>{siteConfig.phoneDisplay}</a>
              <br />
              <a href={whatsappUrl(t.message.greeting)} target="_blank" rel="noopener noreferrer" className={linkClass}>{t.footer.whatsapp}</a>
              {pick(siteConfig.address).map((line) => <span key={line} className="block py-0.5">{line}</span>)}
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-gray-300 sm:flex-row sm:items-start sm:justify-between">
          <p>{t.footer.copyright(new Date().getFullYear())}</p>
          {photoCredits.length > 0 && (
            <details className="sm:max-w-md sm:text-right">
              <summary className="cursor-pointer">{t.footer.credits}</summary>
              <ul className="mt-2 space-y-1">
                {photoCredits.map(({ title, author, source, license, licenseUrl }) => (
                  <li key={source}>
                    <a href={source} className="underline">{pick(title)}</a> {t.footer.creditBy(author)},{' '}
                    <a href={licenseUrl} className="underline">{license}</a>, {t.footer.cropped}
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>
    </footer>
  );
}
