import test from 'node:test';
import assert from 'node:assert/strict';
import { parseIngredient, formatIngredient } from '../src/data/ingredients.ts';

test('ingredient names survive when there is no unit', () => {
  assert.deepEqual(parseIngredient('2 eggs'), { amount: 2, name: 'eggs' });
  assert.deepEqual(parseIngredient('1 red onion'), { amount: 1, name: 'red onion' });
  assert.deepEqual(parseIngredient('salt to taste'), { name: 'salt to taste' });
});

test('only known units are separated from the ingredient', () => {
  const rice = { amount: 250, unit: 'g', name: 'rice' };
  assert.deepEqual(parseIngredient('250 g rice'), rice);
  assert.deepEqual(parseIngredient('250g rice'), rice);
  assert.equal(formatIngredient(parseIngredient('1.5 tbsp olive oil'), 2), '3 tbsp olive oil');
});

test('scale fractions from the original amount without rounding small amounts to zero', () => {
  for (const line of ['1/2 cup flour', '½ cup flour']) {
    assert.equal(formatIngredient(parseIngredient(line), 2), '1 cup flour');
  }
  assert.equal(formatIngredient(parseIngredient('1 1/2 cups flour'), 2), '3 cups flour');
  assert.equal(formatIngredient(parseIngredient('1½ cups flour'), 2), '3 cups flour');
  assert.equal(formatIngredient(parseIngredient('1/8 tsp salt'), 0.25), '0.03125 tsp salt');
  assert.equal(formatIngredient(parseIngredient('Salt to taste'), 2), 'Salt to taste');
});

test('reject empty ingredients, invalid fractions and missing names', () => {
  for (const line of ['', '1/0 cup flour', '250 g', '3', '0 eggs']) {
    assert.equal(parseIngredient(line), null);
  }
});
