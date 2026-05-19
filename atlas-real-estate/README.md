# Atlas Real Estate — Institutional Investor Website

7-page institutional investor website for Atlas Real Estate. Built with plain HTML, CSS, and JavaScript — opens directly in a browser with no build step.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Homepage — hero, investment strategies, stats, markets, testimonials, mission |
| `about.html` | Company story, mission & values, leadership team, awards, media |
| `sfr.html` | Single-Family Rental strategy page |
| `btr.html` | Build-to-Rent strategy page |
| `multifamily.html` | Multifamily strategy page |
| `markets.html` | Geographic footprint — 10 active + 5 expansion markets |
| `contact.html` | Institutional investor inquiry form |

## Features

- Sticky shrinking header on scroll
- Hero fade-in with animated stat counters
- Scroll-triggered section reveals (IntersectionObserver)
- Testimonial auto-scroll carousel with dot navigation
- Hover microinteractions on all cards and buttons
- Mobile hamburger menu
- Contact form with field-level validation + success state
- Accordion FAQ sections
- Dropdown navigation with hover menus
- Fully responsive — breakpoints at 640px, 768px, 1024px, 1280px
- WCAG AA color contrast throughout
- ARIA labels on all interactive elements

## TODO — Content to Fill In

- `about.html` — Leadership team member names, titles, and bios (marked with `<!-- TODO -->`)
- `contact.html` — Actual phone number and institutional email address
- Actual team headshots (currently CSS-generated avatar initials)
- Any specific fund stats, portfolio case studies, or deal-level data Atlas wants to add

## Deploy to Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
2. Drag the entire `atlas-real-estate/` folder into the deploy dropzone
3. Done — Netlify assigns a `*.netlify.app` URL instantly
4. Add a custom domain in **Site settings → Domain management**

## Deploy to GitHub Pages

```bash
cd atlas-real-estate
git init
git add .
git commit -m "Initial build — Atlas Real Estate institutional site"
gh repo create atlas-real-estate --public --source=. --remote=origin --push
# Enable Pages in repo Settings → Pages → Branch: main → / (root)
```

## Deploy to Vercel

```bash
npm i -g vercel
cd atlas-real-estate
vercel
```
