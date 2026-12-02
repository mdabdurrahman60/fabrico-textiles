# FABRICO Textiles Ltd. Website

React + Vite + Tailwind CSS + React Router + Lucide icons. Frontend only (no backend).

## Run locally
```bash
npm install
npm run dev      # open the URL shown (usually http://localhost:5173)
npm run build    # production build in /dist
```
Requires Node.js 18+.

## Where to edit
| What | File |
| --- | --- |
| Photos (all URLs, one place) | `src/data/images.js` |
| Copy, services, gallery categories, contact placeholders | `src/data/content.js` |
| Brand colours and fonts | `tailwind.config.js` |
| Logo files | `src/assets/logo.png`, `src/assets/logo-mark.png`, `public/favicon.png` |

**Replacing images:** put your photos in `public/images/` and set e.g. `heroHome: '/images/hero.jpg'` in `images.js`. If any image fails to load, a woven maroon/gold texture is shown instead.

**Gallery:** edit or delete entries in the `gallery` array in `content.js`.

**Contact form:** validation and the demo success message live in `src/pages/Contact.jsx`. Add your API call inside `submit()`. Replace the map placeholder block with a Google Maps iframe.

**Contact details:** replace the `[Company Address]`-style placeholders in the `contact` array in `content.js` (also used in the footer).

## Structure
```
src/
  assets/       logos
  components/   Navbar, Footer, Button, SectionHeading, ImageCard, PageHero, CtaBanner, SourcingMap, Reveal
  pages/        Home, About, Contact
  data/         images.js, content.js
```
