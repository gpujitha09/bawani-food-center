import { siteConfig } from '../data/siteConfig.js';
import { formatDate, formatPrice } from './format.js';
import { parseIndianMobile } from './validation.js';

export function whatsappUrl(message = `Hello ${siteConfig.name}, I would like to place an order.`) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const formatPhone = (phone) => `+91 ${parseIndianMobile(phone)}`;

// *text* is WhatsApp's bold.
export function buildOrderMessage({ customer, lines, total }) {
  return [
    `*New order for ${siteConfig.name}*`,
    '',
    `Name: ${customer.name.trim()}`,
    `Phone: ${formatPhone(customer.phone)}`,
    '',
    '*Items*',
    ...lines.map(({ item, quantity }, index) =>
      `${index + 1}. ${item.name} x ${quantity} = ${formatPrice(item.price * quantity)}`),
    '',
    `*Total: ${formatPrice(total)}*`,
    '',
    'Please confirm my order and the final amount.',
  ].join('\n');
}

export function buildEnquiryMessage(values) {
  const instructions = values.instructions.trim();
  return [
    `*Bulk order enquiry for ${siteConfig.name}*`,
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${formatPhone(values.phone)}`,
    '',
    '*Event details*',
    `Function: ${values.functionType}`,
    `Date: ${formatDate(values.eventDate)}`,
    `Guests: ${Number(values.guests)}`,
    `Location: ${values.location.trim()}`,
    '',
    '*Food*',
    `Preference: ${values.foodPreference}`,
    `Items: ${values.foodItems.trim()}`,
    ...(instructions ? ['', `Additional instructions: ${instructions}`] : []),
    '',
    'Please confirm the menu and pricing.',
  ].join('\n');
}
