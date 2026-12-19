import type { IngredientItem } from './recipes';

export const MAX_SERVINGS = 24;
const units = new Set([
  'g', 'kg', 'mg', 'ml', 'l', 'oz', 'lb', 'lbs', 'tsp', 'tbsp',
  'cup', 'cups', 'tablespoon', 'tablespoons', 'teaspoon', 'teaspoons',
  'gram', 'grams', 'clove', 'cloves', 'slice', 'slices', 'pinch', 'pinches',
]);
const fractions: Record<string, string> = {
  '¼': '1/4', '½': '1/2', '¾': '3/4', '⅓': '1/3', '⅔': '2/3',
  '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8',
};

export function parseIngredient(line: string): IngredientItem | null {
  const text = line.trim().replace(/[¼½¾⅓⅔⅛⅜⅝⅞]/g, (symbol) => ' ' + fractions[symbol]).trim();
  if (!text) return null;

  // Accept "1 1/2", "1/2", "1.5" or "1". Keep free-text notes unscaled.
  const match = /^(?:(?:(\d+)\s+)?(\d+)\/(\d+)|(\d*\.?\d+))(?=\s|$|[a-z])/i.exec(text);
  if (!match) return { name: line.trim() };
  const [, whole, numerator, denominator, decimal] = match;
  const amount = decimal ? Number(decimal) : Number(whole || 0) + Number(numerator) / Number(denominator);
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const rest = text.slice(match[0].length);
  const [word, ...words] = rest.trim().split(/\s+/);
  if (!word) return null;
  if (units.has(word.toLowerCase())) {
    return words.length ? { amount, unit: word, name: words.join(' ') } : null;
  }
  // Avoid guessing at unfamiliar attached measurements or ranges.
  if (!/^\s/.test(rest) || /^[-–]/.test(word)) return { name: line.trim() };
  return { amount, name: rest.trim() };
}

export function formatIngredient(item: IngredientItem, ratio: number): string {
  if (item.amount === undefined) return item.name;
  const scaled = item.amount * ratio;
  const amount = Number(scaled.toPrecision(4));
  return [amount, item.unit, item.name].filter(Boolean).join(' ');
}
