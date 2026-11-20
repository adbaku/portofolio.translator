# Michael — Quick Instructions

Michael is an Astro 7 portfolio template for designers. It includes Home, About, Works, Contact, and Licenses, plus sample case studies.

## Setup

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4321`. Build with `npm run build`.

Node.js `>=22.12.0` is required.

## Customize with AI

1. Open this project in Cursor, Claude Code, or any AI coding agent.
2. Point the agent to `AGENTS.md` (or `CLAUDE.md`) for project rules.
3. Ask for clear changes, for example: “Replace the About bio with my text” or “Update the contact email to hello@example.com”.

## Customize manually

| What to change | Where |
| --- | --- |
| Page copy & sections | `src/components/` and `src/pages/` |
| Works / case studies | `src/content/works/` |
| Colors & typography | `src/styles/global.css` |
| Site title & SEO | `src/layouts/BaseLayout.astro` |
| Images | `public/images/` |

## Replace portrait photos

Demo person photos can be swapped for **your real photo as PNG** to keep the same layout and crops.

Replace these files (keep the same filenames):

- `public/images/header/portrait.png` — Home hero
- `public/images/about-hero/about-image.png` — About & Contact
- `public/images/cta/cta-image.png` — Call to Action

Use PNG, similar framing (portrait / headshot). No CSS changes needed if the filename stays the same.

Project / works images live under `public/images/works/` and `public/images/work-01/` … `work-04/`. Replace those too with your own assets (PNG or JPG) using the same filenames.

## More detail

See `README.md` for structure and routes.
