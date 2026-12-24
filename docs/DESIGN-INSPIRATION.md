# Design inspiration from the catalog

You-Tech keeps its navy and orange but borrows the plain marketing grammar of Tailwind Plus: white pages, real learner photos, one navy band and one navy panel per page, and a single 8px button component shared by all five pages. The orange text link with an arrow stays, but it becomes a quiet weight-600 tertiary whose arrow sits in its own span and nudges 4px on hover, while the real conversion actions become filled buttons. Energy comes from photos, orange icon tiles, an eyebrow, a hand-drawn underline swash under one headline phrase and a dated next-cohort banner, not from lifts, ripples, shimmer or glows.

## What looks off today

- Home, service cards and course cards: `orange-link` is the main call to action on 13 cards. The arrow is typed into the label, a 2px underline grows from width 0 on hover, and four course cards force it to 13px inline. `site/pages/home/home.css` 347 to 359, `site/pages/home/index.html` 298, 311, 324, 337.
- Home, course and path cards: "Apply Now", "Become A Mentor" and "Partner With Us" are `href="#"` anchors with `preventDefault`. They open a modal, so they should be buttons.
- Home, service cards: emoji icons in a 40px tile render differently on Windows, Android and iOS and cannot take the brand colour. `site/pages/home/index.html` 254 to 272.
- Home, service cards: the card has an `onclick` that opens the modal and a nested "Learn More" link that goes to about-us. Two targets, one tap.
- All five pages: five primary button specs. Home `#C2410C` 7px radius 12px 26px; about `#F26522` 6px radius 2px border; services `.btn-orange` 8px 10px 22px; projects 14px 28px; contact `.625rem 1.25rem`. Six hover oranges and none is the token `--color-accent-dark`. `site/pages/home/home.css` 153 to 160 and 258 to 282, `site/pages/about/about.css` 176 to 225, `site/pages/services/services.css` 125 to 140 and 409 to 440, `site/pages/projects/projects.css` 769 to 803, `site/pages/contact/contact.css` 232 to 283.
- All five pages: outline buttons differ. 1.5px border on home and contact, 2px that fills orange on hover on about and services, 1px `#FFE4DC` on projects.
- All five pages: white on `#F26522` is 3.15:1 and fails AA. Home and contact drifted to `#C2410C` to fix it, so two oranges now coexist on buttons.
- About and services: a JS ripple on buttons plus translateY lifts of 1, 1.5 and 2px depending on the page.
- Home hero: 20-slide stock marquee, 10 duplicated images, shimmer letters on the h1, copy centred above the band so headline and photos fight for the fold. `site/pages/home/index.html` 184 to 235, `site/pages/home/home.css` 239 to 251.
- Home hero: "Explore our Programs" has no href and no handler. `site/pages/home/index.html` 198.
- Home nav: seven controls in a 68px bar with no container, the Apply button hidden on phones, a dropdown menu with no backdrop, no scroll lock and no Escape. `site/pages/home/home.css` 109 to 178, 932 to 980.
- Home events: three 180px tiles with no title, date or venue, a CSS background plus an `<img>`, and the second card repeats the first photo. `site/pages/home/index.html` 364.
- Home testimonials: arrows call `moveCarousel`, which does not exist. Stars are text glyphs. Quote is grey italic. Portrait box is 180x200 but the photos have four different aspect ratios. `site/pages/home/index.html` 444.
- Home stats: three 42 to 64px numbers floating on an orange strip with a 13px label.
- Home FAQ: a `<div>` toggle with a text glyph, six bordered boxes. The other four pages already use a button and an SVG.
- Home final CTA: a peach gradient box that merges with the white page, and a WhatsApp `<button>` carrying an `href`. `site/pages/home/index.html` 541.
- All five pages: footer uses emoji bullets for contact, 40px boxed social icons with a lift hover, and omits Projects from navigation.
- About team: square photos with a gradient hover overlay and uppercase letter-spaced roles read corporate.
- Stylesheets: 20 radius values, 43 shadow literals, five focus rings, four orange RGB triplets, mixed px and rem, no spacing scale, and base.css defines each colour under two to five names.

## Button system

> Applied on 2026-12-24 under the site's `yt-` names: `.yt-btn`, `.yt-btn--primary`, `.yt-btn--secondary`, `.yt-btn--lg`, `.yt-btn--block`, `.yt-link`, `.yt-link__arrow`, `.yt-link--on-dark`. Variants not yet needed (inverse, soft, icon-only, on-dark secondary) were left out. The rest of this document is still a proposal.

