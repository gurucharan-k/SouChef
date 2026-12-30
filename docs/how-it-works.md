# How SouChef works

[Back to the menu](../README.md) · [Run locally](../README.md#run-locally) · [Test changes](../CONTRIBUTING.md#verify-your-change)

## Follow one cooking note

Imagine making roasted tomato pasta twice. On the first evening you write *Save more pasta water*. On the second evening you want that reminder before you start cooking.

```mermaid
flowchart LR
  R["Recipe"] -->|"Log this dish"| F["Diary form"]
  F -->|"Save diary entry"| A["App state"]
  A -->|"Persist"| S[("localStorage")]
  S -->|"Reload"| A
  A -->|"All entries"| D["Cooking Diary"]
  A -->|"Same recipe ID"| N["Last cooked"]
```

1. [RecipeModal](../src/components/RecipeModal.tsx) keeps a draft while you type. Submitting the form sends the recipe ID, dish name, date, rating and notes to `onLog`.
2. [App](../src/App.tsx) gives the entry its own ID and adds it to the diary. Two evenings produce two entries with different IDs and the same `recipeId`.
3. [useLocalStorage](../src/hooks/useLocalStorage.ts) writes the updated diary to this browser and reads it on the next visit.
4. When you open the dish again, App selects the entries with that recipe ID. RecipeModal shows the note from the most recent cooking date.

The [standalone diary form](../src/pages/DiaryPage.tsx) lets you log a meal without a recipe. Matching by ID keeps two dishes with the same name from sharing each other’s notes.

## What changes with the serving count?

[Ingredient parsing and formatting](../src/data/ingredients.ts) are separate operations. The parser stores a number, optional unit and name when it recognizes a measurement. The formatter multiplies the original number by the selected servings divided by the original servings.

| Entered for two servings | Displayed for four | Why |
| --- | --- | --- |
| `250 g spaghetti` | `500 g spaghetti` | The unit is recognized. |
| `1/2 cup flour` | `1 cup flour` | The fraction becomes a number. |
| `2 eggs` | `4 eggs` | A count can have no unit. |
| `salt to taste` | `salt to taste` | The line has no numeric amount. |

Scaling from the original amount prevents rounding errors from accumulating as you tap the controls. Use one ingredient per line. A second amount embedded in the description remains text.

## How does the pantry match ingredients?

[Pantry dates](../src/data/pantry.ts) use the local calendar. An item dated yesterday is expired. Today through three days ahead counts as expiring soon. Undated items can still match.

The [recipe view](../src/components/RecipeModal.tsx) skips expired items and compares whole words after normalizing case and punctuation. For example, `garlic` matches `garlic, thinly sliced`. The match is a hint. It cannot verify quantities, resolve synonyms or check whether you have enough for a larger serving size.

## Which state lasts?

| Lifetime | Examples |
| --- | --- |
| While the recipe is open | Selected servings, checked ingredients, completed steps, active timer and unsaved notes |
| Across visits in this browser | Recipes, bookmarks, likes, profile, pantry and saved diary entries |

The [timer](../src/components/KitchenTimer.tsx) computes the remaining time from a deadline. Moving between steps keeps the timer mounted. Closing the recipe ends the session. The countdown is visual, so keep the recipe open to see when it finishes.

### Storage and upgrades

- The app reads sample content from [recipes.ts](../src/data/recipes.ts) when there is no saved content. The starter recipes, authors, like counts and diary notes are examples.
- The first load without `souchef_bookmarks_v1` initializes bookmarks from the original heart IDs. Likes and saves can then change independently.
- When `souchef_pantry_v2` is missing, the app imports on-hand ingredients from `souchef_pantry_v1` and leaves the original records intact. Restock reminders and quantities stay in the old data.
- If reading a storage key fails, the hook avoids overwriting it with defaults. A warning appears when the app cannot read or persist a change.
- Browser storage depends on the site address and browser profile. Storage for a downloaded HTML file can vary by browser and file location. Use sample data to try the demo.

## Where to explore next

- [Discover](../src/pages/Discover.tsx) searches, filters and sorts recipes before picking a surprise dish.
- [AddRecipeModal](../src/components/AddRecipeModal.tsx) validates ingredient lines and cooking steps.
- [Browser tests](../tests/browser.mjs) exercise the interface from search through diary persistence.
- [Demo builder](../scripts/build-demo.mjs) packages the production code, styles, image sheet and third-party notices in one HTML file.
