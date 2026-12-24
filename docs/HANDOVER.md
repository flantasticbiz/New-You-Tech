# You-Tech Africa website: review and handover

For the You-Tech Africa website team. Written 2026-12-24.

Branch `fix/site-issues`, pull request #1 on `princezogy27/New-You-Tech`.
Design notes that go with this document: [DESIGN-INSPIRATION.md](DESIGN-INSPIRATION.md).

## 1. Summary

A full review of the site was done on 2026-12-23. It found 2 bugs that broke
something, 20 issues that worked but were wrong or hard to maintain, and 3
concerns raised by the owner. This branch fixes 23 of those 25. The site
looks as before apart from its buttons and text links, which now follow one
component. What remains is 4 decisions that belong to the team, listed in
section 4, and 5 small code items listed in section 5.

| Item | Count |
| --- | --- |
| Found | 25 |
| Fixed on this branch | 23 |
| Decisions for the team | 4 |
| Small code items left | 5 |
| Site size before and after | 11,298 lines to about 7,200 |

The single biggest improvement available is not on this branch: the live
site at youtechafrica.com is an older build than the repository. Publishing
the current code will do more for page speed than anything else. See
section 4, decision 1.

The wider design notes in `DESIGN-INSPIRATION.md` (hero, navigation,
testimonials, footer and the rest) stay a reference for the team; only the
button system from them is applied.

## 2. What changed

Eleven commits on top of `main`, in order.

| Commit | Change |
| --- | --- |
| Restructure the repository | Everything the browser serves moved into `site/`. One folder per page in `site/pages/`, shared files and all images in `site/assets/`. Images renamed to describe their content. |
| Fix seven isolated bugs | Broken testimonial arrows, dead "Explore our Programs" button, placeholder alt text, typos, a search action in the structured data that does not exist, a duplicate line. |
| Centre the testimonial navigation | Arrows and dots centred under the testimonial card. |
| Show each event card's own photo | The event photos fill their cards again, as on the live site, with real images that lazy-load. |
| Share one nav, footer, loader, FAQ, CTA and application modal | The parts every page repeats are now one set of markup, one stylesheet block and one script. See section 3.6. |
| Cache static files on Netlify and drop the loader delay | `site/_headers` sets cache rules. The loader hides as soon as the page has loaded. |
| Add the handover note | This document. |
| Replace emoji icons with line icons | The four service-card icons on Home and Services, and the three footer contact bullets, are inline SVG in the brand orange. They render the same on every device. |
| Note the icon change in the docs | Changelog and tracker. |
| Combine the tracker and the handover note | This document replaces `ISSUES.md`, with a PDF copy beside it. |
| One button component for all five pages | Filled, neutral and text-link tiers in `base.css`; every button and "Learn More" link on the site uses them. Lifts and the click ripple are gone. Course cards get a full-width Apply Now button. |

The other four pages now show the home page's header, footer, FAQ,
call-to-action banner and application form instead of their own versions,
which differed on every page. The home page itself renders as before.

## 3. What this means for how you work

### 3.1 Page URLs changed

Pages are served at `/`, `/about/`, `/services/`, `/projects/` and
`/contact/`. The old `about-us.html`, `service.html`, `projects.html` and
`contact.html` addresses redirect with a 301, so old links keep working.
The clean URLs depend on the rewrite rules in `site/_redirects`, which
Netlify reads. Any other host needs the same rules.

### 3.2 Deploying

`netlify.toml` sets `site/` as the publish folder. If the site is deployed by
linking this repository in Netlify, there is nothing to do. If it is deployed
by drag and drop, upload the contents of `site/`, not the repository root.

### 3.3 Running locally

Pages must be viewed through a web server because all paths are
root-relative. From the repository root:

```
python3 dev-server.py
```

Then open http://localhost:3000/. The script applies the same rewrites as
Netlify and sends `no-store`, so edits show on the next reload.

### 3.4 Images

`site/_headers` tells browsers to keep images for a year. When a picture
changes, give the file a new name. Replacing the file under the same name
will not reach returning visitors for up to a year. Stylesheets and scripts
refresh within an hour of a deploy on their own.

### 3.5 Forms

Every "Apply Now" on every page opens the same form, which sends the same
fields to Formspree: fullName, email, phone, country, program, experience,
message. The contact page form is separate (fullName, email, subject,
message). The Formspree endpoint is set once in `site/assets/js/main.js`.

### 3.6 The shared parts

The navigation bar, page loader, FAQ, call-to-action banner, application
modal and footer are shared.

- Their markup sits in each page's `index.html` between comments that say
  `(shared ...)`. It is identical on all five pages. The site has no build
  step, so when you change one of these parts, change it in all five files.
  Copy and paste the whole block; do not edit it in place on one page only.
