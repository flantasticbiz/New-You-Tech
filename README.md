# You-Tech Africa — website

Static marketing site for **You-Tech Africa**, a tech-driven capacity-building
organisation that empowers young Africans (ages 16–25) with the skills,
experience and mentorship they need to succeed in the digital economy.

Live site: <https://youtechafrica.com/>

No build step and no framework. Open any page directly, or serve the folder with
any static file server.

## What the site covers

- **Home** — who we are, services, programmes, impact numbers, events,
  testimonials and FAQ.
- **About us** — vision, mission, values, team, impact and testimonials.
- **Services** — Training, Mentorship / Internship, Recruitment Services, and
  IT & Product Services.
- **Projects** — past events, learner projects and results.
- **Contact** — application form, contact details, social links and FAQ.

### Programmes

| Programme | Length | Format |
| --- | --- | --- |
| Product Design | 12 weeks | Online / Hybrid |
| Frontend Development | 16 weeks | Online / Hybrid |
| Data Analysis | 12 weeks | Online / Hybrid |
| Product Management | 10 weeks | Online / Trainee |

Programmes are scholarship-based and free to learners. A small commitment fee
applies per cohort to encourage accountability.

### Other programmes

- Mini Internship Program
- Training & Workshops
- Mentorship & Coaching

### Vision and mission

- **Vision:** a continent where every young person has access to high-quality
  tech education, mentorship and opportunities to innovate and create impact.
- **Mission:** to empower young Africans with practical tech skills, leadership
  development and career-ready experiences.
- **Values:** Excellence, Innovation, Impact, Collaboration.

## Pages

| Page | File | Styles | Script |
| --- | --- | --- | --- |
| Home | `index.html` | `css/home.css` | `js/index.js` |
| About us | `about-us.html` | `css/about.css` | `js/about.js` |
| Services | `service.html` | `css/services.css` | `js/services.js` |
| Projects | `projects.html` | `css/projects.css` | `js/projects.js` |
| Contact | `contact.html` | `css/contact.css` | `js/contact.js` |

Every page loads `css/base.css` and `js/main.js` first. Those hold the shared
design tokens (one palette, one font: Plus Jakarta Sans), the brand logo styles,
the toast message, the success dialog, the FAQ accordion, scroll reveal, number
counters, the ripple effect and the single Formspree form helper.

## Run locally

```bash
python3 -m http.server 3000
# then open http://localhost:3000/
```

## Deploy

Upload the repository as static files (GitHub Pages, Netlify, Cloudflare Pages
or any web host). `robots.txt` and `sitemap.xml` point at
`https://youtechafrica.com/`; change those URLs and the canonical / Open Graph
URLs in each page `<head>` if the site moves to another domain.

## SEO files

- `robots.txt` — allows all crawlers and points to the sitemap.
- `sitemap.xml` — lists the five pages with their canonical `.html` URLs.

## Forms

All forms (home, about, services, projects, contact) send JSON to the same
Formspree endpoint: `https://formspree.io/f/xrevazbn`.
The endpoint is defined once, in `js/main.js` (`FORM_ENDPOINT`).

## Images

- Team, project, event and course photos: `images/You-tech-imgs/` and
  `images/figma-img/`, plus `images/tech-img*`.
- Logo: `images/Utech with tagline.png` (header and loader) and
  `images/Utech 2.jpg` (footer). Favicon: `images/You-tech-imgs/favicon.png`.
- Social preview: `images/tech-imgD.jpg` (1200 × 630).
- All image files are resized for the web. Keep the file names when you
  replace a photo, or update the matching `src` in the HTML.

## Contact and social links

- Email: youtechafricacontact@gmail.com
- Phone: +234 8035 174 814
- LinkedIn (`youtech-africa`), Facebook (`youtech.africa`), X/Twitter
  (`youtech_africa`), Instagram (`youtech_africa`), YouTube
  (`@youtechafrica`) and the WhatsApp community group.

## Accessibility notes

- `alt` text is set on every image. Decorative images use `alt=""`.
- FAQ triggers expose `aria-expanded`; dialogs set `role="dialog"` and close on
  Escape.
- `:focus-visible` outlines are defined in `css/base.css`.