One component in `site/assets/css/base.css`. Delete the per-page button rules listed above, the ripple script and every translateY lift. Two sizes only: md (40px) for nav, cards, forms and the modal; lg (48px) for the hero and the final CTA panel. Icons inside buttons are inline SVG, `fill: currentColor`, `aria-hidden="true"`, 16px at md and 20px at lg.

Shared base, used by tier 1 and tier 2:

```css
.btn {
  font-family: var(--font);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  min-height: 40px;
  font-size: 14px;
  line-height: 20px;
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid transparent;   /* filled and outline measure the same */
  border-radius: var(--radius-sm);  /* 8px */
  text-decoration: none;
  cursor: pointer;
  transition: background-color var(--transition-fast), color var(--transition-fast),
              border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.btn--lg { padding: 12px 20px; min-height: 48px; font-size: 16px; line-height: 24px; }
.btn--block { width: 100%; }
.btn--icon { width: 40px; padding: 0; }
.btn svg { width: 16px; height: 16px; flex: none; }
.btn--lg svg { width: 20px; height: 20px; }
.btn svg:last-child { margin-right: -2px; }
.btn svg:first-child { margin-left: -2px; }
.btn:active { transform: scale(.98); }
.btn:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
.btn:disabled, .btn[aria-disabled="true"] { opacity: .5; pointer-events: none; }
```

Tier 1, primary. The fill is `--color-accent-strong` (`#C2410C`, 5.18:1 with white). Brand orange `#F26522` stays loud on icon tiles, eyebrows, the swash, stars and badges. One primary per band.

```css
.btn-primary {
  background: var(--color-accent-strong);
  color: var(--white);
  box-shadow: var(--shadow-xs);
}
.btn-primary:hover,
.btn-primary:active { background: var(--color-accent-deep); }

/* on navy surfaces: final CTA panel, services band */
.btn-primary--inverse { background: var(--white); color: var(--color-primary); box-shadow: none; }
.btn-primary--inverse:hover { background: var(--color-accent-light); }
.btn-primary--inverse:focus-visible { outline-color: var(--white); }
```

Tier 2, secondary. Neutral on white, ghost on navy. Never a second orange fill.

```css
.btn-secondary {
  background: var(--white);
  color: var(--color-primary);
  border-color: var(--color-hairline-strong);
  box-shadow: var(--shadow-xs);
}
.btn-secondary:hover { background: var(--color-surface-soft); border-color: #9CA3AF; }
.btn-secondary:active { background: var(--color-surface-strong); }

/* warm variant for a pair that sits on white */
.btn-soft { background: var(--color-accent-light); color: var(--color-accent-strong); }
.btn-soft:hover { background: var(--color-accent-mid); }

/* on navy */
.btn-secondary--on-dark {
  background: transparent;
  color: var(--white);
  border-color: rgba(255, 255, 255, .2);
  box-shadow: none;
}
.btn-secondary--on-dark:hover { background: rgba(255, 255, 255, .1); }
.btn-secondary--on-dark:active { background: rgba(255, 255, 255, .15); }
.btn-secondary--on-dark:focus-visible { outline-color: var(--color-accent-soft); }
```

Tier 3, tertiary text link with arrow. This replaces `orange-link`. Markup is the label, a space, then the arrow in its own span. When it opens the modal it is a `<button type="button">`, never `href="#"`.

```html
<a href="about-us.html" class="btn-link">Learn more <span class="btn-link__arrow" aria-hidden="true">&rarr;</span></a>
<button type="button" class="btn-link" onclick="openApplicationForm('Mentor')">Become a mentor <span class="btn-link__arrow" aria-hidden="true">&rarr;</span></button>
```

```css
.btn-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0;
  background: none;
  border: 0;
  font: inherit;
  font-size: 14px;
  line-height: 24px;
  font-weight: 600;
  color: var(--color-accent-strong);
  text-decoration: none;
  text-align: left;
  border-radius: var(--radius-xs);   /* shapes the focus ring */
  cursor: pointer;
  transition: color var(--transition-fast);
}
.btn-link:hover { color: var(--color-accent-deep); }
.btn-link:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 2px; }
.btn-link:disabled { opacity: .5; pointer-events: none; }
.btn-link__arrow {
  display: inline-block;
  width: 16px;
  transition: transform 300ms var(--ease-out);
}
.btn-link:hover .btn-link__arrow { transform: translateX(4px); }

/* beside a filled button in the hero: navy, so the button is the only orange object */
.btn-link--ink { color: var(--color-primary); }
.btn-link--ink:hover { color: var(--color-accent-strong); }

/* on navy */
.on-dark .btn-link { color: var(--color-accent-soft); }
.on-dark .btn-link:hover { color: var(--white); }
.on-dark .btn-link:focus-visible { outline-color: var(--color-accent-soft); }

@media (prefers-reduced-motion: reduce) {
  .btn-link__arrow { transition: none; }
  .btn-link:hover .btn-link__arrow { transform: none; }
}
```

