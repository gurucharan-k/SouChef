# SouChef

[Open the live menu](https://gurucharan-k.github.io/SouChef/)

A cooking companion for home cooks built with React, TypeScript, Vite and plain CSS.

## What works today

- Discover sample dishes and recipes you add on this device. Search by title, ingredient or cook, filter by meal and sort by time or likes.
- Select the heart to like a dish. Open a recipe and select **Save** to bookmark it under **Recipes**. These actions are independent.
- Add a recipe with a title, at least one ingredient and at least one step. Enter one item per line. Examples include `2 eggs`, `1/2 cup flour`, `250 g rice` and `salt to taste`.
- Scale a recipe from 1 to 24 servings. Check ingredients and steps while the recipe is open. Free-text notes stay unchanged.
- Manually log a dish, date, rating and notes in the Cooking Diary. Checking off steps never creates an entry.
- Add, edit and remove pantry ingredients. An expiry date is optional. **Expiring soon** includes today and the next three local calendar days. **Expired** means earlier than today.
- Edit the cook profile and see activity counts.

## Run locally

Use Node.js 24 and npm for the tested setup. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Verify changes

```sh
npm test
npm run lint
npm run build
npm run test:browser
```

The unit tests use Node's built-in test runner and TypeScript support. The browser tests use Playwright Core with an installed Chrome browser. To use Edge, set `BROWSER_CHANNEL` to `msedge` first. Build before the browser tests so they exercise the latest production bundle. The tests launch temporary local servers and isolated browser sessions. They cover mobile and desktop layouts, persistence, migration, validation, manual diary logging and the development reset.

Use `npm run preview` to inspect the built app locally.

## How data flows

`src/App.tsx` holds shared state. A page sends changes back to App through a callback. For example, the pantry form submits an ingredient, App updates its list and `src/hooks/useLocalStorage.ts` writes that list to browser storage. React renders the new list and the profile count from the same state.

The app currently stores data only in this browser for this site. A different device, browser or site address has separate data. Clearing site data can erase your changes. There are no accounts, cloud backups, public publishing or enforced diary privacy yet. Sample recipes and initial diary entries are demo content.

### Existing browser data

- The first load without a bookmark list copies the original heart IDs to bookmarks. Later likes and saves are independent.
- The first load without `souchef_pantry_v2` imports on-hand ingredients from `souchef_pantry_v1`. The original records remain untouched. Items previously marked for restocking stay in that backup. New pantry records contain no quantities or stock status.
- **Reset sample data** appears only during development. Confirming resets the active local data for that site, including your own entries. Only use it with test data.

## Cooking from the menu

- Choose **Surprise me** for a random dish from the current search and filters.
- Open a recipe to see possible pantry matches. The app checks ingredient names, skips expired items and leaves quantities for you to verify.
- **Start cooking** shows a single step and a visual countdown. Keep the recipe open while using it. The timer and cooking progress reset when you close it.
- **Log this dish** saves a dated note to the diary only when you confirm. That recipe shows your most recent linked note next time.
- The eight sample covers use generated food imagery bundled with the site. Your own recipes get a typographic cover.

## Publishing

The GitHub Pages workflow runs lint, unit tests, the Vite build and isolated Chrome tests when changes reach main. The verified build is published under /SouChef/. The public demo uses browser-local data, so a like on one device does not change another visitor's count.
