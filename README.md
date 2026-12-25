# Bawani Fast Food Center

Customer-facing restaurant website: menu with filters, cart, WhatsApp ordering and
bulk order enquiries. React, Vite and Tailwind CSS. No backend and no online payment.

    npm install
    npm run dev        # http://localhost:5173
    npm run build      # production files in dist/

## Before going live

1. `src/data/siteConfig.js`: set the phone and WhatsApp numbers, address, opening
   hours, map and social links. Every value marked PLACEHOLDER needs replacing.
2. `src/data/menuData.js`: set the real dishes, descriptions and prices.
3. `public/images/`: replace the stock photos with the restaurant's own.
4. `src/data/photoCredits.js`: remove a credit once its photo is replaced.
5. `src/data/siteConfig.js`: set `showSampleNotice` to `false`.

## Where things are

- `src/components/`: one file per page section, plus shared pieces such as `Button`,
  `Field`, `Photo` and `QuantityStepper`
- `src/context/CartContext.jsx`: cart state, saved in the visitor's browser
- `src/lib/whatsapp.js`: the text of the order and enquiry messages
- `src/lib/validation.js`: form rules
- `src/lib/ingredients.js`: the 3D onion and lime in the hero (Three.js, desktop only)
- `src/lib/gsap.js`, `src/lib/smooth-scroll.js`: animation and smooth scrolling

## Poly Haven 3D assets

    npm run assets -- search food
    npm run assets -- get hamburger_buns --dry-run

Drop `--dry-run` to download into `public/assets/polyhaven/`. All assets are CC0.

## Publishing

The live site is https://bawani-food-center.vercel.app, hosted on Vercel. Pushing to
GitHub does not update it yet. To publish a change, run:

    npx vercel deploy --prod
