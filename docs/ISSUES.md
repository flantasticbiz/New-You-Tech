# Bugs and issues

Tracking list for the You-Tech Africa website. The first entries come from a
full code review on 2026-12-23. New concerns are added at the bottom as they
come up.

How to use this file:

- Tick the box when an item is fixed and add the commit hash at the end of the
  entry.
- Each entry has an ID, a severity (High, Medium, Low), where it is, what is
  wrong, and a suggested fix.
- Line numbers were correct on 2026-12-23 and may drift as files change. The
  de-duplication on 2026-12-24 moved the nav, footer, loader, FAQ, CTA and
  modal into shared blocks, so line numbers inside those parts no longer apply.

## Bugs (something is broken)

- [ ] **B-03 · Medium · Mentor and partner CTAs open the student application form.**
  Where: `site/pages/home/index.html` lines 537 and 547; `site/pages/home/home.js` lines 155 to 163.
  "Become A Mentor" and "Partner With Us" open the same modal as "Apply Now"
  and set Program Interest to "Not Sure Yet". The form has no way to say the
  sender is a mentor or a partner, so those enquiries arrive looking like
  student applications.
  Fix: add an "I am applying as" field, or send mentors and partners to the
  contact form with the subject preset.

## Issues (works, but wrong, inconsistent or hard to maintain)

### Accessibility

- [ ] **I-02 · High · Service cards on Home are clickable divs.**
  Where: `site/pages/home/index.html` lines 253 to 271.
  Each card opens the application form on click (now through a `data-apply`
  attribute) but is a `<div>`, so it cannot be focused or activated from the
  keyboard.
  Fix: put the click on a real button or link inside the card, or give the
  card `role="button"` and `tabindex="0"` with a key handler.

### Markup and content

- [ ] **I-06 · Medium · Hero badge and stats disagree on learner numbers.**
  Where: `site/pages/home/index.html` lines 192 and 390.
  The hero says "500+ learners across 6+ African countries"; the stats section
  says 300 students trained.
  Fix: pick one source of truth and use it in both places.

- [ ] **I-10 · Low · Course "Apply Now" links use `href="#"`.**
  Where: `site/pages/home/index.html` lines 298, 311, 324 and 337.
  Harmless with JS, but they are buttons dressed as links.

### Consistency and maintainability

- [ ] **I-16 · Low · Stat suffix is guessed from the number.**
  Where: `site/pages/home/home.js` line 106; `site/pages/services/services.js` line 134.
  The counter shows "%" when the target is exactly 80 and "+" otherwise.
  About and Projects read the suffix from a data attribute.
  Fix: use `data-suffix` on all pages.

- [ ] **I-18 · Low · Hardcoded font family in page stylesheets.**
  Where: `site/pages/contact/contact.css` lines 15 and 108; `site/pages/services/services.css` line 9.
  These repeat the font stack instead of using `var(--font)` from
  `site/assets/css/base.css`.

- [ ] **I-20 · Low · Legacy token aliases in the shared stylesheet.**
  Where: `site/assets/css/base.css` lines 17 to 28, plus the duplicate text and surface
  names below them.
  About half the custom properties are aliases kept for old page styles. They
  work, but a newcomer sees five names for one colour.
  Fix: migrate page styles to the canonical names, then delete the aliases.

- [ ] **I-21 · Low · Icons are handled two ways.**
  Projects loads Font Awesome 6.4.0 from a CDN for 45 icons; the other four
  pages use inline SVG. (The emoji icons in the service cards and the footer
  contact list were replaced with inline SVG on 2026-12-24.)
  Fix: pick one approach. Inline SVG avoids the extra request.

## Concerns raised in discussion

Added as they come up, numbered C-01 onwards, same format as above.

