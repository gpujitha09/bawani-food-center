import { useLanguage } from '../context/LanguageContext.jsx';
import { languages } from '../i18n/index.js';

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div role="group" aria-label={t.nav.language} className="flex shrink-0 rounded-full border border-line bg-cream p-0.5">
      {languages.map(({ id, label, name }) => (
        <button
          key={id}
          type="button"
          lang={id}
          aria-label={name}
          aria-pressed={language === id}
          onClick={() => setLanguage(id)}
          className="grid h-10 min-w-10 cursor-pointer place-items-center rounded-full px-2.5 text-sm font-semibold text-muted transition-colors hover:text-ink aria-pressed:bg-ink aria-pressed:text-white sm:px-3.5"
        >
          {label}
        </button>
      ))}
    </div>
  );
}
