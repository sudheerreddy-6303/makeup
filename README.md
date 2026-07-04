# Artist Makeup's A2Z — Website

A React + Vite website for Rohit Gupta's doorstep makeup & hair styling
studio in Shahdara, Delhi. Built from your logo and profile photo, with
sections for Home, Services, Courses, Professional Profile, and Contact
(three request forms: Contact us / Call us / Join our Courses).

## Run it locally

You'll need [Node.js](https://nodejs.org) 18+ installed.

```bash
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

## Build for hosting

```bash
npm run build
```

This creates a `dist/` folder you can upload to any static host
(Netlify, Vercel, GitHub Pages, Hostinger, etc.).

## Project structure

```
src/
  assets/          logo.png, profile.png (your uploaded images)
  components/      Navbar, Hero, Services, Courses, Profile, ContactForms, Footer
  App.jsx          assembles all sections
  index.css        design tokens + all styling (colors, type, layout)
  useReveal.js      scroll-reveal animation hook
```

## Sample gallery

The **Gallery** section (`src/components/Gallery.jsx`) shows a strip of
sample makeup/hair look photos that continuously drifts left to right
(hover to pause). These are free-to-use stock photos from
[Pexels](https://www.pexels.com/license/), loaded straight from their
CDN — no attribution required, but they're placeholders, not your
studio's own work.

**To swap in your own portfolio photos:** drop your images into
`src/assets/gallery/`, import them at the top of `Gallery.jsx`, and
replace the `src` values in the `LOOKS` array with your imported
images instead of the Pexels URLs.

## Animation notes

- Sections fade/rise into view as you scroll (`Reveal` component).
- Some section headers and the Profile photo now slide in **left to
  right** instead of just fading — pass `direction="left"` or
  `direction="right"` to any `<Reveal>` to control it.
- The Gallery strip scrolls continuously left to right and pauses on
  hover; motion is disabled automatically for people with "reduce
  motion" turned on in their OS settings.

## Things to hook up next

- **Forms don't send anywhere yet.** The three forms (Contact us, Call
  us, Join our Courses) currently just show a "thank you" message when
  submitted. To actually receive enquiries, connect the `handleSubmit`
  function in `src/components/ContactForms.jsx` to an email service
  such as [EmailJS](https://www.emailjs.com/) or
  [Formspree](https://formspree.io/) (both have free tiers and don't
  need a backend server), or to your own API.
- **Map embed.** If you'd like an embedded Google Map of the studio
  address in the Contact section, share the map link and it can be
  added as an iframe.
- **Real photos.** The Services and Courses sections currently use text
  cards. If you have makeup/hair portfolio photos, they can be dropped
  into `src/assets` and used as backgrounds or thumbnails.

## Design notes

- Colors are drawn straight from your logo: deep ink black, the
  signature magenta/rose, and a warm gold for a professional-studio feel.
- Fonts: **Fraunces** (display headings), **Manrope** (body text), and
  **Italiana** (small caps labels), loaded from Google Fonts in
  `index.html`.
- The curved line under the hero headline echoes the swirl connecting
  the "A" and "T" in your logo, and draws itself in on page load.
