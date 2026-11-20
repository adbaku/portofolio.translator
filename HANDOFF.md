# Adiyoso Portfolio — Handoff

## Source files
- Website framework and component system: `michael-portfolio-website-template-v1.zip`
- Replacement content and assets: `Project Web.zip`

## Implemented
- Preserved Astro, the existing component/layout approach, global CSS, GSAP interactions, routes, and dependency versions.
- Replaced the home hero identity, profile imagery, about copy, work cards, experience entries, contact details, footer identity, favicon, and SEO metadata.
- Replaced the four fictional work cards with the three supplied projects: Bagikuy, Kakkofun, and Nuansa.
- Updated the three project detail pages with the supplied descriptions, tools, outcomes, and project imagery.
- Removed the Reviews and Services sections from the home page and removed their now-unused component files.
- Added an ENG / IDN selector. English is the default language; the homepage, about content, experience, work directory, project details, CTA, footer, and contact copy have Indonesian translations.
- Retained the original Astro routes and visual styling.

## Content that needs confirmation
- The supplied brief did not provide a second-line hero headline, so the portfolio role line uses “Subtitle Translator & Editorial Designer”, based on the supplied profession and specialization.
- No separate testimonial or services content was supplied; those sections were removed as requested.
- Only the supplied LinkedIn, email, and WhatsApp contact destinations are used. No additional social profiles were invented.

## Validation
- Static checks: all relative imports resolve; all literal `/images/...` references exist; key supplied images were inspected for dimensions and file format; the language-switcher inline JavaScript passed `node --check`.
- `npm run build` could not be completed in this environment because dependencies were not installed. `npm install` timed out and offline installation could not complete because the npm cache did not contain all locked packages. Run `npm install` followed by `npm run build` in an environment with registry access.
