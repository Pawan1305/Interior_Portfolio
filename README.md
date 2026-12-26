# Interior portfolio

React + Vite, frontend only. Enquiries open WhatsApp with a prefilled message.

    npm install
    npm run dev      # local preview
    npm run build    # static site in dist/, host anywhere

## Make it yours

Edit `src/site.js`: brand name, WhatsApp and phone numbers, location, social links, projects
and services. The headline and About text are in `src/App.jsx`, and the page
description is in `index.html`.

Photos are in `public/images`, named by project. To add one, save `name.jpg` and
a 900px-wide `name-small.jpg`, then reference `name` in `src/site.js`. Set
`wide: true` on landscape photos.
