import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { siteConfig } from '../data/siteConfig.js';
import { whatsappUrl } from '../lib/whatsapp.js';
import Button from './Button.jsx';

function Detail({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4 border-t border-line py-5">
      <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-6 shrink-0 text-brand-dark" />
      <div>
        <h3 className="font-semibold">{title}</h3>
        <div className="mt-1 leading-relaxed text-gray-600">{children}</div>
      </div>
    </div>
  );
}

function Map() {
  const { t } = useLanguage();

  if (siteConfig.mapEmbedUrl) {
    return (
      <iframe
        src={siteConfig.mapEmbedUrl}
        title={t.contact.mapTitle}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-full min-h-96 w-full rounded-card border-0"
      />
    );
  }
  return (
    <div className="grid h-full min-h-96 place-items-center rounded-card bg-white p-8 text-center shadow-soft">
      <div>
        <span className="mx-auto grid size-20 place-items-center rounded-full bg-brand">
          <MapPin aria-hidden="true" strokeWidth={1.75} className="size-9" />
        </span>
        <p className="mt-6 text-xl font-semibold">{t.contact.mapTitle}</p>
        <p className="mx-auto mt-2 max-w-xs text-muted">{t.contact.mapText}</p>
        <Button href={siteConfig.mapLink} external variant="secondary" className="mt-6">{t.contact.openMaps}</Button>
      </div>
    </div>
  );
}

export default function Contact() {
  const { t, pick } = useLanguage();

  return (
    <section id="contact" className="bg-cream py-20 lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="mt-4 text-lg text-gray-600">{pick(siteConfig.name)}</p>
          <div className="mt-8 border-b border-line">
            <Detail icon={Phone} title={t.contact.phone}>
              <a href={`tel:${siteConfig.phoneLink}`} className="inline-block py-1 underline-offset-4 hover:underline">
                {siteConfig.phoneDisplay}
              </a>
            </Detail>
            <Detail icon={MapPin} title={t.contact.address}>
              <address className="not-italic">
                {pick(siteConfig.address).map((line) => <span key={line} className="block">{line}</span>)}
              </address>
            </Detail>
            <Detail icon={Clock} title={t.contact.hours}>
              {siteConfig.openingHours.map(({ days, time }) => <p key={days.en}>{pick(days)}: {pick(time)}</p>)}
            </Detail>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={whatsappUrl(t.message.greeting)} external>
              <MessageCircle aria-hidden="true" className="size-5" />
              {t.contact.whatsapp}
            </Button>
            <Button href={`tel:${siteConfig.phoneLink}`} variant="secondary">
              <Phone aria-hidden="true" className="size-5" />
              {t.contact.call}
            </Button>
          </div>
        </div>
        <Map />
      </div>
    </section>
  );
}