Rule for cards. A card gets a filled button when the action converts: course cards get a full-width md `.btn-primary` "Apply now" pinned to the bottom (card is `flex-direction: column`, button has `margin-top: auto`), with an optional "See curriculum" tier 3 under it. A card gets a tier 3 link when the action is informational: service and event cards get "Learn more", path cards get "Become a mentor" or "Partner with us" as tier 3 buttons. The link sits in its own `<p>` with `margin-top: 24px` pushed to the bottom (body `flex: 1 1 auto`) so links align across cards. Never both a card `onclick` and a nested link. No pills on buttons; pill radius is for tags and badges only. Nothing below 14px.

## Tokens

Add to `:root` in `site/assets/css/base.css`. Page stylesheets use these names only. After migration delete `--primary`, `--accent`, `--orange`, `--accent-orange`, `--accent-light`, `--orange-light`, `--bg-light`, `--light-bg`, `--card-dark`, `--navy-card`, `--text-gray`, `--text-muted` and the duplicate font names. Note that `--radius-sm` moves from 6px to 8px and `--radius-lg` from 20px to 16px; `about.css` and `contact.css` already use them and will pick up the change.

```css
:root {
  /* colour (existing names kept) */
  --color-primary: #0B1437;        /* ink and dark surfaces */
  --color-accent: #F26522;         /* icon tiles, eyebrows, swash, stars, badges, focus ring */
  --color-accent-dark: #D9531A;    /* kept for badges and the swash only */
  --color-accent-light: #FFF4EE;   /* soft button, stat tiles, warm bands */
  --color-accent-mid: #FDDCCC;     /* soft hover, swash fill */
  --color-accent-soft: #FF8A4C;    /* links, icons and focus ring on navy */
  --white: #FFFFFF;

  /* colour (new) */
  --color-accent-strong: #C2410C;  /* button fill, text links on white */
  --color-accent-deep: #9A3412;    /* hover and pressed */
  --color-text: #0B1437;
  --color-text-mid: #4A5568;       /* existing */
  --color-text-muted: #6B7280;     /* replaces --color-text-light and --text-light */
  --color-text-on-dark: #FFFFFF;
  --color-text-on-dark-muted: #D1D5DB;
  --color-canvas: #FFFFFF;
  --color-surface-soft: #F9FAFB;   /* replaces --color-bg-accent, --bg-light, --light-bg */
  --color-surface-strong: #F3F4F6; /* replaces --light-gray */
  --color-hairline: #E5E7EB;       /* replaces --border-gray, --color-border, --border */
  --color-hairline-strong: #D1D5DB;
  --color-hairline-on-dark: rgba(255, 255, 255, .12);  /* replaces --border-dark */
  --color-dark-card: #1A2340;      /* existing; the only dark-card fill */
  --color-ring: rgba(11, 20, 55, .10);  /* inset ring on images and tiles */
  --whatsapp: #25D366;             /* icon only */

  /* type: Plus Jakarta Sans, px, one scale for all pages */
  --text-display: clamp(40px, 5vw, 56px);  /* h1, 800, lh 1.1, ls -0.02em */
  --text-h2: clamp(30px, 3.5vw, 40px);     /* section titles, 700, lh 1.15, ls -0.02em */
  --text-h3: 22px;                         /* sub-sections, modal titles, 700, lh 1.3 */
  --text-card-title: 18px;                 /* 600, lh 1.45 */
  --text-lede: 18px;                       /* 500, lh 1.55; 20px lh 1.6 from 640px */
  --text-body: 16px;                       /* 400, lh 1.6 */
  --text-small: 14px;                      /* 400, lh 1.5 */
  --text-caption: 13px;                    /* 500, lh 1.4; dates and meta only */
  --text-eyebrow: 14px;                    /* 600, lh 1.4, sentence case, accent-strong */
  --text-button: 14px;                     /* 600, lh 20px */
  --text-button-lg: 16px;                  /* 600, lh 24px */
  --text-stat: 36px;                       /* 600, lh 1.1, ls -0.025em */

  /* spacing */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;
  --section-y: 64px;       /* 96px from 1024px */
  --container: 1280px;
  --gutter: 24px;          /* 32px from 1024px */
  --grid-gap: 32px;
  --nav-height: 72px;      /* was 68px */

  /* radius */
  --radius-xs: 4px;        /* tag chips, focus shape on text links */
  --radius-sm: 8px;        /* buttons, inputs, icon tiles, drawer rows (was 6px) */
  --radius-md: 12px;       /* cards, hero mosaic tiles */
  --radius-lg: 16px;       /* images, event cards, stat group, bento cards (was 20px) */
  --radius-xl: 24px;       /* final CTA panel, modal card, partner band */
  --radius-pill: 9999px;   /* tags, badges, announcement pill only */

  /* shadow */
  --shadow-xs: 0 1px 2px rgba(11, 20, 55, .05);                                        /* buttons at rest */
  --shadow-sm: 0 4px 12px rgba(11, 20, 55, .08);                                       /* card hover, nav scrolled */
  --shadow-md: 0 10px 15px -3px rgba(11, 20, 55, .10), 0 4px 6px -4px rgba(11, 20, 55, .10); /* hero photo tiles */
  --shadow-lg: 0 16px 48px -8px rgba(11, 20, 55, .16);                                 /* modal, CTA panel */
  --ring-inset: inset 0 0 0 1px rgba(11, 20, 55, .10);

  /* motion */
  --ease-out: cubic-bezier(0, 0, .2, 1);
  --transition-fast: 150ms ease;   /* existing; colour changes */
  --transition: 300ms var(--ease-out); /* arrow nudge, image hover */
}
```

