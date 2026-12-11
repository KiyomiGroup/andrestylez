# GBÁDÉ — Website (formerly Andrestylez)

## Project Structure

```
andrestylez/
├── index.html              ← Main page
├── assets/
│   ├── css/
│   │   └── style.css       ← All styles
│   ├── js/
│   │   └── main.js         ← All scripts (cursor, animations, nav)
│   └── images/
│       └── IMG_0084.jpeg   ← Artist photo (add this file!)
└── README.md
```

## ⚠️ Before Deploying

**Add your image:** Copy your artist photo into `assets/images/` and name it `IMG_0084.jpeg`.  
It is referenced in 3 places in `index.html` (hero, about section ×2).

## Deploying to GitHub Pages

1. Create a new GitHub repository (e.g. `andrestylez`)
2. Push all these files to the `main` branch
3. Go to **Settings → Pages**
4. Under **Source**, select `Deploy from a branch` → `main` → `/ (root)`
5. Click **Save** — your site will be live at:
   `https://YOUR-USERNAME.github.io/andrestylez/`

## Updating Content

| What to change | Where |
|---|---|
| Colors, fonts, layout | `assets/css/style.css` |
| Cursor, menu, scroll effects | `assets/js/main.js` |
| Text, sections, links | `index.html` |
| Artist photo | `assets/images/` |

## Theme: white & purple
- Colours are defined as tokens at the top of `assets/css/hero.css` (`--ds-purple`, `--ds-ink`, ...) and mapped onto the old variable names in `assets/css/style.css`.
- The home page hero and nav live in `assets/css/hero.css`.
- Full guide: open `design-system/index.html` (or `/design-system/` once deployed).
- Link-in-bio page: `listen/index.html` → `/listen/`.
- Light / dark switch: in the nav (home) and header (/listen/). Light = white + purple. Dark = every white becomes black and every dark text becomes white; purple stays. Choice is saved in `localStorage` (`gbade-theme`). Code: `assets/css/theme.css`, `assets/js/theme.js`, plus `listen/listen.css` for the listen page.

## Releasing a new single (checklist)
- Cover art: `assets/images/cover-<name>.jpg` (1200x1200).
- Home hero: the middle spinning disk (`.hx-c2`) and the first bottom card (`.hx-card-upcoming`) in `index.html`.
- Home Music section: the `.upcoming-release` block. Listen page: the "Upcoming Release" card and the "Pre-add" row.
- Pre-add link now: https://unitedmasters.com/m/casanova-27. When Casanova is live, swap "Pre-add" wording for "Listen now" and point at the stream links.
