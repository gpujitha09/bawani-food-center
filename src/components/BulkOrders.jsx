import { Briefcase, Cake, CheckCircle2, Gem, Heart, MessageCircle, PartyPopper, Users } from 'lucide-react';
import { toDateInputValue } from '../lib/format.js';
import { validateEnquiry } from '../lib/validation.js';
import { buildEnquiryMessage } from '../lib/whatsapp.js';
import Button from './Button.jsx';
import Field from './Field.jsx';
import Photo from './Photo.jsx';
import { useWhatsAppForm } from './useWhatsAppForm.js';

const occasions = [
  { icon: Cake, name: 'Birthday parties', option: 'Birthday party' },
  { icon: Heart, name: 'Weddings', option: 'Wedding' },
  { icon: Gem, name: 'Engagements', option: 'Engagement' },
  { icon: Users, name: 'Family functions', option: 'Family function' },
  { icon: Briefcase, name: 'Corporate events', option: 'Corporate event' },
  { icon: PartyPopper, name: 'Other special occasions', option: 'Other special occasion' },
];

const foodPreferences = ['Veg', 'Non-veg', 'Both'];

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

function FoodPreference({ value, error, onChange }) {
  return (
    <fieldset aria-describedby={error ? 'food-preference-error' : undefined}>
      <legend className="mb-1.5 text-sm font-medium">Food preference</legend>
      <div className="grid grid-cols-3 gap-2">
        {foodPreferences.map((option) => (
          <label
            key={option}
            className="grid min-h-12 cursor-pointer place-items-center rounded-xl border border-gray-300 px-1 text-sm font-medium whitespace-nowrap transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark"
          >
            <input
              type="radio"
              name="foodPreference"
              value={option}
              checked={value === option}
              onChange={onChange}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
      {error && <p id="food-preference-error" className="mt-1.5 text-sm font-medium text-nonveg">{error}</p>}
    </fieldset>
  );
}

function EnquiryForm() {
  const { values, errors, formRef, onChange, onSubmit, register, sentUrl } = useWhatsAppForm({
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
      <h3 id="enquiry-title" className="text-2xl font-semibold">Bulk order enquiry</h3>
      <p className="mt-2 text-muted">
        Tell us about your event. The restaurant will confirm the final menu and pricing with you.
      </p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field label="Your name" autoComplete="name" {...register('name')} />
        <Field label="Phone number" type="tel" inputMode="tel" autoComplete="tel" {...register('phone')} />
        <Field as="select" label="Function type" {...register('functionType')}>
          <option value="">Choose one</option>
          {occasions.map(({ option }) => <option key={option}>{option}</option>)}
        </Field>
        <Field label="Event date" type="date" min={toDateInputValue(new Date())} {...register('eventDate')} />
        <Field label="Number of guests" type="number" min="1" step="1" inputMode="numeric" {...register('guests')} />
        <FoodPreference value={values.foodPreference} error={errors.foodPreference} onChange={onChange} />
        <Field
          as="textarea"
          rows={2}
          label="Food items you need"
          placeholder="For example: veg noodles, chicken 65, rumali roti"
          className="sm:col-span-2"
          {...register('foodItems')}
        />
        <Field label="Event location" className="sm:col-span-2" {...register('location')} />
        <Field
          as="textarea"
          rows={2}
          label="Additional instructions"
          optional
          className="sm:col-span-2"
          {...register('instructions')}
        />
      </div>
      <Button type="submit" className="mt-6 w-full">
        <MessageCircle aria-hidden="true" className="size-5" />
        Send Enquiry on WhatsApp
      </Button>
      {sentUrl && (
        <p role="status" className="mt-4 flex gap-2 rounded-xl bg-cream p-4 text-sm">
          <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-veg" />
          <span>
            Your enquiry is ready. Press send in WhatsApp. If it did not open,{' '}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">open it here</a>.
          </span>
        </p>
      )}
    </form>
  );
}

export default function BulkOrders() {
  return (
    <section id="bulk-orders" className="on-dark bg-ink py-20 text-white lg:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <h2 className="section-title">Planning a Function? We&apos;ve Got the Food Covered!</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-300">
            From family gatherings to special celebrations, get delicious food prepared for your occasions.
            Contact us for bulk food orders.
          </p>
          <Photo
            src="images/sections/catering.webp"
            alt="Buffet table with serving dishes at a function"
            className="mt-10 aspect-[16/10] rounded-card"
          />
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-5 min-[26rem]:grid-cols-2">
            {occasions.map(({ icon: Icon, name }) => (
              <li key={name} className="flex items-center gap-3 font-medium">
                <Icon aria-hidden="true" strokeWidth={1.75} className="size-6 shrink-0 text-brand" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
