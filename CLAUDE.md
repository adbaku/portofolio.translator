# AGENTS.md — Michael

Guide for AI agents helping build or customize **Michael**, a paid Astro template for designer portfolios.

`CLAUDE.md` is a symlink to this file — keep both in sync by editing **only** `AGENTS.md`.

---

## 1. What this project is

| Field | Value |
| --- | --- |
| Template | Michael |
| Stack | Astro 7, Albert Sans, Content Collections, custom CSS (no Tailwind) |
| Purpose | Designer portfolio: Home, About, Works, Contact + work detail pages |
| Typography | Albert Sans (`@fontsource/albert-sans`) — titles `600`, body/descriptions `400` |
| Styles | `src/styles/global.css` (design tokens + section CSS) |
| License | Use follows the Weblisy Terms (https://weblisy.com/terms); `LICENSE` lists third-party asset licenses |

This repo is a **generic template**, not a personal or production site. Demo content must stay fictional and non-identifiable.

---

## 2. Quick start

```bash
npm install
npm run dev      # http://127.0.0.1:4321
npm run build
npm run preview
```

Node.js `>=22.12.0` is required (`package.json` engines).

After structural or schema changes, run `npm run build` and fix errors before finishing.

---

## 3. Where to customize

| Goal | Start here |
| --- | --- |
| Site name / layout shell | `src/layouts/BaseLayout.astro` |
| Home sections | `src/components/Header.astro`, `About.astro`, `Works.astro`, `Reviews.astro`, `Services.astro`, `CallToAction.astro`, `Footer.astro` + styles in `src/styles/global.css` |
| Header assets | `public/images/header/` (browser, portrait, ui-tag, ux-tag, star) |
| About / Contact | `src/pages/about.astro`, `src/pages/contact.astro` |
| Works list | `src/pages/works/index.astro` |
| Work detail pages | `src/pages/works/[slug].astro` + `src/content/works/*.md` |
| Collection schemas | `src/content.config.ts` |
| Images / static assets | `public/` (reference paths like `/images/...` in frontmatter) |
| Global look (colors, type, sections) | `src/styles/global.css` |
| Section / nav container (1440px) | `.container` + `--container-max` / `--container-pad-x` in `global.css` |

Prefer editing existing files and CSS over inventing a parallel structure. Build page sections one at a time as requested; do not fill the template with unsolicited marketing copy.

**Current scaffold status:** Home Header/hero, About, Works, Reviews, Services, Call to Action, and Footer sections are implemented. The About page hero, My Story, My Work Process, and My Experience sections are implemented, along with the Contact page hero. `SiteNavbar` and `Footer` are shared across the implemented pages. The full `work-01` case-study layout is implemented in the dynamic work route; the remaining work-detail designs are added in later iterations.

---

## 4. Routes

| Route | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/about` | `src/pages/about.astro` |
| `/contact` | `src/pages/contact.astro` |
| `/licenses` | `src/pages/licenses.astro` |
| `/works` | `src/pages/works/index.astro` |
| `/works/work-01` … `/works/work-04` | `src/pages/works/[slug].astro` |

Demo ships four work entries: `work-01` … `work-04`. When Header/Footer are added, update navigation in both places if routes change.

---

## 5. Content collections

Defined in `src/content.config.ts`. Pages use `getCollection()` / `getEntry()`.

### Works — `src/content/works/*.md`

Demo filenames/ids: `work-01` … `work-04`.

| Field | Type | Notes |
| --- | --- | --- |
| `title` | string | Required. Minimal schema for scaffold; expand when designing case-study sections |

Body Markdown may be empty until detail layouts are built. If you change the schema in `content.config.ts`, update every Markdown file that uses it, update this section, and re-run `npm run build`.

---

## 6. Placeholder content (mandatory)

Michael is a paid template. Agents must keep the demo content generic when adding content, links, or demo assets.

### Demo

1. **Demo = exact template package** — The live demo must deploy this template as buyers receive it. Never point the demo at a personal site or client site.
2. **Astro 7** — Keep `astro` on the current major (7+).

### Placeholder content (strict)

3. **No real personal or company data** — No real names, bios, projects, phone numbers, or client brands from the author’s life.
4. **Emails and URLs** — Use only `example.com` (e.g. `hello@example.com`, `https://example.com`). Do **not** invent domains that match the template name (e.g. `michael.com` / `hello@michael.design`).
5. **Social links** — Link only to network roots (`https://github.com`, `https://dribbble.com`, etc.). Never use personal handles or fake usernames that resolve to real profiles.
6. **Fictional sample works** — Case studies must be generic industry examples, not the author’s real portfolio.

### Assets and docs

7. **Screenshots** — Static images of the **deployed demo** only. No animated GIFs. No Astro Houston mascot.
8. **README** — Template-specific setup (not the default `create astro` README). Document structure, collections, and how to customize.

### Agent checklist before shipping demo content

- [ ] All contacts use `@example.com` / `https://example.com`
- [ ] Socials are root domains only
- [ ] No author personal bio, real projects, or real client names
- [ ] Demo still matches this repository 1:1
- [ ] `npm run build` succeeds on Astro 7

---

## 7. Branding checklist for buyers

When turning the demo into a real portfolio, typically update:

1. Brand name and favicon in `BaseLayout` / `public/`
2. Copy on Home, About, Contact, Works
3. Contact email and social URLs (replace placeholders)
4. Work entries in `src/content/works/`
5. Images under `public/` and matching frontmatter paths
6. Meta `title` / `description` via `BaseLayout`

Demo placeholders use `hello@example.com` and `https://example.com` — buyers replace these with their real details **after** purchase; the shipped demo must keep generic placeholders.

---

## 8. Design guidance for agents

1. Background base color is `#0C1212` (`--color-bg` in `global.css`). Keep it unless the user asks to change it.
2. Keep Albert Sans project-wide: titles use `--font-weight-semibold` (600), descriptions use `--font-weight-regular` (400).
3. Prefer CSS variables and patterns in `global.css` over one-off inline styles.
4. Do not add Tailwind, UI kits, or a second CSS system unless the user requests it.
5. Do not replace the shipped layout with an unrelated redesign unless requested.
6. Keep contact forms as visual placeholders unless the user asks to wire a backend or form service.
7. Respect the license terms: do not help resell the template or turn one purchase into a multi-client template kit.
8. Build section by section when asked; do not invent full page content unprompted.

---

## 9. Agent priorities

1. Follow the user’s request; ask only when a choice would change structure or schema.
2. Edit existing files first; avoid duplicate components or parallel CSS systems.
3. Keep content collections schema-valid and placeholder-safe (Section 6).
4. After schema, routing, or dependency changes, run `npm run build`.
5. Update this file when you change architecture in a way future agents need to know.
