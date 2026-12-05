# APSI website

Website for Advanced Physio & Sports Injury (APSI), Islamabad. A light, clinic-style site with photos and plain cards (dark mode is on the moon button). A 3D anatomy figure is used on two pages: "Where it hurts" (the body map, where you tap the sore spot) and Face & scalp (the facial and scalp muscles). The model only downloads when one of those pages opens.

Built with Next.js 16 (App Router, Turbopack), React 19, three.js and GSAP. Scrolling is the browser's own (no smooth-scroll library), which keeps it smooth on laptop graphics and phones.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## How it is put together

The site is a single page with a hash router (`#/treatments`, `#/body-map/knee`, …). React renders the markup for every page once. A plain-JavaScript runtime then drives routing (with the page-change scan), the 3D stage on the two 3D pages, the body map panel and the booking drawer.

| Path | What it holds |
|---|---|
| `app/page.tsx` | Assembles every page section, the 3D stage chrome and the booking drawer |
| `app/globals.css` | All styles. Laptops and wider screens use a fixed 1536 px canvas scaled to the window. Phones and upright tablets get a one-column layout at their real size (the `@media` blocks at the end). `app/layout.tsx` picks the layout with the same query |
| `components/pages/` | One component per page: Home, Treatments, BodyMap, Recovery, Aesthetic (face & scalp), About |
| `lib/content.ts` | Copy and data: body areas, treatments, camera positions, head model labels |
| `lib/runtime.js` | Router, 3D stage (body map and Face & scalp only), body map and booking drawer. Started once by `components/SiteRuntime.tsx` |
| `public/assets/img/stock/` | Stock photos (Unsplash and Pexels models, not patients or staff). Swap in the clinic's own photos here |
| `public/assets/img/team/` | Real photos of the team (Dr. Ali Musa Butt on Home; `apsi-team-session.jpg`, supplied by the clinic, is the one photo on About) |
| `public/assets/anatomy/` | 3D models: `anatomy.*` (full body) and `head.*` (face and scalp muscles, loaded only on the Face & Scalp page) |
| `scripts/build-head-model.mjs` | Regenerates `head.json` / `head.bin` from BodyParts3D |

### Before launch

`lib/runtime.js` starts with a `CONTACT` block that holds the phone and Instagram details and the booking email key. Booking requests are emailed to the clinic's inbox through [Web3Forms](https://web3forms.com/) (free plan, 250 a month); the access key in `CONTACT.bookingKey` is public by design and can only send to that inbox. While it is empty, the booking drawer shows a demo message instead of sending.

### Rebuilding the face & scalp model

```bash
node scripts/build-head-model.mjs .cache/bp3d
```

The script downloads the BodyParts3D meshes it needs into the cache folder you name (ignored by git). It fits them to the full-body model, simplifies them and writes `public/assets/anatomy/head.{json,bin}`. Muscle lists, label anchors and vessel paths are defined at the top of the script.

## Credits

Anatomy models: [BodyParts3D](https://lifesciencedb.jp/bp3d/), © The Database Center for Life Science, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The models are simplified for the web. Nerve and face/scalp vessel paths are schematic, not traced from data. The licence requires this attribution to stay with the site.

Treatment photos: [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/) (free to use, no attribution required). From Pexels: `sports-massage.jpg` ([photo 5888064](https://www.pexels.com/photo/5888064/)), `iastm-tool.jpg` ([photo 27730421](https://www.pexels.com/photo/27730421/)), `band-rehab.jpg` ([photo 4506160](https://www.pexels.com/photo/4506160/)) and `knee-tape.jpg` ([photo 6094040](https://www.pexels.com/photo/6094040/)). Each photo is used in one place only (a treatment's Home card and its Treatments section count as one).
