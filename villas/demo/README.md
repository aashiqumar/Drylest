# Sri Lanka Boutique Villa Template — Tropical Modernism Edition

A luxury, mobile-first direct-booking landing page engineered for **Sri Lankan Boutique Villas, Cabanas, Eco-Lodges, and Chalets** by **Drylest (Pvt) Ltd**.

Benchmarked against world-class tropical hospitality brands (**Amangalla**, **Resplendent Ceylon**, **Santani Wellness**, **Teardrop Hotels / Geoffrey Bawa**, **Bambu Indah**, and **Habitas**), paired with a zero-backend **Direct WhatsApp Availability & 10% Savings Calculator**.

## Launch a Custom Client Preview in Under 5 Minutes

1. Copy this entire folder into `/Users/aashiqumar/Documents/Drylest/Drylest/villas/<client-slug>/`.
2. Open **`js/content.js`** and update:
   - `brand` (villa name, monogram, location, coordinates, address, Google Maps URL)
   - `contact.whatsappNumber` (owner's `947XXXXXXXX` number) & `phoneDisplay`
   - `reviews` (their real Google star rating, review count, and 3 best Google reviews)
   - `suites` (their actual room/cabana names and USD/LKR rates)
   - `experiences` (nearest attractions to their hub: Ella, Mirissa, Weligama, Galle, Sigiriya, etc.)
3. *(Optional)* Swap the photos inside `images/` with the villa's real Google Maps / Instagram photos using the same filenames.
4. Commit & push `Drylest` to `main` → auto-deploys via Cloudflare Workers Builds to `https://drylest.site/villas/<client-slug>/`.

## Architecture

- `index.html` — Semantic page shell, hidden `.skip-link`, `LodgingBusiness` JSON-LD container, Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`, `DM Mono`).
- `js/content.js` — **Single config file** holding every word, rate, review, and contact detail.
- `js/render.js` — Builds the DOM from `content.js`, powers the live `USD / LKR` currency toggle, calculates exact nights & 10% OTA savings, and generates pre-filled `wa.me` direct-booking messages.
- `js/animations.js` — Zero-dependency smart hide/reveal masthead, mobile sticky booking bar, and native 120fps IntersectionObserver reveals (zero scroll-hijacking, respects `prefers-reduced-motion`).
- `css/styles.css` — Geoffrey Bawa Tropical Modernism tokens (`--linen`, `--sand`, `--canopy`, `--teak`, `--clay`, `--brass`).

## Image Credits (Free Unsplash License — Commercial Use Permitted)

All 7 photographs in `images/` are downloaded from Unsplash under the free Unsplash License (replace with the client's real property photos before final production launch):

- `images/hero-sanctuary.jpg` — `photo-1520250497591-112f2f40a3f4` (Tropical mountain infinity pool sanctuary)
- `images/suite-pool-villa.jpg` — `photo-1613490493576-7fde63acd811` (Modern tropical plaster & timber private pool villa)
- `images/suite-teak-cabana.jpg` — `photo-1582719478250-c89cae4dc85b` (Sunlit warm teak wooden bedroom with garden doors)
- `images/suite-spice-pavilion.jpg` — `photo-1618773928121-c32242e63f39` (Amber-lit luxury king suite)
- `images/story-veranda.jpg` — `photo-1566073771259-6a8506099945` (Golden-hour timber veranda & poolside deck)
- `images/experience-ella.jpg` — `photo-1566296314736-6eaac1ca0cb9` (Nine Arch Bridge & blue highland train, Ella, Sri Lanka)
- `images/evening-pavilion.jpg` — `photo-1571896349842-33c89424de2d` (Twilight reflection pool & open-air pavilion)