- [ ] **C-01 · High · Pages load slowly on first visits, then improve after about the third visit.**
  Raised 2026-12-23. Owner's observation: every page is slow at first, and it
  gets a little better after two or three visits, as if the browser is caching
  the whole site. Question: is this the code or the hosting?
  Measured 2026-12-23 (curl timings, static weight of every page, Chrome
  network log). Verdict: mostly the code, and specifically the version that is
  live, plus one hosting setting the repo can control.
  1. The live site is an old build, not this repo. On youtechafrica.com the
     files `site/css/*.css`, `site/js/*.js` and every `.webp` return 404. The live home
     page is one HTML file with inline CSS and JS, 44 images with no lazy
     loading, and the original PNG and JPEG files: one photo is 3.1 MB, each
     hero image 1.2 MB, about 20 MB in total, behind a fixed 2.4 s loading
     screen. The repo at HEAD loads about 0.8 MB for the same page. The browser
     keeps those 20 MB, so the third visit feels faster. Fix: find out how the
     live site is deployed (Netlify site settings: linked repo and branch, or a
     manual drag-and-drop) and publish the current main branch.
  2. Netlify serves every file with `Cache-Control: public, max-age=0,
     must-revalidate`, and the repo has no `site/_headers` file. Even a warm visit
     makes 30 or more round trips just to hear "not modified". Netlify has no
     edge location in Africa, so each round trip is slow from Nigeria. Fix:
     see I-22 (done: `site/_headers`, effective on the next deploy).
  3. The artificial loader delays (I-14) added 0.6 to 1.5 s to every visit, warm
     or cold. Done: the loader now hides as soon as the page has loaded.
  4. The live build also has a broken image path (backslash-escaped spaces in
     a screenshot file name) that 404s on every load. Already fixed in the
     repo.
  Netlify's own server time is small: a conditional request came back as fast
  as a bare TLS handshake. Caveat: measurements were taken from this machine
  on a slow and flaky link, not from the owner's device, so absolute numbers
  are high; the pattern is what matters.

- [ ] **C-02 · Open · The orange "Learn More →" style links do not look like standard buttons.**
  Raised 2026-12-23. Where: `site/pages/home/index.html` card and section links with class
  `orange-link` ("Learn More About Us →", "Learn More →", "Apply Now →",
  "Become A Mentor →"), and the same pattern on the other pages.
  Owner's observation: these text links with a trailing arrow are used as the
  main call to action on cards and do not look standard. Wider ask: use the
  design catalog at `E:\Product Design Tools` for inspiration on buttons and
  on other parts of the site too.
  Reviewed 2026-12-23 against the catalog (1,188 items, five scouts, one
  critic). Result: `docs/DESIGN-INSPIRATION.md`. It proposes one button
  component for all five pages (8px radius, 40px and 48px sizes, colour-only
  hover, no lifts or ripples), a rebuilt text-link tier with the arrow in its
  own span, a single token set, and section-by-section picks for nav, hero,
  services, courses, stats, events, testimonials, FAQ, CTA, footer and team,
  each with the catalog item path and screenshot. Decision on the direction
  belongs to the team; the button and link rebuild can be done in the repo.

## Fixed

Move items here when they are done, with the commit hash.

- [x] **B-01 · High · Home testimonial arrows throw an error.**
  Where: `site/pages/home/index.html` lines 498 to 499.
  The previous and next buttons call `moveCarousel()`, which no script defines.
  Clicking either arrow throws a ReferenceError and nothing moves. Only the
  dots and the 8-second auto-advance work.
  Fix: define `moveCarousel(step)` in `site/pages/home/home.js` on top of the existing
  `goToSlide`, or remove the arrows.
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **B-02 · Medium · "Explore our Programs" button does nothing.**
  Where: `site/pages/home/index.html` line 198.
  The hero's second button has no handler and no link.
  Fix: make it a link to the courses section or to `site/pages/services/index.html`.
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **B-05 · Low · Event cards showed a zoomed crop instead of the photo.**
  Where: `site/pages/home/index.html` events section; `site/pages/home/home.css`
  `.event-card`.
  Root cause: on the live site the `<img>` inside each card never loaded (a
  broken path), so visitors saw the card's CSS background photo scaled to fill.
  In the repo the image path works, so the full-size image rendered inside the
  180px card and overflowed as a zoomed crop, and the second card used the
  first card's file.
  Fixed 2026-12-23: each card now has one real `<img>` of its own event photo,
  filling the card with `object-fit: cover`, lazy-loaded and with alt text.
  Looks as the live site did. Commit "Show each event card's own photo".

- [x] **I-04 · Medium · Testimonial photos on Home have placeholder alt text.**
  Where: `site/pages/home/index.html` lines 445, 458, 471 and 484.
  The alt text is "Student 1" to "Student 4" instead of the person's name.
  Fix: use "Portrait of Chima Worlu" and so on, matching the hero avatars.
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **I-05 · Medium · Typos in Home page copy.**
  Where: `site/pages/home/index.html` lines 195, 449, 475 and 488.
  "mentorship need to thrive" should be "needed"; "You-Tech Afica";
  "collaboration ," has a stray space; "producct designer"; "fleible enugh".
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **I-11 · Low · JSON-LD advertises a site search that does not exist.**
  Where: `site/pages/home/index.html` lines 76 to 83.
  The `SearchAction` points at `?s=` on a static site with no search.
  Fix: remove the `potentialAction` block.
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **I-19 · Low · Duplicate line.**
  Where: `site/pages/home/home.js` lines 76 to 77.
  `aria-expanded` is set to "false" twice.
  Fixed 2026-12-23 on branch fix/site-issues, commit "Fix seven isolated bugs".

