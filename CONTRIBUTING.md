# Contributing to SouChef

Start with the [quick start](README.md#run-locally) and the [guide to the code](docs/how-it-works.md). Small changes are easiest to review when they address a single cooking task.

## Report a problem

[Open a bug report](https://github.com/gurucharan-k/SouChef/issues/new?template=bug_report.md) with the device, browser, recipe and shortest steps that reproduce it. Use sample data and remove personal notes from screenshots.

For a [feature request](https://github.com/gurucharan-k/SouChef/issues/new?template=feature_request.md), describe when you would use it in the kitchen. A specific example helps explain the intended result.

## Work on a change

1. Create a branch from `main` in your fork or checkout.
2. Keep the change focused. Include a regression test for a bug fix when possible.
3. Check a phone layout and a desktop layout for visible changes. Try a reload if the change touches saved data.
4. Open a pull request describing the change and how you tested it. Include screenshots for visual changes.

### Product decisions to preserve

- A like and a bookmark are independent actions.
- The cook decides when to save a diary entry.
- Pantry items track presence and optional expiry dates. Ingredient amounts belong to recipes.
- Keep existing browser data readable when a stored format changes.

## Verify your change

Use Node.js 24 with an installed Chrome browser. From the repository root, run the following commands.

```sh
npm ci
npm run lint
npm test
npm run build
npm run test:browser
```

The browser tests start local servers and use isolated browser sessions. Build first because some checks open the production bundle. Playwright Core uses your installed browser. To use Edge, run the last command with the channel set for your shell.

**PowerShell**

```powershell
$env:BROWSER_CHANNEL = "msedge"
npm run test:browser
```

**macOS or Linux**

```sh
BROWSER_CHANNEL=msedge npm run test:browser
```

Use `npm run preview` to inspect the production build. The development-only **Reset sample data** button replaces saved content for the current site after confirmation. Use an isolated browser profile for reset tests.

## Check the downloadable preview

Run `node scripts/build-demo.mjs` after the production build. Open `dist/SouChef.html` with the network disabled. Check that the menu images load, the timer starts and a saved note appears when you reopen the recipe. The next Vite build clears `dist/`, so package the preview last.
