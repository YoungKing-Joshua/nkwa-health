# Nkwa Health Clinic: design brief

## What is in this folder

- reference/fullpage-reference.png: the FEEL we want for the whole site
  (photographic hero, real photos, filled service icons, tinted section
  bands, floating service strip).
- reference/hero-chatgpt-nkwa.png: the hero look (real photo, clean nav,
  service strip floating over the bottom edge).
- layout/V3Home.dc.html, V3Mobile.dc.html: older structure mockups. Section
  order and wording are still useful; the look is superseded by this file.
- layout/V3Login.dc.html: staff login look.

## How to use them

Take the feel, not the density. The full-page reference is crowded and looks
AI-made: too many elements, too many labels, too little air. Match its
atmosphere (photos, colour, soft depth) but build a calmer page.

## Feel

Calm, modern, trustworthy. Premium healthcare, not a template.
Generous whitespace and soft depth. Real photography.

## Less is more

- Few elements per section: one heading, one short paragraph at most,
  one clear action.
- No decorative eyebrow pills or repeated small labels above headings.
  Do not invent claims (ratings, awards, "same-week visits").
- More space between sections (about 80px on mobile, 112px on desktop).
- One primary action per section. No duplicated links just to fill space.
- Lists stay short: 3 points, not 6.

## Look

- Real photos only, no cartoons or illustrations. No visible logos or
  watermarks. Saved locally and credited (public/images/site/CREDITS.md).
- Service icons are solid: white glyph on a green gradient tile.
- Alternate section backgrounds so the page has rhythm: white, tinted
  sage, white, tinted mint, then the booking band.
- Hero: photo fills the hero and fades to white behind the text. Clean
  straight bottom edge by default; the soft curve is a single switch
  (heroCurvedEdge in resources/js/components/site/settings.ts).
- Service strip floats over the bottom of the hero.
- Soft layered shadows instead of hard borders. Large rounded shapes.
- Gentle hover and focus states. Restrained motion only.

## Pages

Home, Services (detail per service), Doctors (full team),
Contact and book (form, hours, address, map placeholder).
Every nav link and every "Learn more" or "View all" button goes somewhere real.

## Tokens

Green #176B59, forest #244B45, sage #E6F1EC, lime #CDEB6B, ink #16302B.
Headings Manrope, body Inter. Pill buttons, 16px+ card radius.

## Rules

- Mobile-first (works at 390px), 44px touch targets.
- Good contrast, visible focus rings.
- Content is sample/fictional. Phone, address and emergency number are
  .env placeholders (CLINIC_*).
- Stock photos of people are placeholders: never present them as the
  clinic's real staff or patients.
