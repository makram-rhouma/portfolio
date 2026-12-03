# Makram Ben Rhouma — Portfolio

Premium single-page portfolio for **Makram Ben Rhouma** (Full Stack, DevOps, AI, UI/UX), built as a fast static site and deployed on GitHub Pages.

## Live

- https://makram-rhouma.github.io/portfolio/

## Highlights

- **Premium dark UI**: navy/black palette, gold & violet accents, glassmorphism, subtle grid/glow background.
- **Single-page navigation**: sticky header, active section on scroll, smooth scrolling, mobile menu.
- **Hero**: value proposition, CTAs, availability, avatar, animated code window, floating tech badges.
- **Stats**: animated counters with final values rendered in HTML (no `0+` flash when JS is disabled).
- **Portfolio**: real project screenshots where available, elegant CSS covers for projects without screenshots, filters (All/Web/Mobile/AI/UI/UX), case-study modals.
- **Experience**: CV-based timeline with exact roles, dates and technologies.
- **Skills**: grouped by domain (no fake percentages).
- **Education, certifications, languages**: CV-sourced.
- **Blog**: 4 existing articles preserved with improved cards and modal reader.
- **Contact**: real contact info, LinkedIn/GitHub/email actions, Formspree form with validation and success/error states.
- **i18n**: FR / EN / DE, French default, language-aware CV download.
- **Accessibility & motion**: semantic sections, keyboard focus, `prefers-reduced-motion` support.
- **GitHub Pages ready**: relative asset paths compatible with `/portfolio/`.

## CV

- French: `assets/cv/Makram_Ben_Rhouma_CV_FR.pdf`
- English: `assets/cv/Makram_Ben_Rhouma_Resume_EN.pdf`

The “Download CV” button selects the FR CV for French and the EN CV for English/German.

## Tech

- HTML5
- CSS3 (custom design system, responsive layout, animations)
- Vanilla JavaScript (i18n, scroll spy, filters, modals, form, counters)
- Ionicons
- Formspree

## Structure

```text
portfolio/
├── assets/
│   ├── css/style.css
│   ├── cv/
│   ├── images/
│   └── js/
│       ├── i18n.js
│       └── script.js
├── index.html
└── README.md
```

## Local run

```bash
python -m http.server 8000
# open http://127.0.0.1:8000/
```

## Deployment

Push to `main`; GitHub Pages serves the repository at `/portfolio/`. Keep relative paths (`./assets/...`) for compatibility.