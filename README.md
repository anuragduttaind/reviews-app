# Reviews App

An Angular page that loads customer reviews from a JSON file and shows them as cards.

**Live demo:** https://anuragduttaind.github.io/reviews-app/

<p align="center">
  <img src="images/screenshot.png" alt="Reviews page with five review cards" width="640">
</p>

## Overview

The app reads review data from `db.json` with Angular's `HttpClient` and shows each review in a responsive card grid. The page has clear loading, error and empty states. The data in `db.json` is sample data with fictional names.

## Features

- `ReviewService` loads reviews from `db.json` and returns them as an `Observable<Review[]>`.
- `ReviewsPage` stores the reviews, loading state and error message in Angular signals.
- The template uses the new control flow (`@if`, `@for`) to show loading, error, empty and list states.
- Routing sends `/` and unknown paths to `/reviews`.
- Responsive CSS grid layout.
- Unit tests with Vitest for the service (using `HttpTestingController`) and for the page.
- GitHub Actions runs the tests on every push and pull request, and deploys to GitHub Pages only when they pass.

## Run locally

Requirements: Node.js 22.22 or later.

```bash
git clone https://github.com/anuragduttaind/reviews-app.git
cd reviews-app
npm ci
npm start      # http://localhost:4200
npm test       # unit tests (Vitest)
npm run build  # production build in dist/
```

## Tech stack

Angular 22 (standalone components, signals, HttpClient, Router), TypeScript, CSS, Vitest.

## Project structure

```
.
├── db.json                     # sample review data
├── public/
│   └── assets/avatars/         # avatar images for the sample reviews
├── src/
│   ├── index.html
│   ├── main.ts
│   └── app/
│       ├── app.config.ts       # router and HttpClient providers
│       ├── app.routes.ts
│       ├── app.ts / app.html   # root component with router outlet
│       ├── review-service.ts   # loads reviews from db.json
│       ├── reviews-page.ts     # page component
│       ├── reviews-page.html
│       ├── reviews-page.css
│       └── *.spec.ts           # unit tests
├── images/screenshot.png
├── .github/workflows/deploy.yml  # tests, then GitHub Pages deployment
├── angular.json
└── package.json
```