Forms, one rule for all five pages: input height 44px, padding 12px 16px, `1px solid var(--color-hairline-strong)`, radius `var(--radius-sm)`, font 16px, placeholder `#9CA3AF`; focus `border-color: var(--color-accent)` and `box-shadow: 0 0 0 3px rgba(242,101,34,.15)`. On navy the input background is `rgba(255,255,255,.05)` with a `--color-hairline-on-dark` border. Labels 14px 600 with 6px below. Dark cards use no shadow: `1px solid var(--color-hairline-on-dark)` on `--color-dark-card`. No orange glows anywhere. Card hover is colour or image opacity (.75) only.

## Section by section

### Nav

- Pick: `components.navigation.headers.tailwind--with-call-to-action`
- Item: `E:/Product Design Tools/library/components/navigation/headers/tailwind--with-call-to-action/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.navigation.headers.tailwind--with-call-to-action.jpg`
- Borrow: white sticky bar, 72px, 1280px container, logo 32px. Links 14px/24 600 navy, gap 48px. Right zone is one "Contact" text link plus the md `.btn-primary` "Apply now", which stays in the bar beside the hamburger on phones. Hamburger 44px hit area, 24px stroke-1.5 icon. Mobile: right slide-over panel max 384px, backdrop `rgba(11,20,55,.3)`, links as 8px-radius rows 16px/28 600, hover `--color-surface-soft`, hairline dividers. About 25 lines of JS: toggle, `aria-expanded`, body scroll lock, Escape, focus return.

Drawer bottom bar, second pick: `components.navigation.headers.tailwind--with-icons-in-mobile-menu`
- Item: `E:/Product Design Tools/library/components/navigation/headers/tailwind--with-icons-in-mobile-menu/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.navigation.headers.tailwind--with-icons-in-mobile-menu.jpg`
- Borrow only the sticky two-cell bar at the bottom of the drawer: `position: sticky; bottom: 0`, grid 1fr 1fr, background `--color-surface-strong`, cells 12px padding, 16px/28 600 navy, 1px divider `rgba(11,20,55,.05)`, hover `#E5E7EB`. Cells are "Call us" and "WhatsApp" with 20px icons. The Call and WhatsApp pills leave the top bar.

### Hero

- Pick: `components.marketing.heroes.tailwind--with-image-tiles`
- Item: `E:/Product Design Tools/library/components/marketing/heroes/tailwind--with-image-tiles/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.heroes.tailwind--with-image-tiles.jpg`
- Borrow: copy left, five learner portraits right. h1 48px (72px from 640px) 600 ls -0.025em navy; p margin-top 32px, 18/28 then 20/32 500 muted; button row margin-top 40px gap 24px with `.btn-primary.btn--lg` and `.btn-link.btn-link--ink`. Mosaic: three columns 176px wide, gap 32px, column top offsets 128/208/0 at 1024px; each tile `aspect-ratio: 2/3`, `object-fit: cover`, radius 12px, `--shadow-md`, `--ring-inset`. Faint 200px grid behind masked to a radial, one orange blob `filter: blur(64px)` opacity .3. Mobile: row pushed to the right edge under the copy. No JS. Needs five portrait photos; fall back to the split hero below if they do not exist.

