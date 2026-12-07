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
- **Menu (`/menu`):** styled like the shack's orange menu card, with section chips and search.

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
| Menu (dishes, prices, "guests' pick" badges) | `src/data/menu.ts` |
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
- **WhatsApp, phone and Instagram:** printed on the shack's own menu cover, from a guest photo on Google Maps.
- **Reviews:** real Google Maps reviews, copied word for word. "…" marks where a review was shortened. Each one links to the original.
- **Photos:** every photo was taken by guests and posted on the shack's Google Maps listing. They were cropped and gently colour-graded by `scripts/photos.mjs`, and the footer credits "our guests on Google Maps".
- **Menu and prices:** Ajoba's own menu isn't published anywhere, so the menu follows the printed menus of its **next-door neighbours on Querim beach**, transcribed from their Google Maps photos:
  - **Sea Face Beach Shack** is the base.
  - **Planet Goa Beach Shack** fills dishes Sea Face doesn't list that Ajoba's reviewers mention: fish fingers, crispy honey chilli potato, prawns chilli, calamari chilli, fish curry rice, recheado mackerel, Goan chilli chicken, and Maggi.
  - Fish and seafood are shown as **market price**, because neither menu prints prices for them ("as per season").
  - Dishes Ajoba's guests praise by name in their reviews carry a "guests' pick" badge.

## Owner checklist

1. **Replace the menu with Ajoba's own dishes and prices** in `src/data/menu.ts`. The current one is borrowed from the neighbours (see above). A photo of each page of Ajoba's menu is enough to update it.
2. **Fix the hours on Google.** In Google Business Profile, set 8 AM – 11 PM for every day. Google currently tells people the shack closes at noon.
3. **Add the website and phone number** to the Google listing.
4. **Photos:** the site uses guests' Google Maps photos. Replace them with the owner's own photos when possible, by putting new files in `src/assets/photos/` with the same names. Good shots to take: breakfast, the fresh catch on ice, sunset from the shack, and the lights at night.
5. **Sunbed charges:** the site asks guests to check sunbed charges with the team, because one review complains about an unexpected seating charge. If there's a fixed policy (for example "free with food"), put it in `src/components/Sit.astro`.
6. **Check the Instagram handle** `ajoba_god_gift`. It was read off the printed menu.
7. **Update the Google rating** in `src/data/site.ts` now and then. It was 4.7 from 48 reviews on 7 Dec 2026.
8. **Custom domain:** set `SITE_URL` in the hosting environment, and update the sitemap line in `public/robots.txt`.

## Deploying

**Live at https://querim-cafe.vercel.app.** It's on Vercel (lyvena/ajoba-gods-gift-shack), connected to this GitHub repo, so every push to `main` deploys. The old address ajoba-gods-gift-shack.vercel.app still works too.

This is a static site, so any static host works. On Vercel, import the repo: the framework is detected as Astro, and `vercel.json` adds security and cache headers. Until `SITE_URL` is set, the canonical URLs assume `https://querim-cafe.vercel.app`.