- [x] **I-12 · High · The code is long because every page repeats the same parts under its own names.**
  Sizes today: each page is 500 to 800 lines of HTML, 1,000 to 1,800 lines of
  CSS and 110 to 290 lines of JS, about 11,500 lines in all for a five-page
  site. Most of it is repetition. Each page stylesheet restyles the navbar,
  footer, hero, preloader, modal and FAQ with its own class names, and each
  page script rewrites the mobile menu, scroll state, modal and form submit.
  Each HTML file carries its own copy of the nav, footer with inline SVG
  icons, application modal and a 54-line FAQ schema block. A change to the
  header must be made five times, five ways.
  Limits: the CSS and JS repetition can be removed in plain files. The HTML
  repetition cannot be removed without either a small build step (templates)
  or injecting the nav and footer with JavaScript, and the contributing rules
  forbid a build step. That part is a team decision. The same widget has a different id or class on every
  page:

  | Page | Mobile menu | Apply trigger | Modal id | FAQ selectors | Success UI |
  | --- | --- | --- | --- | --- | --- |
  | Home | `navLinks`, inline `onclick` | `onclick="openApplicationForm()"` | `applicationModal` | `.faq-item`, `.faq-q` | shared dialog |
  | About | `mobileMenu` | any `.btn-primary` whose text says Apply Now | `appModalOverlay` | `.faq-item`, `.faq-question` | shared dialog |
  | Services | `mobile-menu` plus overlay | `.trigger-apply` | `application-modal` | `.faq-item`, `.faq-question` | panel inside the modal |
  | Projects | `nav-links`, Font Awesome icons | `.open-application-form` | `applicationModal` | `.faq-row`, `.faq-trigger` | shared dialog |
  | Contact | `header__mobile-nav` | none | `successModal` only | `.accordion__item` | own modal in the HTML |

  Fix: use one shared markup structure for nav, footer, loader and modal,
  style it in `site/assets/css/base.css`, and drive it from `site/assets/js/main.js`.
  The nav, loader, FAQ, CTA banner, application modal and footer now have one markup, one stylesheet block (`site/assets/css/base.css`, classes `yt-*`) and one script (`site/assets/js/main.js`, `initChrome`). Each page keeps a copy of that markup (no build step), so a change to it is still made in five files, but they are now identical copies. The site went from 11,298 to about 7,150 lines. Page stylesheets lost every rule that styled those parts under their own names. Fixed 2026-12-24 on branch fix/site-issues, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-01 · High · FAQ triggers on Home and Services are not keyboard reachable.**
  Where: `site/pages/home/index.html` lines 561 to 581; `site/pages/services/index.html` lines 464 to 524.
  The question rows are `<div>` elements with click handlers, so keyboard and
  screen-reader users cannot open them, and there is no `aria-expanded`.
  About, Projects and Contact use `<button>` correctly.
  Fix: change the triggers to `<button type="button" aria-expanded="false">`.
  All five FAQs now use the shared `<button class="yt-faq__q" aria-expanded>` trigger. Fixed 2026-12-24 on branch fix/site-issues, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-03 · Medium · Application modals lack dialog semantics and focus handling.**
  Where: `site/pages/home/index.html` line 642; `site/pages/services/index.html` line 622; `site/pages/projects/index.html` line 553.
  Of the four application modals, only the one on About has `role="dialog"`
  and `aria-modal`. No page moves focus into the modal on open, keeps it
  there, or returns it to the trigger on close.
  Fix: add the role and `aria-modal`, focus the first field on open, return
  focus to the trigger on close.
  The shared modal has `role="dialog"`, `aria-modal`, `aria-labelledby` and `aria-hidden`, and the first field is focused on open. Focus is not yet returned to the trigger on close. Fixed 2026-12-24 on branch fix/site-issues, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-13 · Medium · The five forms send different field names to the same Formspree inbox.**
  Home: fullName, email, phone, country, program, experience, message.
  About: fullName, emailAddr, phoneNum, courseTrack, programDelivery, appDescription.
  Services: name, email, phone, experience_level, program_track, message.
  Projects: firstName, lastName, email, phone, interest, experience, message, timestamp.
  Contact: fullName, email, subject, message.
  Submissions land in Formspree with mismatched columns, so exports are hard
  to read.
  Fix: agree one field set and use it on every page.
  The four application forms are now one shared form posting fullName, email, phone, country, program, experience, message from every page. The contact page form (fullName, email, subject, message) stays separate because it is a different form. Fixed 2026-12-24 on branch fix/site-issues, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-15 · Low · About page finds its Apply buttons by their text.**
  Where: `site/pages/about/about.js` lines 49 to 53.
  Any `.btn-primary` whose text contains "Apply Now" opens the modal. Renaming
  a button silently breaks it.
  Fix: use a trigger class, as the other pages do.
  Every Apply trigger now carries a `data-apply` attribute (optionally with a programme name) that the shared script listens for. Fixed 2026-12-24 on branch fix/site-issues, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-22 · High · No cache headers file for Netlify.**
  Where: web root `site/` (there is `site/_redirects` but no `site/_headers` or `netlify.toml`).
  Netlify's default is `max-age=0, must-revalidate`, so browsers re-ask for
  every image, stylesheet and script on every visit. Found while measuring
  C-01.
  Fix: add a `site/_headers` file with `Cache-Control: public, max-age=31536000,
  immutable` for `/images/*`, `/css/*` and `/js/*`, and a short max-age for
  HTML. Pair it with versioned file names or a query string on CSS and JS so
  updates are picked up.
  Added `site/_headers`: images cached for a year (rename a picture when it changes), stylesheets and scripts cached for an hour and refreshed in the background for a week after that (`stale-while-revalidate`), pages always revalidated. No file renaming or query strings needed. Takes effect on the next Netlify deploy. Fixed 2026-12-24 on branch fix/site-issues, commit "Cache static files on Netlify and drop the loader delay".

