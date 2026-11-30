# APSI website

Website for Advanced Physio & Sports Injury (APSI), Islamabad. A live 3D anatomy figure stays on screen across every page. The camera turns to the area each section talks about, and page changes run a "scan" transition.

Built with Next.js 16 (App Router, Turbopack), React 19, three.js, GSAP and Lenis.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## How it is put together

The site is a single page with a hash router (`#/treatments`, `#/body-map/knee`, …). React renders the markup for every page once. A plain-JavaScript runtime then drives the 3D stage, routing, animations, the body map panel and the booking drawer.

| Path | What it holds |
|---|---|
| `app/page.tsx` | Assembles every page section, the 3D stage chrome and the booking drawer |
| `app/globals.css` | All styles. Laptops and wider screens use a fixed 1536 px canvas scaled to the window. Phones and upright tablets get a one-column layout at their real size (the `@media` blocks at the end). `app/layout.tsx` picks the layout with the same query |
| `components/pages/` | One component per page: Home, Treatments, BodyMap, Recovery, Aesthetic (face & scalp), About |
| `lib/content.ts` | Copy and data: body areas, treatments, camera positions, head model labels |
| `lib/runtime.js` | 3D stage, router, scroll effects, body map and booking drawer. Started once by `components/SiteRuntime.tsx` |
| `public/assets/anatomy/` | 3D models: `anatomy.*` (full body) and `head.*` (face and scalp muscles, loaded only on the Face & Scalp page) |
| `scripts/build-head-model.mjs` | Regenerates `head.json` / `head.bin` from BodyParts3D |

### Before launch

`lib/runtime.js` starts with a `CONTACT` block that holds the phone, WhatsApp and Instagram details. Check them before going live. While `CONTACT.whatsapp` is empty, the booking drawer shows a demo message instead of opening WhatsApp.

### Rebuilding the face & scalp model

```bash
node scripts/build-head-model.mjs .cache/bp3d
```

The script downloads the BodyParts3D meshes it needs into the cache folder you name (ignored by git). It fits them to the full-body model, simplifies them and writes `public/assets/anatomy/head.{json,bin}`. Muscle lists, label anchors and vessel paths are defined at the top of the script.

## Credits

Anatomy models: [BodyParts3D](https://lifesciencedb.jp/bp3d/), © The Database Center for Life Science, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The models are simplified for the web. Nerve and face/scalp vessel paths are schematic, not traced from data. The licence requires this attribution to stay with the site.
