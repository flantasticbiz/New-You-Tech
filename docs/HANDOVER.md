# Handover: branch `fix/site-issues`

For the You-Tech Africa website team. Written 2026-12-24.

This branch fixes the bugs and the repetition found in a full review of the
site on 2026-12-23, without changing how the site looks. It is six commits on
top of `main`. This note says what changed, what it means for how you work,
and what is left for you to decide or do.

The full list of findings, with what was fixed and what is open, is in
[ISSUES.md](ISSUES.md). The design notes are in
[DESIGN-INSPIRATION.md](DESIGN-INSPIRATION.md).

## What changed

| Commit | Change |
| --- | --- |
| Restructure the repository | Everything the browser serves moved into `site/`. One folder per page in `site/pages/`, shared files and all images in `site/assets/`. Images renamed to describe their content. |
| Fix seven isolated bugs | Broken testimonial arrows, dead "Explore our Programs" button, placeholder alt text, typos, a search action in the structured data that does not exist, a duplicate line. |
| Centre the testimonial navigation | Arrows and dots centred under the testimonial card. |
| Show each event card's own photo | The event photos fill their cards again, as on the live site, but with real images that lazy-load. |
| Share one nav, footer, loader, FAQ, CTA and application modal | The parts every page repeats are now one set of markup, one stylesheet block and one script. See "Working with the shared parts" below. |
| Cache static files on Netlify and drop the loader delay | `site/_headers` sets cache rules. The loader hides as soon as the page has loaded. |
| Replace emoji icons with line icons | The four service-card icons on Home and Services, and the three footer contact bullets, are inline SVG in the brand orange. They now render the same on every device. |

Size: the site went from 11,298 lines to 7,171 with no change to how the
home page renders. The other four pages now show the home page's header,
footer, FAQ, call-to-action banner and application form instead of their
own versions, which differed on every page.

## Things that affect how you work

**Page URLs changed.** Pages are served at `/`, `/about/`, `/services/`,
`/projects/` and `/contact/`. The old `about-us.html`, `service.html`,
`projects.html` and `contact.html` addresses redirect with a 301, so old
links keep working. The clean URLs depend on the rewrite rules in
`site/_redirects`, which Netlify reads. Any other host needs the same rules.

**Deploying.** `netlify.toml` sets `site/` as the publish folder. If the
site is deployed by linking this repository in Netlify, nothing to do. If it
is deployed by drag and drop, upload the contents of `site/`, not the
repository root. Check this first: the live site at youtechafrica.com is an
older build than this repository (its stylesheets, scripts and `.webp` images
return 404, and the home page weighs about 20 MB), which is the main reason
pages feel slow on a first visit. Publishing the current code is the biggest
speed win available.

**Running locally.** Pages must be viewed through a web server because all
paths are root-relative. From the repository root:

```
python3 dev-server.py
```

and open http://localhost:3000/. The script applies the same rewrites as
Netlify and sends `no-store`, so edits show on the next reload.

**Images.** `site/_headers` tells browsers to keep images for a year. When a
picture changes, give the file a new name; replacing the file under the same
name will not reach returning visitors for up to a year. Stylesheets and
scripts refresh within an hour of a deploy on their own.

**Forms.** Every "Apply Now" on every page opens the same form, which sends
the same fields to Formspree: fullName, email, phone, country, program,
experience, message. The contact page form is separate (fullName, email,
subject, message). The Formspree endpoint is set once in
`site/assets/js/main.js`.

## Working with the shared parts

The navigation bar, page loader, FAQ, call-to-action banner, application
modal and footer are shared:

- Their markup sits in each page's `index.html` between comments that say
  `(shared ...)`. It is identical on all five pages. The site has no build
  step, so when you change one of these parts, change it in all five files.
  Copy and paste the block; do not edit it in place on one page only.
- Their styles are in `site/assets/css/base.css`, under classes that start
  with `yt-`. Page stylesheets no longer style them.
- Their behaviour is in `site/assets/js/main.js` (`initChrome`): mobile menu,
  scroll effect, modal open and close, form submit, FAQ.
- Anything that should open the application form carries a `data-apply`
  attribute. Add a programme name to preselect it, for example
  `data-apply="Product Design"`.
- Buttons use `.yt-btn` with `yt-btn--primary`, `yt-btn--outline` or
  `yt-btn--nav`.

The home page is the reference: its sections were compared element by
element before and after the change and render the same.

## What is left

Decisions for the team (not code):

1. **How the live site is deployed** (C-01). Find out, then publish `main`.
2. **Design direction** (C-02). The orange "Learn More →" text links are used
   as the main call to action on cards and do not read as buttons.
   `DESIGN-INSPIRATION.md` proposes one button system and section-by-section
   references. It is a proposal, not applied.
3. **Mentor and partner enquiries** (B-03). "Become A Mentor" and "Partner
   With Us" open the student application form. Decide whether the form gets
   an "I am applying as" field or those links go to the contact form.
4. **Learner numbers** (I-06). The hero says 500+ learners, the stats say 300.
   Pick one.
5. **The navigation bar holds three calls to action** (Apply Now, Call,
   WhatsApp) in three styles. Suggested: keep Apply Now as the only filled
   button and make Call and WhatsApp matching icon buttons.

Code items, all small, see ISSUES.md for where and how:

- I-02: service cards on Home are clickable `<div>`s, not keyboard reachable.
- I-10: course "Apply Now" links use `href="#"`.
- I-16: stat counters guess the suffix from the number on Home and Services.
- I-18: hardcoded font stacks in the contact and services stylesheets.
- I-20: legacy colour token aliases in `base.css`.
- I-21: the projects page loads Font Awesome for a few star icons; the rest
  of the site uses inline SVG.
- The application modal does not return focus to the button that opened it.

## Checks done on this branch

- Every local path on every page resolves; no console errors on any page.
- Home page: computed styles of every element in every section compared
  before and after the shared-parts change, no differences apart from the two
  hero buttons becoming flex boxes at the same size.
- Other pages: their own sections unchanged by the same comparison; the
  shared parts compute identically on all five pages.
- Mobile menu, modal open and close, programme preselect, form validation,
  FAQ, scroll effect and loader tested in Chrome.
