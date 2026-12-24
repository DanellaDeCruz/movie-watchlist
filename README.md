# Movie Watchlist

A single page application for tracking movies to watch and rating the ones already seen. Built with React and TypeScript for 5COSC026W Advanced Client-Side Development.

**Live site:** https://danelladecruz.github.io/movie-watchlist/

## Setup

Requires [Node.js](https://nodejs.org/) (developed with version 26).

```bash
git clone https://github.com/DanellaDeCruz/movie-watchlist.git
cd movie-watchlist
npm install
```

## Running the app

```bash
npm run dev
```

Then open http://localhost:5173/movie-watchlist/

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm test` | Runs the tests once |
| `npm run build` | Type-checks and builds for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with Oxlint |

## Testing

Tests use Vitest with React Testing Library and run in a simulated browser (jsdom). The configuration is in the `test` section of `vite.config.ts`, and `src/test/setup.ts` adds the DOM matchers.

## Data structure

The movies are stored in `public/data/movies.json` as an array of records:

| Field | Type | Description |
|---|---|---|
| `id` | string | Unique identifier |
| `title` | string | Movie title |
| `genre` | string | One of the genres listed in `src/types/movie.ts` |
| `year` | number | Release year |
| `runtime` | number | Length in minutes |
| `rating` | number or null | Rating out of 10, or `null` if not rated yet |
| `watched` | boolean | Whether the movie has been watched |
| `description` | string | Short summary |

Changes made in the app are kept in memory only and reset when the page is refreshed.

## Authentication and security

Login is simulated. The demo account is shown on the login page, and adding or editing a movie requires logging in. Do not enter a real password.

- **Session:** a successful login creates a random token that lasts one hour. It is kept in the Zustand store and copied to `sessionStorage`, so it survives a refresh and is removed when the tab is closed. The password is never stored.
- **Token storage risk:** any JavaScript running on the page can read `sessionStorage`, so a cross-site scripting (XSS) attack could steal the token. React escapes text by default, which lowers this risk but does not remove it. A real application would use an `HttpOnly` cookie set by a server, which scripts cannot read, along with protection against cross-site request forgery (CSRF).
- **Limits of client-side checks:** the demo password is in the code sent to the browser, and protected routes only hide pages. Someone could create a fake session in their own browser. A real server would check the password and verify the token on every request.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds and publishes the app to GitHub Pages. The app uses `HashRouter` so that routes still work when a page is refreshed on static hosting.
