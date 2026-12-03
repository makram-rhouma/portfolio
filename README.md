# Makram Ben Rhouma — Portfolio

[![Portfolio preview](./assets/images/portfolio-preview.webp)](https://github.com/makram-rhouma/portfolio)

A modern, fully responsive personal portfolio for **Makram Ben Rhouma**, Full Stack & DevOps Developer with **3+ years of experience** building web, mobile and AI products.

The site is built with semantic HTML5, modern CSS3 and vanilla JavaScript — no framework, no build step — and ships with a full **English / French / German** language switch.

## ✨ Highlights

- **12 selected projects** across web, mobile, AI and UI/UX, with detailed case-study modals
- **Tri-lingual UI** (EN / FR / DE) with persistence, translated project details and live updates
- **Modern visual system** — glass panels, aurora background, gold/violet/teal accents, Sora + Inter + JetBrains Mono
- **Motion with intent** — reveal-on-scroll, animated counters, typing roles, spotlight hover, marquees and smooth page transitions
- **Responsive layout** — sidebar on desktop, compact top bar + bottom navigation on tablet and mobile
- **Project filtering**, blog reader modals, testimonial modals and a Formspree contact form
- **Accessibility & SEO aware** — semantic landmarks, keyboard support, reduced-motion support, Open Graph metadata and crawlable links

## 🛠️ Tech Stack

| Area | Technologies |
| --- | --- |
| Frontend | Angular 17+, React, TypeScript, NgRx, SCSS, HTML5, CSS3 |
| Backend | Java 21, Spring Boot 3.5, Node.js, Python, FastAPI |
| Mobile | Flutter, Dart, Firebase, MVVM |
| AI | Gemini, OCR pipelines, ML integrations |
| DevOps | Docker, Kubernetes, CI/CD, SonarQube, HashiCorp Vault |
| Design | Figma, design systems, responsive UI/UX |

## 🌍 Languages

The interface is available in:

- 🇬🇧 English
- 🇫🇷 Français
- 🇩🇪 Deutsch

The selected language is stored in `localStorage` and applied instantly across navigation, project modals, testimonials and form labels.

## 🚀 Run Locally

No dependencies are required.

```bash
# Clone the repository
git clone https://github.com/makram-rhouma/portfolio.git
cd portfolio

# Start a local server
python -m http.server 8000
```

Then open <http://localhost:8000>.

You can also open `index.html` directly, although a local server is recommended for clean asset loading.

## 📁 Project Structure

```text
portfolio/
├── index.html                  # Single-page markup: about, resume, portfolio, blog, contact + modals
├── assets/
│   ├── css/
│   │   └── style.css           # Design system, layout, animations and responsive rules
│   ├── js/
│   │   ├── i18n.js             # EN/FR/DE translations, persistence and language UI
│   │   └── script.js           # Navigation, filtering, modals, counters, form and effects
│   └── images/                 # Optimized project, blog, avatar and client assets (mostly WebP)
└── README.md
```

## 🧩 Sections

1. **About** — positioning, key numbers, services, impact metrics, testimonials and clients
2. **Resume** — experience timeline, education, skills, languages and tool stack
3. **Portfolio** — 12 projects with category filters and case-study modals
4. **Blog** — four articles with reader modals and share links
5. **Contact** — direct details, availability, map and Formspree-powered form

## 📱 Responsive Breakpoints

- **Small mobile** — up to 380px
- **Mobile** — up to 580px
- **Tablet** — up to 767px
- **Small desktop / tablet landscape** — up to 1023px and 1249px
- **Desktop** — 1250px and above (sticky sidebar + content column)

## 🚢 Deployment

The site is static and can be deployed to GitHub Pages, Netlify, Vercel or any static host.

For GitHub Pages:

1. Push `main` to `https://github.com/makram-rhouma/portfolio`
2. Open **Settings → Pages**
3. Select **Deploy from a branch → main → / (root)**

## 📬 Contact

**Makram Ben Rhouma**

- Email: [makram.benrhouma@gmail.com](mailto:makram.benrhouma@gmail.com)
- Phone: [+216 29 290 967](tel:+21629290967)
- LinkedIn: [Makrem Ben Rhouma](https://www.linkedin.com/in/makrem-ben-rhouma-201840204/)
- GitHub: [@makram-rhouma](https://github.com/makram-rhouma)
- Location: Tunis, Tunisia · Open to opportunities in Germany and remote

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
