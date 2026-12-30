<h1 align="center">SouChef</h1>

<p align="center">
  A cooking companion that remembers what you changed last time.
</p>

<p align="center">
  <a href="https://github.com/gurucharan-k/SouChef/releases/download/kitchen-preview/SouChef.html"><img src="docs/images/demo.svg" height="36" alt="Download the offline demo"></a>
  <a href="docs/how-it-works.md"><img src="docs/images/guide.svg" height="36" alt="How it works"></a>
  <a href="https://github.com/gurucharan-k/SouChef/tree/main/src"><img src="docs/images/code.svg" height="36" alt="Browse the source code"></a>
  <a href="https://github.com/gurucharan-k/SouChef/tree/main/tests"><img src="docs/images/tests.svg" height="36" alt="Explore the tests"></a>
</p>

<p align="center">
  <a href="#cook-a-dish">Walkthrough</a>
  &nbsp; · &nbsp; <a href="#run-locally">Quick start</a>
  &nbsp; · &nbsp; <a href="#explore-the-code">Code tour</a>
  &nbsp; · &nbsp; <a href="https://github.com/gurucharan-k/SouChef/releases/tag/kitchen-preview">Release notes</a>
  &nbsp; · &nbsp; <a href="https://github.com/gurucharan-k/SouChef/issues">Issues</a>
  &nbsp; · &nbsp; <a href="https://github.com/gurucharan-k">Creator</a>
</p>

[![SouChef’s Discover menu with roasted tomato pasta, garden salad, pancakes and mushroom soup](docs/images/discover.jpg)](https://github.com/gurucharan-k/SouChef/releases/tag/kitchen-preview)

The recipe tells you how much garlic to use. Your diary tells you whether you liked it that way. SouChef brings the two together, from checking the pantry to leaving a note for the next time you cook.

**Try it without installing anything.** Download [SouChef.html](https://github.com/gurucharan-k/SouChef/releases/download/kitchen-preview/SouChef.html) and open it in a desktop browser. The [preview release](https://github.com/gurucharan-k/SouChef/releases/tag/kitchen-preview) includes eight sample recipes and works offline.

## Cook a dish

Select a screenshot to see the [pantry matching logic](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/RecipeModal.tsx#L47-L52), the [timer](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/KitchenTimer.tsx#L3-L18) or the [recipe history](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/App.tsx#L179-L189).

| 1. Check the pantry | 2. Follow a step | 3. Remember the result |
| :---: | :---: | :---: |
| [![Recipe scaled to four servings with pantry matches](docs/images/recipe.jpg)](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/RecipeModal.tsx#L47-L52) | [![Guided cooking with a 25-minute timer](docs/images/cooking.jpg)](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/KitchenTimer.tsx#L3-L18) | [![Reopened recipe with a note about basil and pasta water](docs/images/last-cooked.jpg)](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/App.tsx#L179-L189) |

1. Add **garlic** and **cherry tomatoes** in **Pantry**. Open **Roasted tomato pasta** from **Discover**. Change two servings to four and watch the pasta go from 250 g to 500 g.
2. Select **Start cooking**, then **Use 25 min from this step** and **Start timer**. Keep the recipe open while the timer runs.
3. Select **View recipe**, scroll to **Log this dish** and save a rating and note. Reopen the recipe to see **Last cooked**. Finishing the steps alone never logs a meal.

## Explore the kitchen

| In the app | What you can do |
| --- | --- |
| Discover | Search by dish, cook or ingredient. Filter by meal and use **Surprise me** to pick from the results. |
| Recipes | Save a dish for later or tap the heart to like it. Add your own recipes with one ingredient or instruction per line. |
| Cooking Diary | Record a dish you made from scratch or link an entry to a recipe. Keep the date, rating and notes together. |
| Pantry | Track ingredients and optional expiry dates. **Expiring soon** covers today and the next three days. Check quantities yourself. |

**Where your data lives.** This is a browser-local preview. Recipes, likes, bookmarks, diary entries, pantry items and your profile stay in this browser. There are no accounts or cloud backups. Clearing site data can erase changes. A downloaded file and a hosted copy have separate storage.

## Explore the code

Pick a question to see the implementation and the check that exercises it.

| Question | Implementation | Test |
| --- | --- | --- |
| How does half a cup become a full cup? | [Parse the fraction](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/data/ingredients.ts#L14-L34) · [Scale the amount](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/data/ingredients.ts#L36-L41) | [Ingredient examples](tests/ingredients.test.mjs) |
| Which pantry items count as a match? | [Skip expired items and compare names](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/RecipeModal.tsx#L47-L52) | [Expiry boundaries](tests/pantry.test.mjs) |
| Why does a saved dish stay saved after an unlike? | [Separate lists](src/App.tsx) · [Storage hook](src/hooks/useLocalStorage.ts) | [Reload the collection](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/tests/browser.mjs#L48-L71) |
| How does a recipe remember the last meal? | [Save the note](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/RecipeModal.tsx#L163-L171) · [Match the recipe ID](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/App.tsx#L179-L189) | [Cook, log and reopen](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/tests/browser.mjs#L177-L198) |

<details>
<summary><strong>Why does the timer use a deadline?</strong></summary>

A browser can pause or delay updates in a background tab. Subtracting one second on every update would let the countdown drift. The [kitchen timer](https://github.com/gurucharan-k/SouChef/blob/6f4e0079ffea8e71f2886cf3dfe7e9582f990dfd/src/components/KitchenTimer.tsx#L3-L18) calculates the time remaining from the target finish time whenever the browser updates it.

</details>

## Run locally

Use Node.js 24, npm and Git. No API keys or database setup are required.

```sh
git clone https://github.com/gurucharan-k/SouChef.git
cd SouChef
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Development

SouChef uses **React 19**, **TypeScript**, **Vite** and plain CSS. [Follow a diary entry through the code](docs/how-it-works.md) to see how recipe IDs, React state and browser storage fit together.

| Command | Purpose |
| --- | --- |
| `npm test` | Run ingredient, serving and pantry tests with Node’s test runner. |
| `npm run lint` | Check the code with Oxlint. |
| `npm run build` | Type-check and generate the production site in `dist/`. |
| `npm run test:browser` | Run Playwright checks at phone and desktop widths after building. Requires Chrome or Edge. |
| `npm run preview` | Serve the production build locally. |
| `node scripts/build-demo.mjs` | Package the app and sample images in one file at `dist/SouChef.html`. |

See the [contribution guide](CONTRIBUTING.md) for browser setup and the [release workflow](.github/workflows/pages.yml) for the checks that run before GitHub Pages deployment.

## What's next

The next milestone is to let two people open the same public recipe while keeping their pantry items and personal notes separate. That means adding accounts, recipe ownership and database rules for each diary entry’s visibility.

[Report a bug](https://github.com/gurucharan-k/SouChef/issues/new?template=bug_report.md) · [Suggest a feature](https://github.com/gurucharan-k/SouChef/issues/new?template=feature_request.md) · [View releases](https://github.com/gurucharan-k/SouChef/releases)

---

Built by [GuruCharan Kondaveti](https://github.com/gurucharan-k). The sample dishes use generated food imagery. Screenshots show the running app with example data.