- Their styles are in `site/assets/css/base.css`, under classes that start
  with `yt-`. Page stylesheets no longer style them.
- Their behaviour is in `site/assets/js/main.js` (`initChrome`): mobile
  menu, scroll effect, modal open and close, form submit, FAQ.
- Anything that should open the application form carries a `data-apply`
  attribute. Add a programme name to preselect it, for example
  `data-apply="Product Design"`.
- Buttons are one component with three tiers. `yt-btn yt-btn--primary` is
  the filled button, one per band. `yt-btn yt-btn--secondary` is the neutral
  button beside it. `yt-link` is the text link with an arrow, for
  informational actions; the arrow sits in its own `<span
  class="yt-link__arrow">`, and `yt-link--on-dark` is for navy backgrounds.
  Add `yt-btn--lg` in the hero and the CTA panel, `yt-btn--block` for
  full-width. Hover changes colour only: no lifts, no ripple.

## 4. Decisions for the team

These need a choice before code is written.

### Decision 1. How the live site is deployed (C-01, High)

The owner noticed every page is slow on a first visit and gets a little
better after two or three visits. Measured on 2026-12-23 with curl timings,
the static weight of every page and Chrome's network log.

Verdict: mostly the code that is live, plus one hosting setting the repo now
controls.

- The live site is an old build, not this repository. On youtechafrica.com
  the stylesheets, scripts and every `.webp` image return 404. The live home
  page is one HTML file with inline CSS and JS, 44 images with no lazy
  loading, the original PNG and JPEG files (one photo is 3.1 MB, each hero
  image 1.2 MB, about 20 MB in all) behind a fixed 2.4 s loading screen.
  The repository loads about 0.8 MB for the same page. The browser keeps
  those 20 MB, which is why the third visit feels faster.
- Netlify served every file with `max-age=0, must-revalidate` and the repo
  had no `site/_headers`. Even a warm visit made 30 or more round trips just
  to hear "not modified", and Netlify has no edge location in Africa. Fixed
  on this branch; takes effect on the next deploy.
- The loader added 0.6 to 1.5 s to every visit. Fixed on this branch.
- The live build has a broken image path that 404s on every load. Fixed in
  the repository.

Netlify's own server time is small. Measurements were taken from one machine
on a slow link, so the absolute numbers are high; the pattern is what matters.

To do: find out how the live site is deployed (Netlify site settings: linked
repository and branch, or a manual drag and drop), then publish `main`.

### Decision 2. Mentor and partner enquiries (B-03, Medium)

"Become A Mentor" and "Partner With Us" open the student application form
with Program Interest set to "Not Sure Yet". The form has no way to say the
sender is a mentor or a partner, so those enquiries arrive looking like
student applications. Options: add an "I am applying as" field, or send
mentors and partners to the contact form with the subject preset.

### Decision 3. Learner numbers (I-06, Medium)

The hero says "500+ learners across 6+ African countries"; the stats section
says 300 students trained. Pick one figure and use it in both places.

### Decision 4. Three calls to action in the navigation bar

The bar holds Apply Now, Call and WhatsApp in three different styles.
Suggested: keep Apply Now as the only filled button and make Call and
WhatsApp matching icon buttons. Two alternatives are a thin utility strip
above the bar, or a floating WhatsApp button at the bottom corner.

## 5. Small code items left

All are small and safe to do at any time.

| ID | Severity | What | Where | Fix |
| --- | --- | --- | --- | --- |
| I-16 | Low | Stat counters on Home and Services guess the suffix: "%" when the number is 80, "+" otherwise. | `site/pages/home/home.js`, `site/pages/services/services.js` | Read the suffix from `data-suffix`, as About and Projects do. |
| I-18 | Low | Font stack repeated instead of `var(--font)`. | `site/pages/contact/contact.css`, `site/pages/services/services.css` | Use the variable. |
| I-20 | Low | About half the colour variables in `base.css` are aliases kept for old page styles. | `site/assets/css/base.css` | Move page styles to the canonical names, then delete the aliases. |
| I-21 | Low | Projects loads Font Awesome from a CDN for a few icons; the rest of the site uses inline SVG. | `site/pages/projects/index.html` | Use inline SVG and drop the CDN request. |
| — | Low | The application modal does not return focus to the button that opened it. | `site/assets/js/main.js`, `closeApplicationForm` | Remember the trigger on open and focus it on close. |

## 6. Everything found and fixed

Twenty-three items, by severity. "Shared parts" means the commit "Share one nav,
footer, loader, FAQ, CTA and application modal across the five pages".

