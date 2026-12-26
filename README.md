# Mr Guru Interior & Design

The portfolio website for Mr Guru Interior & Design, an interior fitting
business based in West Bromwich, Birmingham and serving customers across the
UK.

The site showcases media walls, fitted wardrobes, bedroom furniture,
under-stairs projects, dressing tables and other made-to-measure interiors.
Visitors can browse completed projects and start an enquiry through WhatsApp.

## Technology

- React
- Vite
- Plain CSS
- Responsive, accessible frontend

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite in your browser.

## Build for production

```bash
npm run build
npm run preview
```

The production files are generated in `dist/` and can be hosted as a static
website.

## Updating the website

- Update the business details, WhatsApp number, social links, projects and
  services in [`src/site.js`](src/site.js).
- Update page content and layout in [`src/App.jsx`](src/App.jsx).
- Update the browser title and search description in [`index.html`](index.html).
- Add project photos to [`public/images`](public/images). Each photo should
  have a full-size `name.jpg` and a `name-small.jpg` version, then be referenced
  by name in `src/site.js`.
