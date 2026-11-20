# Michael

**Michael** is an Astro template for designer portfolios. It includes Home, About, Works, and Contact pages, with a typed content collection for portfolio case studies (`work-01` … `work-04`).

Category: **Portfolio / Design**  
Stack: **Astro 7**, Albert Sans, Content Collections, custom CSS

## Features

- Clean page structure for designer portfolios
- Works collection with 4 sample project slots (`work-01` … `work-04`)
- Albert Sans project-wide (titles Semibold 600, descriptions Regular 400)
- Dark base background (`#0C1212`) ready for section-by-section design
- English placeholder content ready to replace with your portfolio copy

## Getting started

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4321` to preview the template.

```bash
npm run build
npm run preview
```

Node.js `>=22.12.0` is required.

## Project structure

```text
/
├── public/
├── src/
│   ├── content/
│   │   └── works/          # Markdown works (work-01 … work-04)
│   ├── content.config.ts   # Collection schemas
│   ├── layouts/            # BaseLayout
│   ├── pages/              # Routes
│   └── styles/             # Global CSS
├── AGENTS.md               # AI agent guide for customizing the template
├── CLAUDE.md               # Symlink → AGENTS.md
├── LICENSE                 # Third-party asset licenses
└── package.json
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/contact` | Contact |
| `/works` | Works index |
| `/works/work-01` … `/works/work-04` | Work detail pages |

## Editing works

Add or edit Markdown files in `src/content/works/`. Keep filenames `work-01.md` … `work-04.md` (or add new slugs as needed).

Frontmatter fields (scaffold):

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Project title |

The schema lives in `src/content.config.ts` and will grow as case-study layouts are designed. After schema changes, update every related Markdown file and run `npm run build`.

## Customizing

| Goal | Start here |
| --- | --- |
| Layout / SEO defaults | `src/layouts/BaseLayout.astro` |
| Colors and base styles | `src/styles/global.css` |
| Page routes | `src/pages/` |
| Portfolio items | `src/content/works/` |
