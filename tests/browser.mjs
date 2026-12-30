import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright-core';
import { createServer, preview } from 'vite';

let browser, dev, production;
before(async () => {
  browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || 'chrome' });
  dev = await createServer({ server: { host: '127.0.0.1', port: 0 } });
  await dev.listen();
  production = await preview({ base: process.env.PAGES_BASE || '/', preview: { host: '127.0.0.1', port: 0 } });
});

after(async () => {
  await browser?.close();
  await dev?.close();
  await production?.close();
});

// A new, isolated browser context for each test. Never touch a real profile.
async function openKitchen(t, width, server = production, initial = {}) {
  const url = server.resolvedUrls.local[0];
  const page = await browser.newPage({
    viewport: { width, height: 844 },
    storageState: {
      cookies: [],
      origins: [{
        origin: new URL(url).origin,
        localStorage: Object.entries(initial).map(([name, value]) => ({ name, value })),
      }],
    },
  });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.route('https://**', (route) => route.abort());
  await page.goto(url);
  const button = (name) => page.getByRole('button', { name, exact: true });
  const click = (name) => button(name).click();
  return { page, button, click };
}

for (const width of [375, 1280]) {
  test('discover, like and bookmark independently at width ' + width, async (t) => {
    const { page, button, click } = await openKitchen(t, width);
    await page.getByRole('searchbox').fill('roasted tomato pasta');
    const cover = page.locator('.dish-cover').first();
    const frame = await cover.boundingBox();
    const photo = await cover.locator('.dish-photo').boundingBox();
    assert.ok(photo.y <= frame.y && photo.y + photo.height >= frame.y + frame.height);
    const heart = page.locator('.like-button');
    assert.equal(await heart.innerText(), '42');
    await click('Like Roasted tomato pasta (42 likes)');
    assert.equal(await heart.innerText(), '43');
    assert.equal(await heart.getAttribute('aria-pressed'), 'true');
    await page.reload();
    await button('Unlike Roasted tomato pasta (43 likes)').waitFor();
    await click('View recipe Roasted tomato pasta');
    await click('Save');
    assert.match(await page.locator('.modal-meta').innerText(), /43 likes/);
    await click('Close');
    await click('Unlike Roasted tomato pasta (43 likes)');
    await page.reload();
    await click(/^Recipes\b/);
    await button('Saved (1)').waitFor();
    await click('View recipe Roasted tomato pasta');
    assert.match(await page.locator('.modal-meta').innerText(), /42 likes/);
    await click('Saved');
    await click('Close');
    await button('Saved (0)').waitFor();
  });

  test('validate a recipe and scale from 16 to 24 servings at width ' + width, async (t) => {
    const { page, button, click } = await openKitchen(t, width);
    await click(/^\+ Add/);
    await page.getByLabel('Dish title').fill('Test pancakes');
    await page.getByLabel('Servings').fill('16');
    await page.getByLabel('Ingredients').fill('   ');
    await page.getByLabel('Steps').fill('Mix and cook.');
    await click('Add recipe');
    const message = page.getByRole('alert');
    await message.waitFor();
    assert.ok(await message.evaluate((el) => el.getBoundingClientRect().top < window.innerHeight));
    await page.getByLabel('Ingredients').fill('2 eggs\n1/2 cup flour');
    await click('Add recipe');
    await page.reload();
    await click('View recipe Test pancakes');
    await click('Increase servings');
    assert.equal(await page.locator('.servings-value').innerText(), '17');
    for (let i = 17; i < 24; i++) await click('Increase servings');
    assert.equal(await button('Increase servings').isDisabled(), true);
    await page.getByText('3 eggs', { exact: true }).waitFor();
    await page.getByText('0.75 cup flour', { exact: true }).waitFor();
    assert.ok(await page.locator('.modal-sheet').evaluate((el) => el.scrollWidth <= el.clientWidth));
  });
}

