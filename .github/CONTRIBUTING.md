# Contributing to the You-Tech Africa website

Thank you for your interest in this project. You can help in three ways:
report a problem, suggest an idea, or send a fix.

## Report a problem or suggest an idea

1. Open a [GitHub issue](https://github.com/flantasticbiz/New-You-Tech/issues/new/choose).
2. Use the bug report or feature request template.
3. Give the page name and, for a bug, the steps to see it.

## Send a fix

1. Fork the repository on GitHub.
2. Make a branch for your change:

   ```bash
   git checkout -b fix/short-description
   ```

3. Make your change. Follow the rules below.
4. Check the site on your computer. See "Run locally" in the [README](../README.md).
5. Commit your change with a clear message:

   ```bash
   git commit -m "Describe the change in one line"
   ```

6. Push your branch to your fork and open a pull request to `main`.

## Rules for changes

- This site has no build step. Keep it that way. Everything the browser
  serves lives in `site/`; the repository root is for docs and config only.
- Use the shared files first. Put shared styles in `site/assets/css/base.css` and
  shared logic in `site/assets/js/main.js`.
- The navigation bar, loader, FAQ, call-to-action banner, application modal and
  footer are shared. Their markup sits in every `index.html` between
  `<!-- ══ ... (shared ...) ══ -->` comments and must stay identical on all
  five pages; their styles (`yt-*` classes) and script live in the shared files.
- Do not add a new library unless the project already uses it.
- Keep the HTML valid and the pages accessible. Add `alt` text to every image.
- Use real You-Tech Africa images. Do not add stock photos or made-up logos.
- Keep the brand colors and the font (Plus Jakarta Sans).
- Do not commit secrets, keys or tokens.

## Commit messages

Start with a verb in the active voice. Use one short line.

- `Fix broken image path on projects page`
- `Add alt text to testimonial photos`
- `Update contact form label`

## Code of conduct

All contributors must follow the [Code of Conduct](CODE_OF_CONDUCT.md).