| ID | Severity | What was wrong | How it was fixed |
| --- | --- | --- | --- |
| B-01 | High | The home testimonial arrows called a function no script defined. Clicking threw an error and nothing moved. | Defined the function on top of the existing slide logic. |
| I-01 | High | FAQ questions on Home and Services were `<div>`s, so keyboard and screen-reader users could not open them. | All five FAQs use one `<button aria-expanded>` trigger. Shared parts. |
| I-12 | High | Every page repeated the nav, footer, loader, modal and FAQ under its own class names: about 11,500 lines for five pages, and a header change had to be made five times, five ways. | One markup block, one stylesheet block and one script for those parts. Each page keeps an identical copy because there is no build step. Shared parts. |
| I-02 | High | Service cards on Home were clickable `<div>`s that opened the form, unreachable from the keyboard, with a second "Learn More" link inside. | The card click is gone; the card's one action is its "Learn More" link. |
| I-22 | High | No cache rules for Netlify, so browsers re-asked for every file on every visit. | `site/_headers`: images a year, stylesheets and scripts an hour with background refresh, pages always revalidated. |
| B-02 | Medium | The hero's "Explore our Programs" button had no link and no handler. | Links to the courses section. |
| B-04 | Medium | The services form had no `name` attributes, so it could not submit without JavaScript and autofill worked badly. | Replaced by the shared form, whose fields all have names. Shared parts. |
| I-03 | Medium | Three of the four application modals lacked dialog semantics; none moved focus in on open. | One modal with `role="dialog"`, `aria-modal`, `aria-labelledby`; first field focused on open. Shared parts. |
| I-04 | Medium | Testimonial photos had "Student 1" to "Student 4" as alt text. | Alt text names the person. |
| I-05 | Medium | Typos in the home page copy ("Afica", "producct", "fleible enugh", and others). | Corrected. |
| I-13 | Medium | The five forms sent different field names to the same Formspree inbox, so exports were unreadable. | One application form sends fullName, email, phone, country, program, experience, message from every page. Shared parts. |
| I-14 | Medium | Every page hid its content behind a loader for 0.6 to 1.5 s after it had already loaded. | The loader hides the moment the page has loaded, with a 2.5 s cap and a 3 s CSS fallback. |
| I-10 | Low | Course "Apply Now" links used `href="#"`. | They are full-width filled buttons. |
| C-02 | Medium | The orange "Learn More →" text links were the main call to action on cards and did not read as buttons; five pages had five button specs, six hover oranges, lifts and a ripple. Raised by the owner 2026-12-23 and reviewed against the design catalog. | One component in `base.css`: filled, neutral and text-link tiers, two sizes, colour-only hover. Course cards get a filled Apply Now; informational links are the text-link tier with the arrow in its own span. The rest of the design notes stay a proposal. |
| B-05 | Low | Event cards showed a zoomed crop, and the second card used the first card's photo. | Each card has its own photo filling the card, lazy-loaded, with alt text. |
| I-07 | Low | The footer omitted Projects on every page. | The shared footer lists all five pages. Shared parts. |
| I-08 | Low | The WhatsApp community button was a `<button>` with an `href`, which is invalid HTML. | It is a link with `target="_blank" rel="noopener"`. Shared parts. |
| I-09 | Low | Thirteen leftover attributes from an old Formspree script. | Gone with the shared form. Shared parts. |
| I-11 | Low | The structured data advertised a site search that does not exist. | Removed. |
| I-15 | Low | The about page found its Apply buttons by their text, so renaming a button broke it. | Every trigger carries `data-apply`. Shared parts. |
| I-17 | Low | A dead option was passed to the FAQ helper on two pages. | The shared script calls the helper without it. Shared parts. |
| I-19 | Low | A duplicated line in the home script. | Removed. |
| C-03 | Low | Emoji icons in the service cards and footer rendered differently on Windows, Android and iOS and could not take the brand colour. Raised by the owner 2026-12-24. | Inline SVG line icons in the brand orange on both service pages and in the footer of all five. |

## 7. Checks done on this branch

- Every local path on every page resolves. No console errors on any page.
- Home page: the computed style of every element in every section was
  compared before and after the shared-parts change. No differences apart
  from the two hero buttons becoming flex boxes at the same size.
- Other pages: their own sections unchanged by the same comparison, and the
  shared parts compute identically on all five pages.
- Mobile menu, modal open and close, programme preselect, form validation,
  FAQ, scroll effect, loader and the new icons tested in Chrome.
- The shared footer block is byte-identical on all five pages after the icon
  change.
- After the button change: hero, service, course and path cards, CTA panel,
  modal and contact form checked on desktop; mobile menu button at 400px; a
  course button opens the form; the CTA, modal and footer blocks are
  identical on all five pages.