test('legacy pantry, edits, filtering and bookmarks survive reload', async (t) => {
  const old = JSON.stringify([
    { id: 1, name: 'Rice', inStock: true, quantity: '1kg', category: 'Dry Goods' },
    { id: 2, name: 'Milk', inStock: false, category: 'Dairy & Fridge' },
  ]);
  const { page, button, click } = await openKitchen(t, 375, production, {
    souchef_pantry_v1: old, souchef_likes_v1: '[1]',
  });
  await click('Recipes');
  await button('Saved (1)').waitFor();
  await click('Pantry');
  await button('All (1)').waitFor();
  await click('Edit Rice');
  await page.getByLabel('Expiry date').fill('2020-01-01');
  await click('Save changes');
  await click('Expired (1)');
  await click('Remove Rice');
  await page.getByLabel('Ingredient').fill('Basil');
  await click('Add to pantry');
  await page.reload();
  await click('Pantry');
  await button('All (1)').waitFor();
  await button('Edit Basil').waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('souchef_pantry_v1')), old);
  await click('Profile');
  assert.equal(await button('Reset sample data').count(), 0);
});

test('development reset confirms first and clears unsaved profile edits', async (t) => {
  const { page, click } = await openKitchen(t, 1280, dev);
  await click('Open profile');
  const input = page.getByLabel('Cook name');
  await input.fill('My draft');
  page.once('dialog', (dialog) => dialog.dismiss());
  await click('Reset sample data');
  assert.equal(await input.inputValue(), 'My draft');
  page.once('dialog', (dialog) => dialog.accept());
  await click('Reset sample data');
  assert.equal(await input.inputValue(), 'Home Cook');
});

test('malformed local data is preserved with a visible warning', async (t) => {
  const { page } = await openKitchen(t, 375, production, { souchef_diary_v1: '{' });
  await page.getByRole('alert').waitFor();
  assert.equal(await page.evaluate(() => localStorage.getItem('souchef_diary_v1')), '{');
});

test('storage write failure warns instead of showing a saved profile', async (t) => {
  const { page, button, click } = await openKitchen(t, 1280);
  await click('Open profile');
  await page.evaluate(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Full', 'QuotaExceededError'); };
  });
  await page.getByLabel('Cook name').fill('New cook');
  await click('Save profile');
  await page.getByRole('alert').waitFor();
  assert.ok(await button('Save profile').isVisible());
});

test('a diary entry is only created by submitting the diary form', async (t) => {
  const { page, click } = await openKitchen(t, 375, production, { souchef_diary_v1: '[]' });
  await click('View recipe Roasted tomato pasta');
  await page.getByRole('checkbox').last().check();
  await click('Close');
  await click('Cooking Diary');
  await page.getByText('No entries yet').waitFor();
  await page.getByLabel('What did you cook?').fill('Tomato pasta');
  await page.getByLabel('Tasting & prep notes').fill('Use more basil next time.');
  await click('Log entry');
  await page.getByText('1 logged').waitFor();
  await page.reload();
  await click('Cooking Diary');
  await page.getByText('Use more basil next time.').waitFor();
});

test('guided cooking, timer and a linked diary note on a phone', async (t) => {
  const { page, click } = await openKitchen(t, 375, production, {
    souchef_pantry_v2: JSON.stringify([{ id: 1, name: 'Garlic', category: 'Produce' }]),
  });
  await click('View recipe Roasted tomato pasta');
  await page.getByText('In pantry', { exact: true }).waitFor();
  await click('Start cooking');
  await click('Use 25 min from this step');
  await page.getByText('25:00').waitFor();
  await click('Start timer');
  await click('Next step →');
  await click('Pause timer');
  await click('View recipe');
  await page.getByText('1 of 3 steps done').waitFor();
  await click('Log this dish');
  await page.getByLabel('How did it turn out?').fill('More basil next time');
  await click('Save diary entry');
  await page.getByText('Added to your Cooking Diary.').waitFor();
  await page.reload();
  await click('View recipe Roasted tomato pasta');
  await page.getByText('More basil next time').waitFor();
});
