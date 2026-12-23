# SeasonOne — Asset checklist

Only real SeasonOne photographs belong in this folder structure. Do not add stock
or AI-generated images and present them as the café.

## Provided

| Slot | File | Used on |
|---|---|---|
| Homepage hero | `public/images/hero/home-hero.webp` | Home (full-screen background, preloaded) |
| Homepage celebrations section | `public/images/hero/home-hero.webp` (reused) | Home — section 01 photo (client party photo). A dedicated celebration photo is welcome. |
| Homepage private screenings section | `public/images/bunker/home-screening.webp` | Home — section 02 photo (couple holding drinks in front of the screen, client photo). |
| Bunker — Saturday Night Rave | `public/images/bunker/saturday-rave-bunker.jpg` | Bunker — section 02 photo (crowd at the Saturday Night Rave with live DJ and LED screen, client photo). |
| Homepage group experiences section | `public/images/food/seasonone-mocktails.jpg` | Home — section 03 photo, Bunker normal dining card, and mocktail menu cards (four mocktails on a wooden table, client photo). |
| Experience — OTT screen | `public/images/interior/experience-screen.webp` | Experience — section 01 main photo (OTT TV screen on a brick wall, client photo). |
| Experience — movie night | `public/images/interior/experience-friends.webp` | Experience — section 02 main photo (friends on bean bags watching a projector under the SeasonOne neon sign, client photo). |
| Experience — food & beverages | `public/images/food/experience-food.webp` | Experience — "Fuel the binge" section main photo (burger, nachos, fries, pizza and drinks on a wooden table, client photo). |
| Experience — snacks | `public/images/food/experience-snacks.webp` | Experience — section 01 small floating photo (popcorn, two iced drinks and a remote in front of a screen, client photo). |
| Experience — seating & games | `public/images/bunker/bunker-seating.webp` | Experience — "Stay for the next episode" section main photo (bean bags, chess, Ludo, UNO and loft bunker, client photo). |

## Still needed from the café

Save optimised `.webp` or `.avif` files (long edge about 1600–2000 px, under ~300 KB)
with these names, then set `src` for each entry in `src/data/siteContent.js`
(`images` object). Until then, the site shows a clearly marked "photo pending" slot.

| Key in `siteContent.js` | Expected path | Shot needed |
|---|---|---|
| `bunkerInterior` | `public/images/bunker/bunker-interior.webp` | Upper bunker, all four bean-bag spaces visible |
| `bunkerGames` | `public/images/bunker/bunker-games.webp` | Chess, Ludo and UNO setup |
| `visitExterior` | `public/images/interior/visit-exterior.webp` | Café exterior / entrance |
| `visitInterior` | `public/images/interior/visit-interior.webp` | Main interior seating |

Dish photos: add each file under `public/images/food/` and use the path in
`image` for that item in `src/data/menu.js`.

Branding: the current wordmark and favicon (`public/favicon.svg`) are a simple
placeholder identity. Replace them when the approved SeasonOne logo is supplied.