Headline swash and button pair, from `websites.templates.tailwind--salient`
- Item: `E:/Product Design Tools/library/websites/templates/tailwind--salient/salient-js/src/components/Hero.jsx`
- Screenshot: `E:/Product Design Tools/_catalog/previews/full/websites.templates.tailwind--salient.jpg`
- Borrow: one phrase of the h1 in a `<span>` with a static SVG swash (viewBox 0 0 418 42, absolute, top 66.6%, height .58em, fill `--color-accent-mid` at 70%, `preserveAspectRatio="none"`, `aria-hidden`). Replaces the shimmer letters. Also the "Trusted by" logo row 144px under the hero.

Announcement pill and canonical pair, from `components.marketing.heroes.tailwind--simple-centered`
- Item: `E:/Product Design Tools/library/components/marketing/heroes/tailwind--simple-centered/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.heroes.tailwind--simple-centered.jpg`
- Borrow: pill above the h1 for "Cohort applications open": radius pill, padding 4px 12px, 14px/24, 1px ring `--color-ring`, inner "Read more" as tier 3. The filled button beside a tier 3 link is the pairing for every section header and CTA row.

Arrow motion, from `components.marketing.heroes.magicui--hero-1`
- Item: `E:/Product Design Tools/library/components/marketing/heroes/magicui--hero-1/Hero 1.jsx`
- Screenshot: `E:/Product Design Tools/_catalog/previews/full/components.marketing.heroes.magicui--hero-1.jpg`
- Borrow only the two lines already in `.btn-link__arrow`: `transition: transform 300ms cubic-bezier(0,0,.2,1)` and hover `translateX(4px)`.

### Services

