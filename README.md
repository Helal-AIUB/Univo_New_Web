# Univo — Official Website

Youth-led climate action, land & environment awareness, and child safety for rural children in Bangladesh.

Built with **Next.js 16 (App Router)**, **Tailwind CSS v4** and **Framer Motion**. All content is in JSON files, and all styling is in one CSS file.

---

## 1. Run it on your computer

You need **Node.js 20.9 or newer** ([nodejs.org](https://nodejs.org)).

```bash
npm install        # first time only
npm run dev        # open http://localhost:3000
```

To build and test the production version:

```bash
npm run build
npm start
```

---

## 2. Edit content (no code needed)

All text, images, team members, events, campaigns and donation details are in **`/data`**.

### English + Bangla, side by side
Every piece of text is written **twice**, like this:

```json
"title": { "en": "Fuel youth-led action.", "bn": "তরুণদের কাজে শক্তি দিন।" }
```

Clicking **বাংলা / EN** in the menu switches the whole website instantly. Always update **both** `en` and `bn`. If a `bn` value is left empty (`""`), the English text is shown instead.

| File | Controls |
|---|---|
| `data/site.json` | Name, tagline, logo, menu, footer, **phone & address**, social links, registration, form endpoints, newsletter, 404 page |
| `data/ui.json` | Small interface words (buttons, labels, messages) |
| `data/home.json` | Home: hero, marquee words, manifesto, impact counters, section titles, Join cards, partners |
| `data/about.json` | Mission, vision, values, story timeline, registration block |
| `data/work.json` | All 11 fields of work (icon, title, one-liner). Fields with `"featured": true` get a photo card on Home, Our Work and Donate. Plus "Learn. Speak. Act." |
| `data/campaigns.json` | Filter tabs + every campaign (each gets its own page at `/campaigns/<slug>`) |
| `data/events.json` | Upcoming & past events + event photos |
| `data/team.json` | Team members (order here = order on the site; the first is shown large) |
| `data/gallery.json` | Gallery photos and filter tabs |
| `data/donate.json` | **Donate page**: bKash/Nagad/Rocket number, bank details, steps, confirmation form |
| `data/contact.json` | Contact page text and form fields (volunteering & partnership requests come here) |

**Rules of thumb**
- Keys that start with `_` (like `_readme`) are notes for you. The site ignores them.
- An empty value `""` is **hidden** automatically (e.g. an empty Instagram link).
- `home.json → stats`: a stat with `"value": null` is hidden. Only add **real, verified** numbers.
- Search `/data` for **`[CONFIRM WITH UNIVO]`** to find placeholders that still need real info.
- **Team positions are temporary.** Update each `role` in `data/team.json` once finalised.
- JSON is strict: keep the quotes and commas. Paste into [jsonlint.com](https://jsonlint.com) if something breaks.

### Add a photo
1. Put the file in `/public` (e.g. `/public/events/tree-planting.jpg`).
2. Reference it as `"/events/tree-planting.jpg"` with its `width`, `height` and an `alt` in both languages.

### Add a campaign
Copy a block inside `items` in `data/campaigns.json`. Change the `slug` (lowercase-with-dashes), the text and the images. Set `category` to a field `id` from `data/work.json` (e.g. `climate-change`, `wash`, `health`, `education`, `coastal`). The page and its sitemap entry are created automatically.

### Add an event
Everything about an event lives in **`data/events.json`** — no code needed. Each event automatically gets a card on Home and Events, its own page at `/events/<slug>`, a sitemap entry, and (if you add a Google Form) a registration section.

1. Open `data/events.json` and copy the whole **`_template`** block (from `{` to `}`).
2. Paste it as the **first entry of `items`** and add a comma after its closing `}`.
3. Change `slug` (lowercase-with-dashes, unique), then the title, summary, date, time, location and details — in both languages.
4. **Registration:** create a Google Form → **Send** → link icon → copy the link → paste it in `registration.formUrl`, and set `"open": true`.
5. Put the poster in `/public/events/` and set `image.src`, `width`, `height`.

| Field | What it does |
|---|---|
| `status` | `"upcoming"` or `"past"`. Upcoming events are sorted by date automatically. |
| `featured` | `true` → shown as the large "Next event" card with a live countdown (otherwise the nearest upcoming event is used). |
| `date` / `endDate` | `"2027-01-15"` format gives a date badge, countdown and "Add to calendar". Free text like `"TBC"` also works. |
| `details`, `highlights`, `schedule` | Paragraphs, "what to expect" ticks and the timetable on the event page. Leave `[]` to hide a block. |
| `registration.open` | `true` shows the **Register** buttons and the form. Set `false` to close registration. |
| `registration.formUrl` | The Google Form link. A full `docs.google.com/forms/...` link is shown **inside the page**; a short `forms.gle/...` link opens in a new tab. |
| `registration.embed` | `false` → always open the form in a new tab instead of inside the page. |
| `registration.deadline`, `fee`, `seats`, `note` | Optional facts shown in the "At a glance" box. Empty = hidden. |
| `mapQuery` | Place name for the "Get directions" button (falls back to `location`). |
| `gallery` | Photos to show on the event page after it's over. |
| `link` | Optional link to a related campaign page. |

Any field you leave out or empty is simply hidden. **After the event:** change `status` to `"past"` and `registration.open` to `false`. Button and label words for all events are under `labels` in the same file. Dates and numbers appear in Bangla digits automatically in Bangla mode.

### Test on your phone
With `npm run dev` running, open `http://<your-computer-IP>:3000` on a phone connected to the same Wi-Fi. (`allowedDevOrigins` in `next.config.ts` allows this; restart `npm run dev` after changing that file.)

### Child safety
Only publish photos of children with a parent's or guardian's consent, and never with names or details that could identify a child.

---

## 3. Change the design

Everything visual is in **`src/app/globals.css`**:
- **Colours**: the `@theme` block at the top (`--color-plum-500` is the logo purple `#662D91`).
- **Fonts**: Bricolage Grotesque (headings) + DM Sans (text) in English; Anek Bangla (headings) + Hind Siliguri (text) in Bangla. They load in `src/app/layout.tsx`.
- **Buttons, cards, forms, nav, gallery, timeline, animations**: named classes such as `.btn`, `.card`, `.field-input` and `.eyebrow`.
- **Motion**: smooth scrolling (Lenis), a scroll progress bar, a cursor ring, magnetic buttons, 3D tilt cards, stacking focus-area cards, a manifesto that fills in as you scroll, self-drawing rings and animated gradients. Animations switch off automatically for visitors who use "reduce motion".

---

## 4. Connect the forms (Formspree, free)

1. Create a free account at [formspree.io](https://formspree.io).
2. Create a form. Copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
3. Paste it into `data/site.json → forms` for `contact`, `donate` and `newsletter`. You can use one endpoint for all of them.
4. Submissions arrive in your email. Each one includes a `form` field so you can tell them apart.

Until an endpoint is added, the forms still validate input and show a "not connected yet" message.

---

## 5. Deploy free on Vercel

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click **Add New → Project**, and pick the repo.
3. Keep the defaults and click **Deploy**. You'll get a link like `univo.vercel.app`.
4. Every push to GitHub redeploys automatically, including content edits.

## 6. Connect a custom domain

1. In Vercel, open the project → **Settings → Domains** and add your domain (e.g. `univo.org`).
2. At your domain registrar, add the DNS records Vercel shows. Usually:
   - `A` record `@` → `76.76.21.21`
   - `CNAME` record `www` → `cname.vercel-dns.com`
3. Wait for DNS to update (minutes to a few hours). Vercel adds HTTPS for free.
4. Set `"url"` in `data/site.json` to your final domain so SEO, the sitemap and social previews use it.

---

## SEO built in
- Per-page titles, descriptions, canonical URLs, Open Graph & Twitter cards (from each JSON file's `seo` block)
- `sitemap.xml`, `robots.txt` and a web manifest, generated automatically
- Organization (NGO) structured data
- Optimised images (AVIF/WebP, lazy loading) and self-hosted fonts
- Every page is pre-rendered as static HTML for speed

## Project structure
```
data/                 ← all editable content (JSON)
public/               ← images (logo, team, campaigns, events…)
src/app/              ← pages (one folder per route) + globals.css
src/components/       ← reusable UI (navbar, footer, cards, forms, gallery…)
src/lib/content.ts    ← loads the JSON files with types
```
