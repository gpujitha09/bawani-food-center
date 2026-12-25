import { useLanguage } from '../context/LanguageContext.jsx';
import { siteConfig } from '../data/siteConfig.js';

export default function Logo({ onDark = false }) {
  const { t, pick } = useLanguage();

  return (
    <a href="#home" aria-label={t.nav.logo} className="flex shrink-0 items-center gap-2 rounded-lg sm:gap-3">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="44" height="44" className="size-10 sm:size-11" />
      <span className={onDark ? 'leading-none' : 'hidden leading-none min-[22.5rem]:block'}>
        <span className="block text-xl font-bold tracking-tight">{pick(siteConfig.shortName)}</span>
        <span className={`mt-1 text-xs font-medium ${onDark ? 'block text-gray-300' : 'hidden text-muted min-[27rem]:block'}`}>
          {pick(siteConfig.tagline)}
        </span>
      </span>
    </a>
  );
}
