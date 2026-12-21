# You-Tech Africa 🌍 — Official Website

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

| Page | File | Styles | Script |
| --- | --- | --- | --- |
| Home | `index.html` | `css/home.css` | `js/index.js` |
| About us | `about-us.html` | `css/about.css` | `js/about.js` |
| Services | `service.html` | `css/services.css` | `js/services.js` |
| Projects | `projects.html` | `css/projects.css` | `js/projects.js` |
| Contact | `contact.html` | `css/contact.css` | `js/contact.js` |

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

Every page loads `css/base.css` and `js/main.js` first. Those files hold:

- The shared design tokens (one palette, one font: **Plus Jakarta Sans**) and
  brand logo styles.
- The toast message and the success dialog.
- The FAQ accordion, scroll reveal, number counters and the ripple effect.
- One Formspree form helper for all forms.

## 🚀 Run locally

```bash
python3 -m http.server 3000
# then open http://localhost:3000/
```

Or with any other static file server, serve the project root.

## ✉️ Forms

All forms (home, about, services, projects, contact) send JSON to one Formspree
endpoint: `https://formspree.io/f/xrevazbn`.

The endpoint is defined once, in `js/main.js` (`FORM_ENDPOINT`). To change it,
edit that constant.

## 🔎 SEO files

- `robots.txt` — allows all crawlers and points to the sitemap.
- `sitemap.xml` — lists the five pages with their canonical `.html` URLs and
  `lastmod` dates.
- Each page has a title, description, Open Graph and Twitter tags, and a
  canonical URL.


- **Email:** [youtechafricacontact@gmail.com](mailto:youtechafricacontact@gmail.com)
- **Phone:** +234 8035 174 814
- **LinkedIn:** [youtech-africa](https://www.linkedin.com/company/youtech-africa)
- **Facebook:** [youtech.africa](https://www.facebook.com/youtech.africa)
- **X / Twitter:** [@youtech_africa](https://twitter.com/youtech_africa)
- **Instagram:** [@youtech_africa](https://www.instagram.com/youtech_africa)
- **YouTube:** [@youtechafrica](https://www.youtube.com/@youtechafrica)
- **WhatsApp:** community group linked in the footer.

