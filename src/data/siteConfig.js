// Everything the restaurant owner needs to change lives in this file and in
// menuData.js. Values marked PLACEHOLDER must be replaced before going live.
// Text with `en` and `te` is shown in English and Telugu: change both.
export const siteConfig = {
  // Check the Telugu spelling against the restaurant's own signboard.
  name: { en: 'Bawani Fast Food Center', te: 'భవాని ఫాస్ట్ ఫుడ్ సెంటర్' },
  shortName: { en: 'Bawani', te: 'భవాని' },
  tagline: { en: 'Fast Food Center', te: 'ఫాస్ట్ ఫుడ్ సెంటర్' },

  // PLACEHOLDER. phoneDisplay is what visitors see. phoneLink and whatsappNumber
  // need the country code; whatsappNumber is digits only, e.g. '91XXXXXXXXXX'.
  phoneDisplay: '+91 00000 00000',
  phoneLink: '+910000000000',
  whatsappNumber: '910000000000',

  // PLACEHOLDER
  address: {
    en: ['Shop number and street', 'Area and landmark', 'City, State, PIN code'],
    te: ['షాప్ నంబర్, వీధి', 'ప్రాంతం, ల్యాండ్‌మార్క్', 'నగరం, రాష్ట్రం, పిన్ కోడ్'],
  },

  // PLACEHOLDER. Add more rows if hours differ by day.
  openingHours: [
    {
      days: { en: 'Monday to Sunday', te: 'సోమవారం నుంచి ఆదివారం వరకు' },
      time: { en: 'Hours to be confirmed', te: 'వేళలు త్వరలో తెలియజేస్తాం' },
    },
  ],

  // PLACEHOLDER. In Google Maps choose Share > Embed a map and paste the src URL.
  // While this is empty, the site shows a panel in place of the map.
  mapEmbedUrl: '',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Bawani+Fast+Food+Center',

  // PLACEHOLDER. Paste full profile links. Empty ones show as inactive icons.
  social: { instagram: '', facebook: '', youtube: '' },

  // Shows the "sample menu and prices" note. Set to false once they are real.
  showSampleNotice: true,
};
