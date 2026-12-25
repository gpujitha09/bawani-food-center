import { toDateInputValue } from './format.js';

// Accepts 98765 43210, 09876543210 and +91 98765-43210. Returns the ten digits,
// or null when it is not an Indian mobile number.
export function parseIndianMobile(value) {
  const match = value.replace(/[\s()-]/g, '').match(/^(?:\+?91|0)?([6-9]\d{9})$/);
  return match ? match[1] : null;
}

function validateContact({ name, phone }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Enter your name.';
  if (!phone.trim()) errors.phone = 'Enter your phone number.';
  else if (!parseIndianMobile(phone)) errors.phone = 'Enter a 10-digit Indian mobile number.';
  return errors;
}

export const validateCustomer = validateContact;

export function validateEnquiry(values, today = toDateInputValue(new Date())) {
  const errors = validateContact(values);
  const guests = Number(values.guests);
  if (!values.functionType) errors.functionType = 'Choose the type of function.';
  if (!values.eventDate) errors.eventDate = 'Choose the event date.';
  else if (values.eventDate < today) errors.eventDate = 'Choose today or a later date.';
  if (!values.guests) errors.guests = 'Enter the number of guests.';
  else if (!Number.isInteger(guests) || guests < 1) errors.guests = 'Enter a whole number, 1 or more.';
  if (!values.foodPreference) errors.foodPreference = 'Choose veg, non-veg or both.';
  if (!values.foodItems.trim()) errors.foodItems = 'List the food items you would like.';
  if (!values.location.trim()) errors.location = 'Enter the event location.';
  return errors;
}
