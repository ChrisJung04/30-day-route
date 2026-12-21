# The 30-Day Route

A backpacking trip planner. Users sign in with Google, pick a trip type (ski, nature,
culture or party) and a region, and get a 30-day route with a
stop-by-stop table of nights and highlights. A travel info page covers packing and etiquette. Trip data lives in Cloud Firestore, and the contact form saves messages there.

I built the same site twice for CSCI 3054 (Web Programming, University of Mississippi,
Fall 2026):

| Folder | Version | Stack |
|---|---|---|
| [`vanilla/`](vanilla) | Project 5 | HTML, CSS and plain JavaScript, building the page with DOM methods; Firebase loaded from the CDN |
| [`react/`](react) | Project 6 | React 19, React Router (HashRouter) and Vite, using the same Firebase project and data |

Live sites: [Project 5](https://chrisjung2004.github.io/7/) and [Project 6](https://chrisjung2004.github.io/10/).

## What changed in the React version

- **Pages became components.** The four HTML pages and their scripts became page
  components with shared layout (header, nav, footer) instead of copied markup.
- **Login state moved into one place.** An auth context holds the signed-in user, so any
  component can read it without passing it down. A `RequireAuth` route wrapper protects the
  route finder, travel info and contact pages.
- **The three-step route finder got real URLs.** Each step (trip type, region, route) has its
  own address, so the back button and links work.
- **The data and backend stayed the same.** Same Firestore collections (`tripTypes`,
  `contactMessages`) and Google sign-in, so the comparison shows only the front-end change.

## Running it

Project 5 is static: open `vanilla/index.html` through a local server (for example, VS Code
Live Server).

Project 6:

```
cd react
npm install
npm run dev
```

The `vanilla/` history comes from my course site repository, so its commits go back to the
start of the project.
