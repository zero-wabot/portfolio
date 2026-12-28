# ZERO — portfolio

Single-page portfolio for ZERO: Arabic-first web apps, WhatsApp and Telegram bots, and interactive work.

**Live:** https://zero-wabot.github.io/portfolio/

## What's inside

- `index.html` — the page (hero, selected work, services, stack, about, contact)
- `styles.css` — design system, layout, RTL and responsive rules
- `app.js` — project data, language switch (EN/AR), filters, scroll reveal, ink canvas

No build step, no framework, no dependencies. Open `index.html` and it runs.

## Notes

- English and Arabic share the same page; the toggle switches text, direction and fonts.
- `?lang=ar` opens the Arabic version directly.
- The hero canvas samples the word "ZERO" into particles that spring to their targets and push away from the cursor. It falls back to a still render when the visitor prefers reduced motion.
- Every project link in "Selected work" points at a live site or public repo.
