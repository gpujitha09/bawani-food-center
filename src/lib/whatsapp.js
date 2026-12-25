import { siteConfig } from '../data/siteConfig.js';
import { languages, translations } from '../i18n/index.js';
import { formatDate, formatPrice } from './format.js';
import { parseIndianMobile } from './validation.js';

export function whatsappUrl(message) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const formatPhone = (phone) => `+91 ${parseIndianMobile(phone)}`;

// Both messages are written in the language the customer is using.
// *text* is WhatsApp's bold.
export function buildOrderMessage({ customer, lines, total }, language) {
  const { message: m } = translations[language];
  return [
    `*${m.orderTitle}*`,
    '',
    `${m.name}: ${customer.name.trim()}`,
    `${m.phone}: ${formatPhone(customer.phone)}`,
    '',
    `*${m.items}*`,
    ...lines.map(({ item, quantity }, index) =>
      `${index + 1}. ${item.name[language]} x ${quantity} = ${formatPrice(item.price * quantity)}`),
    '',
    `*${m.total}: ${formatPrice(total)}*`,
    '',
    m.orderEnd,
  ].join('\n');
}

export function buildEnquiryMessage(values, language) {
  const { message: m, bulk } = translations[language];
  const { locale } = languages.find(({ id }) => id === language);
  const instructions = values.instructions.trim();
  return [
    `*${m.enquiryTitle}*`,
    '',
    `${m.name}: ${values.name.trim()}`,
    `${m.phone}: ${formatPhone(values.phone)}`,
    '',
    `*${m.event}*`,
    `${m.functionType}: ${bulk.functionTypes[values.functionType]}`,
    `${m.date}: ${formatDate(values.eventDate, locale)}`,
    `${m.guests}: ${Number(values.guests)}`,
    `${m.location}: ${values.location.trim()}`,
    '',
    `*${m.food}*`,
    `${m.preference}: ${bulk.preferences[values.foodPreference]}`,
    `${m.items}: ${values.foodItems.trim()}`,
    ...(instructions ? ['', `${m.instructions}: ${instructions}`] : []),
    '',
    m.enquiryEnd,
  ].join('\n');
}
