import { en } from './en.js';
import { te } from './te.js';

// To add a language: create its file, then list it here and add its text to
// siteConfig.js and menuData.js.
export const languages = [
  { id: 'en', label: 'EN', name: 'English', locale: 'en-IN' },
  { id: 'te', label: 'తెలుగు', name: 'తెలుగు', locale: 'te-IN' },
];

export const defaultLanguage = 'en';
export const translations = { en, te };
