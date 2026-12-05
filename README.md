# Tanvi Parnami — Portfolio

A bold, motion-rich graphic design portfolio built with **React + Vite + Framer Motion**.

## Run it

```bash
npm install
npm run fetch-images   # downloads Tanvi's Behance covers into public/work (first time only)
npm run dev            # http://localhost:5173
```

Build for hosting (Vercel, Netlify, GitHub Pages…):

```bash
npm run build          # output in dist/
```

## Edit the content

Everything (name, tagline, email, projects, skills, stats) lives in **`src/data.js`**.

- **Email**: replace the placeholder `parnamitanvi@gmail.com` with her real address.
- **Instagram / LinkedIn**: add URLs to show them in the footer.
- **Projects**: `featured` are the big stacking cards; `more` fills the grid below.
  Drop new images into `public/work/` and point `image` at them.
- **Avatar**: `src/assets/tanvi.webp` (transparent background).

## Sections

| Section  | What it does |
|----------|--------------|
| Hero     | Giant "HI, I'M TANVI" type with the avatar in front, letter-by-letter intro, pointer parallax orbs |
| Marquee  | Tilted blue ticker of services |
| About    | 3D "ABOUT ME" title, scroll-highlighted bio, floating design-tool illustrations, stats |
| Projects | Sticky cards that stack and shrink as you scroll, plus a "More work" grid |
| Skills   | Numbered rows that blur into focus; dark fill on hover |
| Contact  | Big headline + dark form card (opens the visitor's mail app — swap for Formspree/EmailJS if you want) |
| Footer   | Rounded dark bar with links |

## Files

```
src/
  data.js              ← all content
  App.jsx              ← page order
  index.css            ← all styles (colours/fonts at the top)
  components/
    Nav.jsx Hero.jsx About.jsx Projects.jsx Skills.jsx Contact.jsx
    Extras.jsx         ← marquee, footer, custom cursor
    ToolIcons.jsx      ← the floating pen / brush / dropper / bucket SVGs
scripts/fetch-images.mjs
```
