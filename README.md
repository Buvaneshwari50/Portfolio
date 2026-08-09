# Buvaneshwari U — Portfolio (React)

This is your original vCard-style portfolio, converted from static HTML/CSS
into a React + Vite app. Same look, same dark theme, same pink accent —
now split into components with the interactive bits (skill tabs, the
"Demo" popup, the mobile sidebar, scroll-based active nav link) rebuilt
in React state instead of vanilla JS.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## ⚠️ Add your images

Only `index.html` was converted — the image files themselves (photos,
work screenshots, logo) weren't part of that file, so they're not
included here. Drop your existing images into `public/assets/img/` using
these exact filenames and everything will pick them up automatically:

| File | Used for |
|---|---|
| `logo.png` | Browser tab favicon |
| `home.jpg` | Hero photo (shows on mobile only, ≤576px — same as the original) |
| `avatar.jpg` | About section photo |
| `work-ngo.jpg` | NGO website card |
| `work-healthcare.jpg` | Healthcare website card |
| `work-business.jpg` | Business website card |
| `work-taxi.jpg` | Taxi booking website card |
| `work-consulting.jpg` | Business consulting website card |
| `work-portfolio.jpg` | Company portfolio website card |

(These map to your original `home_wc.png`, `avatar.png`, `vallalar
webs.png`, `shabdha.png`, `hanika.jpg`, `Taxi.png`, `Ranna.png`, and
`vyugam.png` — just rename and drop them in.)

The hero background image is still pulled from the same hosted URL as
your original file, so nothing to do there.

## Customize

- **Bio / hero text** — `src/components/Home.jsx`, `src/components/About.jsx`
- **Timeline (education/experience)** — `src/components/Qualification.jsx`
- **Skill bars** — `TABS` array in `src/components/Skills.jsx`
- **Projects** — `src/components/worksData.js` (title, description, tech, links)
- **Contact cards** — `CONTACTS` array in `src/components/Contact.jsx`
- **Colors / fonts / spacing** — CSS variables at the top of `src/index.css`

## Notes on the conversion

- The `services` and `testimonials` sections were commented out in your
  original file, so they were left out here too — say the word if you'd
  like them added back in as real content.
- `mixitup` (the old filtering library) was dropped since only the "Web"
  filter was active; the grid now renders directly. Easy to wire up
  category filtering again if you bring back the App/Design filters.
- Icons load from the same Unicons CDN your original file used.
