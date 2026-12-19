import type { PantryItem } from './recipes';

type OldItem = Omit<PantryItem, 'expiryDate'> & { inStock: boolean };

// Old "restock" entries were shopping reminders, not items in the kitchen.
export function migratePantry(items: OldItem[]): PantryItem[] {
  return items.filter((item) => item.inStock).map(({ id, name, category }) => ({
    id, name, category,
  }));
}

// A date field represents the user's local calendar day, even near midnight.
export function localDate(date = new Date()): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function expiryStatus(expiryDate?: string, now = new Date()) {
  if (!expiryDate) return 'undated';
  if (expiryDate < localDate(now)) return 'expired';
  const soon = new Date(now);
  soon.setDate(soon.getDate() + 3);
  return expiryDate <= localDate(soon) ? 'soon' : 'later';
}
