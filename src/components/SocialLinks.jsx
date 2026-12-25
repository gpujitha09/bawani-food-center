import { useLanguage } from '../context/LanguageContext.jsx';
import { siteConfig } from '../data/siteConfig.js';

// Lucide no longer ships brand icons, so these are drawn in the same style.
const networks = [
  {
    id: 'instagram',
    name: 'Instagram',
    shape: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.200 6.800h.01" /></>,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    shape: <path d="M17 2h-3a5 5 0 0 0-5 5v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    shape: <><rect x="2" y="5" width="20" height="14" rx="4" /><path d="m10 9 5 3-5 3z" /></>,
  },
];

const boxClass = 'grid size-11 place-items-center rounded-full border border-white/25';

export default function SocialLinks() {
  const { t } = useLanguage();

  return (
    <ul className="flex gap-3">
      {networks.map(({ id, name, shape }) => {
        const url = siteConfig.social[id];
        const icon = (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
            {shape}
          </svg>
        );
        return (
          <li key={id}>
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className={`${boxClass} transition-colors hover:border-brand hover:bg-brand hover:text-ink`}>
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={t.footer.socialSoon(name)} title={t.footer.socialSoon(name)} className={`${boxClass} text-gray-400`}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