- [x] **I-14 · Medium · Artificial loading screens on every visit.**
  Where: `site/assets/js/main.js`, `initChrome`, the loader block (since the
  de-duplication there is one loader for all pages; it waits 600 ms after load).
  Each page hides its content behind a loader for 600 ms after the page has
  already finished loading.
  Fix: remove the delay, or show the loader only until the fonts and hero
  image are ready.
  The loader now hides the moment the page has loaded, with a 2.5 s cap on slow connections and a 3 s CSS fallback if the script does not run. Fixed 2026-12-24 on branch fix/site-issues, commit "Cache static files on Netlify and drop the loader delay".

- [x] **B-04 · Medium · Services form cannot submit without JavaScript.**
  Where: `site/pages/services/index.html` lines 643 to 703.
  The inputs have ids but no `name` attributes, and the form has no `action`.
  The script builds the payload by id, so it works with JS, but the browser
  has nothing to submit natively and autofill works worse.
  Fix: add `name` attributes that match the other forms.
  The services page now uses the shared application form, whose fields all have `name` attributes. Fixed 2026-12-24 by the de-duplication, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-07 · Low · Footer navigation omits Projects on all five pages.**
  The top nav links to Projects; every footer lists only Home, About, Services
  and Contact.
  The shared footer lists Home, About Us, Services, Projects and Contact Us. Fixed 2026-12-24 by the de-duplication, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-08 · Low · Invalid `href` on a button.**
  Where: `site/pages/home/index.html` line 595.
  The WhatsApp community button is a `<button>` with an `href`. The script
  handles the click, so it works, but the attribute is invalid HTML.
  Fix: make it an `<a>` with `target="_blank" rel="noopener"` and drop the
  JS handler.
  The button is now an `<a target="_blank" rel="noopener">` in the shared CTA banner. Fixed 2026-12-24 by the de-duplication, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-09 · Low · Leftover attributes from an old form integration.**
  Where: `site/pages/home/index.html` lines 654 to 692.
  Thirteen `data-fs-field` and `data-fs-error` attributes and empty error
  spans remain from an earlier Formspree script. Nothing reads them.
  The shared form has no leftover attributes. Fixed 2026-12-24 by the de-duplication, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".

- [x] **I-17 · Low · Dead option passed to the FAQ helper.**
  Where: `site/pages/about/about.js` line 127; `site/pages/contact/contact.js` line 42.
  `aria: true` is passed, but the helper in `site/assets/js/main.js` has no such option.
  The about and contact scripts no longer call the FAQ helper; the shared script does, without the option. Fixed 2026-12-24 by the de-duplication, commit "Share one nav, footer, loader, FAQ, CTA and application modal across the five pages".
