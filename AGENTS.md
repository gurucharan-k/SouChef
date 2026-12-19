# SouChef

SouChef is a cooking companion for home cooks. Keep the web app easy to
use while cooking. Use the existing Figma designs as the visual reference.

## Product decisions

- Keep the editorial typography, monochrome palette and responsive layouts.
- Recipes are intended to be public. Keep ingredients structured, including
  amounts and units where useful, and preserve the order of cooking steps.
- A bookmark saves a recipe. A like expresses appreciation. Keep them separate.
- Diary entries are manual, may link to a recipe and have their own privacy
  choice. Opening a recipe or finishing its steps must never log a meal.
- Pantry items track presence and optional expiry dates. Do not track pantry
  quantities, stock levels or restocking. Recipe quantities still matter.
- Keep AI out of the product. Defer Android packaging until the web app is stable.

## How to work

- Inspect the relevant code and Git status before editing. Preserve unrelated
  changes. Keep each fix small and explain the cause and approach in plain language.
- For significant architecture changes, explain the tradeoffs and get approval
  before implementing. Use a Git checkpoint before major changes.
- Keep React, TypeScript, Vite and plain CSS. Discuss paid services first.
  Supabase is a candidate for the backend. Verify what is connected before
  describing anything as shared, private or synced.
- Preserve existing browser data. Plan migrations when stored formats change.
  Enforce ownership and privacy in the database when adding a backend.
- Never commit credentials. Do not push or deploy without authorization.

## Verification

- Use `npm run dev` locally. Run `npm run lint` and `npm run build` after
  meaningful changes. Add focused regression tests and run the relevant tests.
- Check affected interactions on mobile and desktop, including reloads for
  persisted data. Use isolated test data for reset and migration checks.
- Report changed files, checks run, results and any remaining limitations.
  Explain how data flows through the code so the student can follow the change.