- Pick: `components.marketing.feature-sections.tailwind--simple-three-column-with-large-icons`
- Item: `E:/Product Design Tools/library/components/marketing/feature-sections/tailwind--simple-three-column-with-large-icons/index.html` (navy twin: `.../tailwind--simple-three-column-with-large-icons-on-dark/index.html`)
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.feature-sections.tailwind--simple-three-column-with-large-icons.jpg`
- Borrow: icon tile 40x40, radius 8px, margin-bottom 24px. On white: fill `--color-accent`, 24px white Heroicons outline icon, stroke 1.5. On navy: fill `rgba(242,101,34,.15)`, icon `--color-accent-soft`. Title 16px/28 600; body 16px/28 muted. Card is `flex-direction: column`, body `flex: 1 1 auto`, link `<p>` margin-top 24px so "Learn more" aligns across cards. Link is tier 3, `--color-accent-strong` on white, `--color-accent-soft` on navy. Grid gap 32px by 64px. Remove the card `onclick`.

### Courses

- Pick: `components.marketing.blog-sections.tailwind--three-column-with-images`
- Item: `E:/Product Design Tools/library/components/marketing/blog-sections/tailwind--three-column-with-images/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.blog-sections.tailwind--three-column-with-images.jpg`
- Borrow: no card box. Image 16:9 (3:2 from 1024px), radius 16px, background `--color-surface-strong`, `--ring-inset`. Meta row margin-top 32px, gap 16px, 12px text, tag pills (radius pill, background `--color-surface-soft`, padding 6px 12px, 500, muted) for Weeks, Online, Hybrid. Title margin-top 12px, 18px/24 600 navy. Description 14px/24 muted, clamped to 3 lines. Grid gap 32px by 80px. Conversion action: full-width md `.btn-primary` "Apply now" as `<button type="button">` pinned to the bottom with `margin-top: auto`, optional "See curriculum" tier 3 under it. No 13px inline link.

### Stats

- Pick: `components.marketing.stats-sections.tailwind--simple-grid`
- Item: `E:/Product Design Tools/library/components/marketing/stats-sections/tailwind--simple-grid/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.stats-sections.tailwind--simple-grid.jpg`
- Borrow: three flush tiles, `gap: 2px`, group radius 16px with `overflow: hidden` on a white group so the gaps read as hairlines. Tile background `--color-accent-light`, padding 32px. Number first: 30px (36px from 1024px) 600 ls -0.025em navy. Label 14px/24 600 muted. No borders, no shadow. Keep the `data-target` counter JS on the number element.

### Events

- Pick: `components.marketing.blog-sections.tailwind--three-column-with-background-images`
- Item: `E:/Product Design Tools/library/components/marketing/blog-sections/tailwind--three-column-with-background-images/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.blog-sections.tailwind--three-column-with-background-images.jpg`
- Borrow: `<article>` position relative, `isolation: isolate`, flex column, `justify-content: flex-end`, overflow hidden, radius 16px, background navy, padding 320px 32px 32px (192px top from 640px). One real `<img>` absolute inset 0, `object-fit: cover`, z-index -1 (fix the duplicate). `::after` gradient `linear-gradient(to top, #0B1437 0%, rgba(11,20,55,.4) 50%, transparent)`. `--ring-inset`. Meta row 14px/24 `--color-text-on-dark-muted` with date and venue. Title margin-top 12px, 18px/24 600 white with a stretched link. Grid gap 32px, `grid-auto-rows: 1fr`.

### Testimonials

- Pick: `components.marketing.testimonials.tailwind--with-star-rating`
- Item: `E:/Product Design Tools/library/components/marketing/testimonials/tailwind--with-star-rating/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.testimonials.tailwind--with-star-rating.jpg`
- Borrow: slide content inside the existing track. Figure max-width 672px. Five 20px SVG stars, fill `--color-accent`, gap 4px, plus an sr-only "5 out of 5 stars". Quote margin-top 40px, 20/32 then 24/36 from 640px, 600, ls -0.025em, navy, curly quotes. Figcaption margin-top 40px, flex, gap 24px; avatar 48px round `object-fit: cover`; name 14px/24 600; role 14px muted. No card background, border or shadow. Keep dots and auto-advance. Arrows become 40px `.btn-secondary.btn--icon` with a defined handler, or are removed.

### Three paths

No scout returned a dedicated three-card chooser. Reuse the navy twin of the services pick for now.

- Pick: `components.marketing.feature-sections.tailwind--simple-three-column-with-large-icons` (on-dark twin)
- Item: `E:/Product Design Tools/library/components/marketing/feature-sections/tailwind--simple-three-column-with-large-icons-on-dark/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.feature-sections.tailwind--simple-three-column-with-large-icons.jpg`
- Borrow: same tile, title and body values as services on navy. Cards use `--color-dark-card` with `1px solid var(--color-hairline-on-dark)`, radius 12px, padding 24px, no shadow. Each path ends with a tier 3 `<button>` ("Become a mentor", "Partner with us") in `--color-accent-soft`, or a `.btn-secondary--on-dark` if a stronger action is wanted. Still needs a sourced reference for a per-path button card.

### FAQ

- Pick: `components.marketing.faq-sections.tailwind--centered-accordion`
- Item: `E:/Product Design Tools/library/components/marketing/faq-sections/tailwind--centered-accordion/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.faq-sections.tailwind--centered-accordion.jpg`
- Borrow: container 896px, heading `--text-h2`, list margin-top 64px, rows divided by `1px solid var(--color-ring)`, row padding 24px 0. Question is a full-width `<button>`, flex `space-between`, 16px/28 600 navy. 24px stroke icon: plus path `M12 6v12m6-6H6`, minus path `M18 12H6`, swapped on `[aria-expanded="true"]`. Answer margin-top 8px, padding-right 48px, 16px/28 muted. No boxes, radius or hover background. Unifies the home FAQ with the other four pages. FAQPage schema unaffected.

### CTA

- Pick: `components.marketing.cta-sections.tailwind--centered-on-dark-panel`
- Item: `E:/Product Design Tools/library/components/marketing/cta-sections/tailwind--centered-on-dark-panel/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.cta-sections.tailwind--centered-on-dark-panel.jpg`
- Borrow: navy panel, radius 24px (0 and full-bleed below 640px), padding 96px 24px (64px sides from 640px), `isolation: isolate`, `--shadow-lg`. Orange glow via `::before`: 1024px circle centred, `radial-gradient(closest-side, rgba(242,101,34,.55), transparent)`, z-index -1. Title 36/48 600 white. Lede 18/32 `--color-text-on-dark-muted`, max 576px. Row margin-top 40px gap 24px: `.btn-primary--inverse.btn--lg` "Apply now" plus a white tier 3 link. WhatsApp becomes an `<a>` as `.btn-secondary--on-dark` with a 16px icon. Replaces the peach box on all pages.

### Footer

- Pick: `components.marketing.footers.tailwind--4-column-with-company-mission-on-dark`
- Item: `E:/Product Design Tools/library/components/marketing/footers/tailwind--4-column-with-company-mission-on-dark/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.footers.tailwind--4-column-with-company-mission-on-dark.jpg`
- Borrow: navy, inner 1280px, padding 64px 24px 32px (96px top from 640px, 128px from 1024px). From 1280px a 1/3 brand column (logo 36px, mission 14px/24 `--color-text-on-dark-muted`, `text-wrap: balance`, social row gap 24px of plain 24px glyphs `#9CA3AF` hover white) plus a 2/3 link area as a 2x2 grid of columns: Programmes, Get involved, Company, Contact. h3 14px/24 600 white; list margin-top 24px, row-gap 16px; links 14px/24 `#9CA3AF` hover white. Contact column lists phone, email and WhatsApp as text links with 16px SVGs. Bottom rule `1px rgba(255,255,255,.1)`, padding-top 32px, copyright 14px left, socials right from 768px. Add Projects.

### Team

- Pick: `components.marketing.team-sections.tailwind--grid-with-round-images`
- Item: `E:/Product Design Tools/library/components/marketing/team-sections/tailwind--grid-with-round-images/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.team-sections.tailwind--grid-with-round-images.jpg`
- Borrow: left-aligned intro max 672px (title `--text-h2`, lede 18/32 muted). `<ul>` margin-top 80px, 2 columns, then 3, 4, 5, 6 at 640, 768, 1024, 1280px, gap 32px by 64px. Portrait 96px round, `object-fit: cover`, `aspect-ratio: 1/1`. Name margin-top 24px, 16px/28 600 ls -0.025em. Role 14px/24 muted, sentence case. No card, no hover overlay, no uppercase. Scales from 3 to 30 people.

### Inner page headers (services, projects, contact)

- Pick: `components.marketing.heroes.tailwind--split-with-image`
- Item: `E:/Product Design Tools/library/components/marketing/heroes/tailwind--split-with-image/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.heroes.tailwind--split-with-image.jpg`
- Borrow: 12-column grid, copy in 7 columns (max 512px, padding 40px 24px 96px; 160px top 192px bottom from 1024px), pill above the h1, h1 48/72 600, p 18/28 500 muted, button row margin-top 40px gap 24px. Photo in 5 columns, absolutely filling the right half from 1280px, a 3:2 banner under the copy below that, `object-fit: cover`. One image, no motion. Also the home fallback if portrait photos are not available.

### Partner logos (new row)

- Pick: `components.marketing.logo-clouds.tailwind--simple-with-heading`
- Item: `E:/Product Design Tools/library/components/marketing/logo-clouds/tailwind--simple-with-heading/index.html`
- Screenshot: `E:/Product Design Tools/_catalog/previews/thumb/components.marketing.logo-clouds.tailwind--simple-with-heading.jpg`
- Borrow: heading centred 18px/32 600 navy; logo row margin-top 40px, flex wrap centred, gap 40px 32px; each logo max-height 48px `object-fit: contain`, `filter: grayscale(1) opacity(.7)`, full on hover. Section padding 48 to 64px. Needs real partner marks.

### Button and token references

- `components.elements.buttons.tailwind--primary-buttons`: `E:/Product Design Tools/library/components/elements/buttons/tailwind--primary-buttons/index.html`, screenshot `E:/Product Design Tools/_catalog/previews/thumb/components.elements.buttons.tailwind--primary-buttons.jpg`. Source of the size ladder, weight 600, trailing-icon gap and the -2px icon pull-in. Companion: `.../tailwind--buttons-with-trailing-icon/index.html`.
- `components.elements.buttons.tailwind--secondary-buttons`: `E:/Product Design Tools/library/components/elements/buttons/tailwind--secondary-buttons/index.html`, screenshot `E:/Product Design Tools/_catalog/previews/thumb/components.elements.buttons.tailwind--secondary-buttons.jpg`. Source of tier 2 and, via `.../tailwind--soft-buttons/index.html`, the `.btn-soft` variant.
- `websites.templates.tailwind--salient`: `E:/Product Design Tools/library/websites/templates/tailwind--salient/salient-js/src/components/Button.jsx`. Source of the state ladder: hover one step, active one step further, focus-visible outline 2px offset 2px, outline variant never fills.
- `design-systems.designmd--intercon`: `E:/Product Design Tools/library/design-systems/designmd--intercon/DESIGN.md`. Source of the radius-to-component map, one orange CTA per viewport, no pills on CTAs, 40px minimum tap height.
- `design-systems.designmd--notian`: `E:/Product Design Tools/library/design-systems/designmd--notian/DESIGN.md`. Source of the on-dark button set, ghost and link tiers, disabled state, 12px cards.
- `design-systems.designmd--mistrel`: `E:/Product Design Tools/library/design-systems/designmd--mistrel/DESIGN.md`. Source of the shadow ladder, the 44px input spec and the pressed and disabled states.

## Whole-page references

- `websites.templates.tailwind--salient`. Item `E:/Product Design Tools/library/websites/templates/tailwind--salient/salient-js/src`. Screenshot `E:/Product Design Tools/_catalog/previews/full/websites.templates.tailwind--salient.jpg`. Copy the page rhythm for the home page: white hero, logo row 144px below it, at most two accent bands on the whole page, the same button pair repeated in header, hero and CTA, testimonials on white, FAQ as plain rows. Ignore pricing and app screenshots.
- `websites.templates.tailwind--primer`. Item `E:/Product Design Tools/library/websites/templates/tailwind--primer/primer-js/src`. Screenshot `E:/Product Design Tools/_catalog/previews/full/websites.templates.tailwind--primer.jpg`. Structure for a per-programme page, which does not exist yet: hero with a graduate quote beside the h1 and the solid plus outline pair, plain introduction with a check list (32px check icons, 12px row gap), numbered section-heading pill (inline-flex, radius pill, padding 4px 16px, 1px ring accent, mono 14px number, 16px/500 label), "What is covered" outline, one testimonial band on `--color-surface-soft`, email capture band, "Your mentors" instead of author. Section padding 64/80/128px. Use the site buttons, not Primer's.
- `websites.static-sites.freebundle--little-squirrel`. Item `E:/Product Design Tools/library/websites/static-sites/freebundle--little-squirrel/site/public`. Screenshot `E:/Product Design Tools/_catalog/previews/full/websites.static-sites.freebundle--little-squirrel.jpg`. Copy only the "Upcoming cohort" banner that overlaps the hero bottom: navy card, margin-top about -5.8rem, course name in accent, countdown right-aligned at 68px/900 lh 1, about 15 lines of `setInterval`. Needs a real cohort date and a fallback state. Also the rule that a course card is fully clickable. Ignore its serif headings, Bootstrap buttons and yellow.
- `websites.templates.tailwind--keynote`. Item `E:/Product Design Tools/library/websites/templates/tailwind--keynote/keynote-js/src`. Screenshot `E:/Product Design Tools/_catalog/previews/full/websites.templates.tailwind--keynote.jpg`. Model for a dedicated events or bootcamp page if one is built: header middle strip with date and city in 14px mono accent, hero stats as a `<dl>` (dt 14px mono accent, dd 24px 600 navy, gap 40px), mentor cards (image box 280px tall radius 32px, name margin-top 32px 20px 700, role 16px muted), schedule as per-day columns with 1px dividers, sponsor grid. Tabs become a 15-line toggle.
- `pages.marketing.about-pages.tailwind--with-timeline-and-stats`. Item `E:/Product Design Tools/library/pages/marketing/about-pages/tailwind--with-timeline-and-stats/index.html`. Screenshot `E:/Product Design Tools/_catalog/previews/thumb/pages.marketing.about-pages.tailwind--with-timeline-and-stats.jpg`. About page skeleton: hero h1 left plus 6:5 photo right radius 16px; four-step timeline pulled up -32px (time 14px/24 600 accent with a 4px dot and hairline, title 18px/32 600, body 16px/28 muted); navy partner band radius 24px padding 96px; staggered people tiles radius 16px; mission plus three bento stat cards (radius 16px, padding 32px, value 30px 700, label 18px 600; fills `--color-surface-soft`, navy, accent); "Volunteer as a mentor" list with 32px rows, 1px dividers and one "View all" tier 3. Plain HTML, no React.

## Suggested order of work

1. Add the new tokens to `site/assets/css/base.css` and the `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-link` classes. Nothing changes visually yet.
2. Replace every `orange-link` with `.btn-link` markup: arrow in its own span, modal openers become `<button type="button">`, remove the 13px inline styles, remove the service-card `onclick`. Smallest visible win; fixes the owner's complaint directly.
3. Point every existing button class at the shared component and delete the per-page button rules, the ripple script and the lifts. Fix "Explore our Programs" (real href to the services page) and the WhatsApp `<button href>` (becomes an `<a>`).
4. Replace the four emoji service icons with 24px Heroicons outline SVGs in the 40px tile. Pick the four icons.
5. Course cards: open layout, pill tags, full-width "Apply now" button pinned to the bottom.
6. Final CTA panel on all five pages, replacing the peach box and each page's CTA banner.
7. FAQ rows on the home page to match the other four pages (button, plus and minus icon, hairlines).
8. Stats tiles, testimonial figure (define or remove `moveCarousel`), event tiles with one image each plus date and venue.
9. Footer: four columns, plain social glyphs, SVG contact icons, add Projects.
10. Header on all five pages: 72px bar, Apply in the bar on phones, slide-over drawer with the Call and WhatsApp bottom bar.
11. Home hero: audit `site/assets/images/You-tech-imgs` for five portrait photos. Build the mosaic hero if they exist, otherwise the split hero. Add the swash and the cohort pill. Remove the marquee and shimmer. Inner pages get the split header.
12. Collapse the remaining radius, shadow, focus and type literals in the page stylesheets onto the tokens, then delete the legacy token names.
13. Optional later: cohort countdown banner, partner logo row, about page timeline, team grid, per-programme page from Primer, events page from Keynote.
