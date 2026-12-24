# Changelog

All notable changes to the You-Tech Africa website are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- SEO tags on all 5 pages: title, description, Open Graph, Twitter and
  canonical URL.
- `robots.txt` and `sitemap.xml` with the sitemap link and `lastmod` dates.
- Real You-Tech Africa images and logos.
- Project docs: README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, issue templates
  and pull request template.

### Changed

- One button component for all five pages (`.yt-btn` with `--primary`,
  `--secondary`, `--lg`, `--block`; `.yt-link` for text links with an
  arrow). Colour-only hover; the lifts and the click ripple are gone. Course
  cards get a full-width Apply Now button; service cards are no longer
  clickable as a whole.
- The service-card icons and the footer contact bullets are inline SVG line
  icons in the brand orange instead of emoji, so they look the same on every
  device.
- `site/_headers` tells Netlify to cache images for a year and stylesheets
  and scripts for an hour (refreshed in the background after that), so repeat
  visits stop re-asking for every file. Pages are always revalidated.
- The page loader hides as soon as the page has loaded instead of a fixed
  600 ms to 1.5 s later, with a 2.5 s cap on slow connections.
- `dev-server.py` sends `Cache-Control: no-store`, so an edited file shows on
  the next reload instead of a cached copy.
- One shared navigation bar, page loader, FAQ, call-to-action banner,
  application modal and footer for all five pages. Their markup is the same
  on every page, their styles live in `site/assets/css/base.css` (classes
  prefixed `yt-`) and their behaviour in `site/assets/js/main.js`. Page
  stylesheets and scripts lost their own copies. The site went from about
  11,300 to about 7,150 lines with no visible change on the home page; the
  other four pages now show the home page's header, footer, FAQ, banner and
  form. Every Apply button opens the same form, which sends the same fields
  from every page. The footer navigation gained the missing Projects link.
- One folder per page inside `site/pages/` (`home/`, `about/`, `services/`,
  `projects/`, `contact/`), each with its `index.html`, stylesheet and script,
  served at clean URLs through rewrite rules in `site/_redirects`. Added
  `dev-server.py` for local runs. Page URLs
  are now `/about/`, `/services/`, `/projects/` and `/contact/`; the old
  `.html` URLs redirect with a 301. Shared styles, the helper script and all images live in `site/assets/`.
  All paths are root-relative.
- Moved the website into `site/`, published by Netlify as the web root via
  `netlify.toml`. Moved CONTRIBUTING, CODE_OF_CONDUCT and SECURITY into
  `.github/` and the issue tracker into `docs/`.
- Renamed every image to lowercase kebab-case with no spaces and grouped the
  `images/` folder by use: logos, social, team, learners, events, projects,
  programmes and stock. All references updated.
- Renamed page stylesheets and scripts to match their page file names:
  `css/index.css`, `css/about-us.css`, `css/service.css`, `js/about-us.js`,
  `js/service.js`.
- Moved shared styles and scripts into `css/base.css` and `js/main.js`.
- Each page now has its own stylesheet and script.
- Rewrote the README for the official You-Tech Africa website.

### Fixed

- Broken image paths and layout problems on all 5 pages.
- Spaces in image file names on the projects and services pages.

## [Before 2026-12-21]

### Added

- First version of the site: home, about, services, projects and contact
  pages with a shared design.
