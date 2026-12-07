# Ajoba Gods Gift Shack — website

Website for **Ajoba Gods Gift Shack**, a beach shack on Querim (Keri) beach at the northern tip of Goa.
Open every day, 8 AM – 11 PM. WhatsApp +91 84118 20663 · call +91 74995 48363 · Instagram [@ajoba_god_gift](https://www.instagram.com/ajoba_god_gift/).

The concept is **“a day at Ajoba”**:

- **The hero is the clock.** It's an animated SVG drawing of Querim beach. Scrolling runs the clock from 8 AM to 11 PM: the sun crosses the sky and sets into the Arabian Sea, and the sky turns gold, then pink, then dark. At night the shack's string lights come on and the stars come out.
- **Five chapters follow the day:** breakfast, lunch from the sea, sunbed afternoon, sunset drinks and dinner under the lights. The page colour follows the sky as you scroll through them.
- **Reviews:** real Google reviews as taped notes in a drag-to-scroll carousel.
- **Seating:** "three ways to spend the day".
- **Celebrations:** a planner with twinkling lights that writes a WhatsApp message.
- **Gallery:** a strip of guest photos.
- **Find us:** a hand-drawn map that draws itself.
- **Menu (`/menu`, Russian at `/ru/menu`):** Ajoba's own menu (386 dishes and drinks), styled like the shack's orange menu card, with section chips and search. The Russian page shows each Russian name with the English name underneath, so guests can point and order.
- **Table card (`/table-card`):** a printable A5 card (two per A4 sheet) with two QR codes: the menu, and the shack's Google review link. Not linked from the site and not in the sitemap.

Everything also works with reduced motion and without JavaScript: content stays visible, the hero shows a still golden-hour scene, and the menu search is the only feature that needs JavaScript.

## Stack

[Astro 7](https://astro.build) (static output) · [GSAP](https://gsap.com) + ScrollTrigger · [Lenis](https://lenis.darkroom.engineering) smooth scroll · `astro:assets` + sharp for images · Bricolage Grotesque (self-hosted variable font in `public/fonts`) + Kalam.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview
```

### Where things live

| What | File |
| --- | --- |
| Name, phone, WhatsApp, hours, map links, Google rating | `src/data/site.ts` |
| Menu in English and Russian (dishes, prices, badges) | `src/data/menu.ts` |
| Menu page (both languages) | `src/components/MenuPage.astro` |
| Printable table card with QR codes | `src/pages/table-card.astro` |
| Google reviews shown on the site | `src/data/reviews.ts` |
| Photos and their alt text | `src/data/photos.ts`, `src/assets/photos/` |
| Day chapters (text, dishes, photos, colours) | `src/components/Day.astro` |
| Hero beach scene (SVG) | `src/components/Hero.astro` |
| All animation and interactions | `src/scripts/motion.ts` |
| Styles | `src/styles/global.css` |
| Social preview image | `scripts/og.mjs` → `public/og.jpg` |
| Photo preparation | `scripts/photos.mjs` |

## Sources (December 2026)

- **Name, address, coordinates, rating (4.7 from 48 reviews):** the shack's Google Maps listing (place ID `ChIJ_wAG9c7vvzsR2hPaiETgSJk`). The name is written exactly as it appears on Google Maps.
- **Hours: 8 AM – 11 PM daily,** as the owner gave them. ⚠️ The Google listing still shows the wrong hours: "8 AM – 12 PM" on most days.
- **WhatsApp, phone and Instagram:** printed on the shack's own menu cover.
- **Google review link:** `https://maps.app.goo.gl/hXNUmD89J6Pdm2M2A`, given by the owner and used exactly as given (footer, the "Write a review" button and the table card). It opens the shack's Google Maps page; guests tap Reviews → Write a review there.
- **Reviews:** real Google Maps reviews, copied word for word. "…" marks where a review was shortened. Each one links to the original.
- **Photos:** every photo was taken by guests and posted on the shack's Google Maps listing. They were cropped and gently colour-graded by `scripts/photos.mjs`, and the footer credits "our guests on Google Maps".
- **Menu and prices:** the shack's own printed menu, *AJOBA GOD GIFT — English & Russian menu* (December 2026), English and Russian. Prices are exactly as printed. On the website:
  - Spellings are corrected, for example Recheado (printed "Rechardo"), Frutti di Mare, Pomodoro, Daiquiri, Blue Hawaiian, Mackerel, Mussels, Absolut, Jack Daniel's, Hoegaarden. "Chilly" is written "Chilli".
  - The Whisky list, printed twice, appears once.
  - "Squid Butter Garlic Chonak Fry" is shown as two dishes, Squid Butter Garlic and Chonak Fry, as the Russian line suggests.
  - Hawaiian pizza is listed as "chicken, pineapple, cheese". The printed menu says "chicken salad".
  - **Shark is left off** the website (some shark species are protected in India). It stays on the printed menu.
  - Fish and seafood are "By size", as printed. Spirits are 60 ml, as printed.
  - Badges: "must try" (marked on the printed menu: golden fried prawns and calamari), "house special" (the Ajoba God Gift Special Breakfast and the Ajoba Special mocktail), and "guests' pick" on dishes Ajoba's Google reviewers praise by name.
  - The menu's food photos look like stock images, so they aren't used.

## Owner checklist

1. **Check these menu items** in `src/data/menu.ts`. They're shown as printed, but look like mistakes:
   - **"Cabu"** (rum), **"Tickle"** (gin) and **"People's"** (beer): names we couldn't identify.
   - **Stranger & Sons gin at ₹150**: cheaper than Blue Riband (₹220).
   - **Mare 'n' Monti pasta at ₹400**: the same price as Al Funghi, though it has prawns.
   - **Two seafood pizzas** with the same toppings: "Polloe Seafood Cheese Pizza" at ₹550 and "Seafood Cheese Pizza" at ₹750.
   - **Hawaiian pizza**: the website says "chicken". Is it chicken salami?
   - Fix the same points on the printed menu, and split "Squid Butter Garlic Chonak Fry" into two lines there.

   When prices change, edit `src/data/menu.ts`. Each dish has its English (`name`) and Russian (`ru`) name, so both menu pages update together.
2. **Print the table cards** from `/table-card` and put one on every table. They are the easiest way to get more Google reviews.
3. **Fix the hours on Google.** In Google Business Profile, set 8 AM – 11 PM for every day. Google currently tells people the shack closes at noon.
4. **Add the website and phone number** to the Google listing.
5. **Photos:** the site uses guests' Google Maps photos. Replace them with the owner's own photos when possible, by putting new files in `src/assets/photos/` with the same names. Good shots to take: breakfast, the fresh catch on ice, sunset from the shack, and the lights at night.
6. **Sunbed charges:** the site asks guests to check sunbed charges with the team, because one review complains about an unexpected seating charge. If there's a fixed policy (for example "free with food"), put it in `src/components/Sit.astro`.
7. **Update the Google rating** in `src/data/site.ts` now and then. It was 4.7 from 48 reviews on 7 Dec 2026.
8. **Custom domain:** set `SITE_URL` in the hosting environment, and update the sitemap line in `public/robots.txt`.

## Deploying

**Live at https://querim-cafe.vercel.app.** It's on Vercel (lyvena/ajoba-gods-gift-shack), connected to this GitHub repo, so every push to `main` deploys. The old address ajoba-gods-gift-shack.vercel.app still works too.

This is a static site, so any static host works. On Vercel, import the repo: the framework is detected as Astro, and `vercel.json` adds security and cache headers. Until `SITE_URL` is set, the canonical URLs assume `https://querim-cafe.vercel.app`.
