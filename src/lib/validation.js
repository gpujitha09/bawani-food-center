import { toDateInputValue } from './format.js';

// Accepts 98765 43210, 09876543210 and +91 98765-43210. Returns the ten digits,
// or null when it is not an Indian mobile number.
export function parseIndianMobile(value) {
  const match = value.replace(/[\s()-]/g, '').match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

// The validators return { fieldName: errorCode }. The text for each code is in
// src/i18n, under errors.
function validateContact({ name, phone }) {
  const errors = {};
  if (!name.trim()) errors.name = 'nameRequired';
  if (!phone.trim()) errors.phone = 'phoneRequired';
  else if (!parseIndianMobile(phone)) errors.phone = 'phoneInvalid';
  return errors;
}

export const validateCustomer = validateContact;

export function validateEnquiry(values, today = toDateInputValue(new Date())) {
  const errors = validateContact(values);
  const guests = Number(values.guests);
  if (!values.functionType) errors.functionType = 'functionTypeRequired';
  if (!values.eventDate) errors.eventDate = 'eventDateRequired';
  else if (values.eventDate < today) errors.eventDate = 'eventDatePast';
  if (!values.guests) errors.guests = 'guestsRequired';
  else if (!Number.isInteger(guests) || guests < 1) errors.guests = 'guestsInvalid';
  if (!values.foodPreference) errors.foodPreference = 'foodPreferenceRequired';
  if (!values.foodItems.trim()) errors.foodItems = 'foodItemsRequired';
  if (!values.location.trim()) errors.location = 'locationRequired';
  return errors;
}
