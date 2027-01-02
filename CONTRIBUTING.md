# Contributing to Rent Calculator

## Running Locally

No build step is required. Serve the repository root locally:

```bash
python -m http.server 8000
```

## Conventions

- Follow `.editorconfig` defaults (**4 spaces** for HTML/CSS/JS, 2 spaces for Markdown, UTF-8, LF).
- Use safe DOM APIs (`document.createElement`, `textContent`, `replaceChildren`) rather than `innerHTML` for user-entered values.
- Preserve `@media print` rules in `css/styles.css`, `prefers-reduced-motion` support, and `aria-describedby` / `aria-live` accessibility hooks.
- Run `node --check js/calculations.js js/main.js` and `node --test tests/calculations.test.js` before committing JavaScript changes.
