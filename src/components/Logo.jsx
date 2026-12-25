import { siteConfig } from '../data/siteConfig.js';

export default function Logo({ onDark = false }) {
  return (
    <a href="#home" aria-label={`${siteConfig.name}, home`} className="flex shrink-0 items-center gap-3 rounded-lg">
      <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="44" height="44" className="size-11" />
      <span className="leading-none">
        <span className="block text-xl font-bold tracking-tight">{siteConfig.shortName}</span>
        <span className={`mt-1 block text-xs font-medium ${onDark ? 'text-gray-300' : 'text-muted'}`}>
          {siteConfig.tagline}
        </span>
      </span>
    </a>
  );
}
