# SeasonOne — Netflix + College + Chill

Cinematic six-page website for SeasonOne, an entertainment café in Charni Road,
Mumbai. Built with React, Vite, Tailwind CSS, Motion, Lucide React and
React Router DOM.

## Run

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # production build in dist/
npm run preview   # preview the production build on http://127.0.0.1:4173
```

## Pages

| Route | Page |
|---|---|
| `/` | Home — cinematic hero, three experience sections, booking enquiry, offers, visit and footer |
| `/experience` | The Experience |
| `/bunker` | The Bunker (four bean-bag spaces, Chess, Ludo, UNO) |
| `/menu` | Menu & Ordering (category sidebar/pills, live search, veg / non-veg filter, quick view with add-ons, order tray and WhatsApp checkout) |
| `/offers` | Offers (real loading skeleton, progress button) |
| `/visit` | Visit Us (address, phone, WhatsApp, directions, hours) |

Each page scrolls inside its own viewport container, so the app keeps a
full-screen layout without clipping content on small screens.

## Content status — what is real and what is still pending

Confirmed by the café documents and used as-is:
SeasonOne name, tagline, Charni Road / Mumbai, OTT entertainment, screens,
comfortable seating, food and beverages, upper-level bunker with four bean-bag
spaces, Chess, Ludo, UNO, and the client homepage photo (now in
`public/images/hero/home-hero.webp`).

Still pending (the site never invents these):
homepage headline, verified menu, verified offers, exact address, phone number,
WhatsApp number, opening hours, and the interior/bunker/food photos.

### 1. Homepage headline

`src/data/siteContent.js`

```js
headline: null, // CLIENT_HEADLINE_PENDING
```

The homepage hero now shows the single SeasonOne wordmark (large in the hero,
then travelling into the navbar on scroll) with the tagline underneath, plus
the location label, description and CTAs. `site.headline` stays `null` until the
client supplies an approved headline.

### 2. Menu and ordering

`src/data/menu.js` → `menuData.categories`, `menuData.items` and `menuData.addons`.
The Menu page, quick view, veg / non-veg filter and order tray all read from
this file. Edit dishes, prices (INR), tags, ingredients, images and add-ons
there. Confirm final dishes, prices and taxes with the café before publishing.
Orders open as a WhatsApp message (an order request, not a confirmed order);
the WhatsApp number is still configured in `src/data/siteContent.js`.

### 3. Verified offers

`src/data/offers.js` → `offersData.offers`. Expired offers and offers outside
their `validFrom` / `validUntil` dates are filtered out automatically. With no
verified offers the page shows an elegant empty state. Preview the cards,
skeleton handoff and enquiry button with:

```text
/offers?preview=1
```

### 4. Visit Us details

`src/data/siteContent.js` → `business`.

| Field | Pending marker | When filled |
|---|---|---|
| `address.lines` | `ADDRESS_PENDING` | Address list replaces the pending note |
| `phone.display` + `phone.tel` | `CONTACT_NUMBER_PENDING` | Call button becomes a `tel:` link |
| `whatsapp.number` (digits + country code, e.g. `9198XXXXXXXX`) | `WHATSAPP_NUMBER_PENDING` | WhatsApp opens the café chat directly |
| `hours.entries` | `OPENING_HOURS_PENDING` | Hours table appears |
| `maps.placeUrl` | `null` | Directions use the verified place link |

Until the WhatsApp number is supplied, WhatsApp buttons open WhatsApp's contact
picker with the message ready to send. Directions open Google Maps directions
to "SeasonOne, Charni Road, Mumbai".

### 5. Photographs

See `ASSETS.md`. Put real photos in `public/images/...` and set `src` on the
matching entry in `src/data/siteContent.js`. Missing photos show a labelled
placeholder slot.

### 6. Homepage showcase sections

The three sections after the hero are configured in `src/data/showcase.js`
(labels, headings, copy, lists, food & beverage note and CTA). Headings use
`*asterisks*` to mark red highlight words. They only state confirmed facts and
invite visitors to enquire about bookings, arrangements and combos.

### 7. Booking enquiry — owner flags

`src/data/booking.js` and `src/data/siteContent.js`

- Booking types: Birthday party, Private celebration, Private screening,
  Upper BUNKER booking, Group gathering, Other.
- The form is an enquiry only. It never shows a confirmed reservation and takes
  no payment. The progress button only reports the real action ("WhatsApp opened").
- **OWNER FLAG — `WHATSAPP_NUMBER_PENDING`** (`PENDING.booking`): until
  `business.whatsapp.number` is set to the verified number, the enquiry button
  opens WhatsApp with the prepared message ready to send and the visitor picks
  the chat. Once the number is verified, the same button opens a direct chat
  with SeasonOne with no code change.
- Combos, prices and party packages are intentionally not listed. Add verified
  wording in `src/data/showcase.js` only after the café confirms it.

## Interactions

- One SeasonOne logo for the whole app: a single visible wordmark + tagline
  travels between the measured hero box and the measured navbar box on scroll
  (`src/components/BrandLogo.jsx`). It reverses on scroll up, has no second
  logo, and snaps under reduced motion.
- Centered desktop navigation pill in its own header column, so the logo never
  pushes it off-centre. Mobile uses a menu button with a navigation panel.
- Three editorial homepage sections with alternating media/copy layouts,
  scroll-linked image zoom and scroll-triggered text reveals.
- Section CTAs preset the booking enquiry type and scroll to the form.
- Toggle squash on buttons (`whileTap` spring).
- Magnetic primary CTA on mouse/trackpad only, capped to 10 px.
- Tap-pill glide in desktop and mobile navigation (`layoutId`).
- Page exit → pill glide → page enter, with reduced-motion support.
- Skeleton handoff on Offers while the offers data chunk really loads.
- Progress button on offer enquiries (real progress: opens WhatsApp, copies the message).
- Origin-aware Menu: "Back to …" link, saved category, search and scroll position.
- Expandable search: icon → sliding input, auto-focus, Escape closes, clear/close action.
- Velocity tilt on menu, offer and game cards (disabled on touch / reduced motion).
- Liquid Heart favourites persisted in `localStorage` (`seasonone.favourites.v1`).
- Contact actions have immediate press feedback and open external destinations.

## Accessibility and performance

- Semantic landmarks and headings, skip link, visible focus rings, `aria-pressed`
  on favourites and category pills, labelled search and icon buttons, live
  status messages.
- `prefers-reduced-motion` respected by Motion and CSS animations.
- Each page is a separate lazy-loaded chunk; offers data and its skeleton load
  on demand; hero image is preloaded with high fetch priority; other images are
  lazy-loaded.
- Animations use transform and opacity only.

## Deploy to Cloudflare Pages

1. Connect the repository to Cloudflare Pages.
2. Root directory: `bunkflex` (if the repository root is the parent folder).
3. Build command: `npm run build`
4. Build output directory: `dist`
5. SPA fallback: `public/_redirects` (`/* /index.html 200`) is copied to `dist`.

Direct navigation to all six routes works after deployment because of the
fallback rule. Deployment has not been performed from this workspace.
