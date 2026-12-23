# SeasonOne

Website for SeasonOne, an entertainment café in Charni Road, Mumbai.
Built with React, Vite, Tailwind CSS, Motion, Lucide React and React Router DOM.

## Run

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # production build in dist/
npm run preview   # preview the build on http://127.0.0.1:4173
```

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/experience` | The Experience |
| `/bunker` | The Bunker (bean-bag spaces, Chess, Ludo, UNO) |
| `/menu` | Menu and WhatsApp ordering |
| `/offers` | Offers |
| `/visit` | Visit Us (address, phone, WhatsApp, hours) |

## Edit the content

All text and data live in `src/data/`:

| File | What it holds |
|---|---|
| `siteContent.js` | Business details: address, phone, WhatsApp, hours, maps |
| `showcase.js` | Homepage sections after the hero |
| `menu.js` | Menu items, prices, add-ons |
| `offers.js` | Offers |
| `booking.js` | Booking form types |

### Still pending from the café

The site never invents these values. Each one shows a placeholder until the real value is added in `src/data/siteContent.js`:

- Homepage headline (`headline: null`)
- Exact address
- Phone number
- WhatsApp number (digits with country code, e.g. `9198XXXXXXXX`)
- Opening hours
- Verified menu items and prices
- Verified offers
- Real photos — see `ASSETS.md`

Until the WhatsApp number is added, WhatsApp buttons open WhatsApp with the message ready to send. The visitor picks the chat.

Booking is an enquiry only. It shows no confirmed booking and takes no payment.

## Deploy to Cloudflare Pages

1. Connect the repository to Cloudflare Pages.
2. Root directory: leave empty (repository root).
3. Build command: `npm run build`
4. Build output directory: `dist`

`public/_redirects` handles the page routes after deploy.
