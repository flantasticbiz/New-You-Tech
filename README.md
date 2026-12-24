# You-Tech Africa 🌍 — Official Website

[![Live site](https://img.shields.io/badge/live-youtechafrica.com-0A7B5B?style=flat-square&logo=googlechrome&logoColor=white)](https://youtechafrica.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](.github/CONTRIBUTING.md)
[![Made with HTML, CSS and JS](https://img.shields.io/badge/made%20with-HTML%20%7C%20CSS%20%7C%20JS-orange?style=flat-square)](#how-the-site-is-built)

> **The official website of You-Tech Africa** — a tech-driven capacity-building
> organisation for young Africans aged 16–25.

**Live site:** [https://youtechafrica.com](https://youtechafrica.com)

You-Tech Africa helps young Africans build the skills, experience and confidence
they need to start a career in tech. We do this through scholarship-based
training, mentorship, internships and real project work.

---

## 🌟 What the site does

The site is the public home of You-Tech Africa. It tells visitors who we are,
what we offer and how to join. Learners can learn about our programmes and
apply. Partners and clients can see our services and get in touch.

## 📄 Pages

| Page | URL | File | Styles | Script |
| --- | --- | --- | --- | --- |
| Home | `/` | `site/pages/home/index.html` | `site/pages/home/home.css` | `site/pages/home/home.js` |
| About us | `/about/` | `site/pages/about/index.html` | `site/pages/about/about.css` | `site/pages/about/about.js` |
| Services | `/services/` | `site/pages/services/index.html` | `site/pages/services/services.css` | `site/pages/services/services.js` |
| Projects | `/projects/` | `site/pages/projects/index.html` | `site/pages/projects/projects.css` | `site/pages/projects/projects.js` |
| Contact | `/contact/` | `site/pages/contact/index.html` | `site/pages/contact/contact.css` | `site/pages/contact/contact.js` |

- **Home** — who we are, services, programmes, impact numbers, events,
  testimonials and FAQ.
- **About us** — vision, mission, values, team, impact and testimonials.
- **Services** — Training, Mentorship / Internship, Recruitment Services, and
  IT & Product Services.
- **Projects** — past events, learner projects and results.
- **Contact** — application form, contact details, social links and FAQ.

## 🎓 Programmes

| Programme | Length | Format |
| --- | --- | --- |
| Product Design | 12 weeks | Online / Hybrid |
| Frontend Development | 16 weeks | Online / Hybrid |
| Data Analysis | 12 weeks | Online / Hybrid |
| Product Management | 10 weeks | Online / Trainee |

Programmes are scholarship-based and free to learners. A small commitment fee
applies per cohort to help learners stay accountable.

### Other programmes

- Mini Internship Program
- Training & Workshops
- Mentorship & Coaching

## 💼 Services

- **Training** — practical tech skills for young people and teams.
- **Mentorship / Internship** — guided learning and work experience.
- **Recruitment Services** — we connect trained talent with employers.
- **IT & Product Services** — design and build work for partners.

## 🎯 Vision, mission and values

- **Vision:** a continent where every young person has access to high-quality
  tech education, mentorship and opportunities to innovate and create impact.
- **Mission:** to empower young Africans with practical tech skills, leadership
  development and career-ready experiences.
- **Values:** Excellence, Innovation, Impact, Collaboration.

## 🧱 How the site is built

The site is a static site. It has no build step. Each page is one HTML file,
one page stylesheet and one page script.

Every page loads `site/assets/css/base.css` and `site/assets/js/main.js` first. Those files hold:

- The shared design tokens (one palette, one font: **Plus Jakarta Sans**) and
  brand logo styles.
- The page chrome every page shares: loader, navigation bar, buttons
  (`.yt-btn`), FAQ, call-to-action banner, application modal and footer. Their
  CSS classes start with `yt-`, and `main.js` wires them up (`initChrome`).
- The toast message and the success dialog.
- The FAQ accordion, scroll reveal, number counters and the ripple effect.
- One Formspree form helper for all forms.

The markup of those shared parts is copied into each page's `index.html`
between `<!-- ══ ... (shared ...) ══ -->` comments. It is the same on every
page, so when you change it, change it in all five pages. Anything that should
open the application form carries a `data-apply` attribute (optionally the
programme name, for example `data-apply="Product Design"`).

## 📁 Project structure

Everything the browser serves lives in `site/`, which Netlify publishes as the
web root (see `netlify.toml`). The repository root holds only documentation and
configuration. Each page is one folder in `site/pages/` holding its `index.html`, its
stylesheet and its script. Netlify serves those folders at clean URLs through
rewrite rules in `site/_redirects` (`/about/` shows `pages/about/index.html`). Everything shared between pages,
the base stylesheet, the helper script and all images, lives in `site/assets/`.
All paths in the HTML are root-relative (`/assets/images/...`,
`/assets/css/base.css`), so pages must be viewed through a web server, not
opened as files.

```text
.
├── site/                   The website (published as the web root)
│   ├── pages/
│   │   ├── home/           Home      (/)           index.html  home.css  home.js
│   │   ├── about/          About us  (/about/)     index.html  about.css  about.js
│   │   ├── services/       Services  (/services/)  index.html  services.css  services.js
│   │   ├── projects/       Projects  (/projects/)  index.html  projects.css  projects.js
│   │   └── contact/        Contact   (/contact/)   index.html  contact.css  contact.js
│   ├── assets/
│   │   ├── css/base.css    Design tokens and the shared nav, footer, loader, FAQ, CTA, modal, buttons
│   │   ├── js/main.js      Shared helpers, the shared chrome script and FORM_ENDPOINT
│   │   └── images/
│   │       ├── logos/      Logo files and the favicon
│   │       ├── social/     og-cover.jpg, the link preview image
│   │       ├── team/       Team photos
│   │       ├── learners/   Learner portraits and avatars
│   │       ├── events/     Event photos, named by date
│   │       ├── projects/   Learner project mockups
│   │       ├── programmes/ Course and programme cover photos
│   │       └── stock/      Stock photos used in the hero slider and path cards
│   ├── _redirects          HTTPS, apex domain, page rewrites, old .html URLs
│   ├── _headers            Cache rules for Netlify (images a year, CSS/JS an hour)
│   ├── robots.txt          Crawler rules and sitemap link
│   └── sitemap.xml         List of all pages for search engines
├── docs/
│   ├── ISSUES.md           Bugs, issues and concerns being tracked
│   ├── HANDOVER.md         What the fix/site-issues branch changed and what is left
│   └── DESIGN-INSPIRATION.md  Design direction notes
├── .github/                Issue and pull request templates, CONTRIBUTING,
│                           CODE_OF_CONDUCT and SECURITY
├── netlify.toml            Publish directory for Netlify
├── dev-server.py           Local server that applies the page rewrites
├── README.md               This file
├── CHANGELOG.md            List of changes
└── LICENSE                 MIT license
```

## 🚀 Run locally

```bash
python3 dev-server.py
# then open http://localhost:3000/
```

The script serves `site/` and applies the same page rewrites as Netlify, so
`/about/` works locally. A plain static file server would show the pages at
`/pages/about/` instead. The Netlify CLI (`netlify dev`) also works.

## ✉️ Forms

All forms (home, about, services, projects, contact) send JSON to one Formspree
endpoint: `https://formspree.io/f/xrevazbn`.

The endpoint is defined once, in `site/assets/js/main.js` (`FORM_ENDPOINT`). To change it,
edit that constant.

## 🔎 SEO files

- `robots.txt` — allows all crawlers and points to the sitemap.
- `sitemap.xml` — lists the five pages with their canonical folder URLs and
  `lastmod` dates. `_redirects` sends the old `.html` URLs to the new ones.
- Each page has a title, description, Open Graph and Twitter tags, and a
  canonical URL.

## 🌐 Contact and social links

- **Email:** [youtechafricacontact@gmail.com](mailto:youtechafricacontact@gmail.com)
- **Phone:** +234 8035 174 814
- **LinkedIn:** [youtech-africa](https://www.linkedin.com/company/youtech-africa)
- **Facebook:** [youtech.africa](https://www.facebook.com/youtech.africa)
- **X / Twitter:** [@youtech_africa](https://twitter.com/youtech_africa)
- **Instagram:** [@youtech_africa](https://www.instagram.com/youtech_africa)
- **YouTube:** [@youtechafrica](https://www.youtube.com/@youtechafrica)
- **WhatsApp:** community group linked in the footer.

## 🤝 Contributing

We welcome fixes, ideas and content updates. Read [CONTRIBUTING.md](.github/CONTRIBUTING.md)
first. It tells you how to open an issue, send a pull request and follow the
project rules. All contributors must follow the [Code of Conduct](.github/CODE_OF_CONDUCT.md).

See [CHANGELOG.md](CHANGELOG.md) for the list of changes.

## ♿ Accessibility notes

- `alt` text is set on every image. Decorative images use `alt=""`.

## 🖼️ Image notes

- Image file names are lowercase kebab-case with no spaces, so they never need
  percent-encoding in a URL.
- Two JPG files are kept on purpose: `site/assets/images/social/og-cover.jpg` is the link
  preview image and `site/assets/images/logos/logo-youtech.jpg` is the logo in the
  structured data. Some social and search scrapers do not read WebP, so do not
  delete or convert them.
- FAQ triggers expose `aria-expanded`; dialogs set `role="dialog"` and close on
  Escape.
- `:focus-visible` outlines are defined in `css/base.css`.

## 📜 License

This project is free to use under the [MIT License](LICENSE).

© 2026 You-Tech Africa

