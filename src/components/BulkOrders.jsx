import { Briefcase, Cake, CheckCircle2, Gem, Heart, MessageCircle, PartyPopper, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { toDateInputValue } from '../lib/format.js';
import { validateEnquiry } from '../lib/validation.js';
import { buildEnquiryMessage } from '../lib/whatsapp.js';
import Button from './Button.jsx';
import Field from './Field.jsx';
import Photo from './Photo.jsx';
import { useWhatsAppForm } from './useWhatsAppForm.js';

const occasionIcons = {
  birthday: Cake,
  wedding: Heart,
  engagement: Gem,
  family: Users,
  corporate: Briefcase,
  other: PartyPopper,
};

const initialValues = {
  name: '',
  phone: '',
  functionType: '',
  eventDate: '',
  guests: '',
  foodPreference: '',
  foodItems: '',
  location: '',
  instructions: '',
};

function FoodPreference({ name, value, error, onChange }) {
  const { t } = useLanguage();

  return (
    <fieldset aria-describedby={error ? 'food-preference-error' : undefined}>
      <legend className="mb-1.5 text-sm font-medium">{t.bulk.foodPreference}</legend>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2">
        {Object.entries(t.bulk.preferences).map(([id, label]) => (
          <label
            key={id}
            className="grid min-h-12 cursor-pointer place-items-center rounded-xl border border-gray-300 px-3 text-sm font-medium whitespace-nowrap transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark"
          >
            <input
              type="radio"
              name={name}
              value={id}
              checked={value === id}
              onChange={onChange}
              className="sr-only"
            />
            {label}
          </label>
        ))}
      </div>
      {error && <p id="food-preference-error" className="mt-1.5 text-sm font-medium text-nonveg">{error}</p>}
    </fieldset>
  );
}

function EnquiryForm() {
  const { t } = useLanguage();
  const { formRef, onSubmit, register, sentUrl } = useWhatsAppForm({
    initialValues,
    validate: validateEnquiry,
    buildMessage: buildEnquiryMessage,
  });

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="enquiry-title"
      className="rounded-card bg-white p-5 text-ink shadow-2xl sm:p-8"
    >
      <h3 id="enquiry-title" className="text-2xl font-semibold">{t.bulk.formTitle}</h3>
      <p className="mt-2 text-muted">
        {t.bulk.formText}
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label={t.form.name} autoComplete="name" {...register('name')} />
        <Field label={t.form.phone} type="tel" inputMode="tel" autoComplete="tel" {...register('phone')} />
        <Field as="select" label={t.bulk.functionType} {...register('functionType')}>
          <option value="">{t.bulk.choose}</option>
          {Object.entries(t.bulk.functionTypes).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </Field>
        <Field label={t.bulk.eventDate} type="date" min={toDateInputValue(new Date())} {...register('eventDate')} />
        <Field label={t.bulk.guests} type="number" min="1" step="1" inputMode="numeric" {...register('guests')} />
        <FoodPreference {...register('foodPreference')} />
        <Field
          as="textarea"
          rows={2}
          label={t.bulk.foodItems}
          placeholder={t.bulk.foodItemsExample}
          className="sm:col-span-2"
          {...register('foodItems')}
        />
        <Field label={t.bulk.location} className="sm:col-span-2" {...register('location')} />
        <Field
          as="textarea"
          rows={2}
          label={t.bulk.instructions}
          optional
          className="sm:col-span-2"
          {...register('instructions')}
        />
      </div>
      <Button type="submit" className="mt-6 w-full">
        <MessageCircle aria-hidden="true" className="size-5" />
        {t.bulk.submit}
      </Button>
      {sentUrl && (
        <p role="status" className="mt-4 flex gap-2 rounded-xl bg-cream p-4 text-sm">
          <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-veg" />
          <span>
            {t.bulk.sentText}{' '}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{t.form.openWhatsApp}</a>
          </span>
        </p>
      )}
    </form>
  );
}

export default function BulkOrders() {
  const { t } = useLanguage();

  return (
    <section id="bulk-orders" className="on-dark bg-ink py-20 text-white lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2 className="section-title">{t.bulk.title}</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            {t.bulk.text}
          </p>
          <Photo
            src="images/sections/catering.webp"
            alt={t.bulk.imageAlt}
            className="mt-10 aspect-[16/10] rounded-card"
          />
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 min-[26rem]:grid-cols-2">
            {Object.entries(occasionIcons).map(([id, Icon]) => (
              <li key={id} className="flex items-center gap-3 font-medium">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0 text-brand" />
                {t.bulk.occasions[id]}
              </li>
            ))}
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
