export type RecipeCategory = 'Breakfast' | 'Lunch' | 'Dinner';

export interface IngredientItem {
  amount?: number;
  unit?: string;
  name: string;
}

export interface Recipe {
  id: number;
  title: string;
  author: string;
  category: RecipeCategory;
  prepTimeMinutes: number;
  servings: number;
  summary: string;
  ingredients: IngredientItem[];
  steps: string[];
  likes: number;
  isUserCreated?: boolean;
}

export interface DiaryEntry {
  id: number;
  dish: string;
  date: string;
  rating: number;
  notes: string;
}

export type PantryCategory = 'Produce' | 'Dry Goods' | 'Dairy & Fridge' | 'Spices & Oils';

export interface PantryItem {
  id: number;
  name: string;
  quantity: string;
  category: PantryCategory;
  inStock: boolean;
}

export interface CookProfile {
  name: string;
  bio: string;
  kitchenFocus: string;
}

export const DEFAULT_RECIPES: Recipe[] = [
  {
    id: 1,
    title: 'Roasted tomato\npasta',
    author: 'Maya Chen',
    category: 'Dinner',
    prepTimeMinutes: 35,
    servings: 2,
    summary: 'Slow-roasted cherry tomatoes folded into al dente pasta with garlic, olive oil, and torn basil.',
    likes: 42,
    ingredients: [
      { amount: 250, unit: 'g', name: 'spaghetti or rigatoni' },
      { amount: 400, unit: 'g', name: 'ripe cherry tomatoes' },
      { amount: 3, unit: 'cloves', name: 'garlic, thinly sliced' },
      { amount: 3, unit: 'tbsp', name: 'extra-virgin olive oil' },
      { name: 'Handful of fresh basil leaves' },
      { name: 'Flaky sea salt & cracked black pepper' },
    ],
    steps: [
      'Roast cherry tomatoes with olive oil, garlic, and salt at 210°C for 25 minutes until blistered.',
      'Boil pasta in salted water until al dente, reserving half a cup of starchy pasta water.',
      'Toss pasta with the roasted tomatoes, pan juices, torn basil, and a splash of pasta water.',
    ],
  },
  {
    id: 2,
    title: 'Crunchy garden\nsalad',
    author: 'Alex Rivera',
    category: 'Lunch',
    prepTimeMinutes: 15,
    servings: 2,
    summary: 'Crisp seasonal greens, radishes, cucumber, and toasted seeds in a bright lemon vinaigrette.',
    likes: 29,
    ingredients: [
      { amount: 2, unit: 'heads', name: 'baby gem lettuce, torn' },
      { amount: 1, name: 'Persian cucumber, sliced' },
      { amount: 4, name: 'radishes, thinly shaved' },
      { amount: 2, unit: 'tbsp', name: 'toasted sunflower seeds' },
      { amount: 2, unit: 'tbsp', name: 'olive oil & 1 tbsp lemon juice' },
      { amount: 1, unit: 'tsp', name: 'Dijon mustard' },
    ],
    steps: [
      'Whisk olive oil, lemon juice, Dijon mustard, salt, and pepper into a bright dressing.',
      'Toss chilled lettuce, cucumber, and radishes lightly in the dressing.',
      'Finish with toasted sunflower seeds and serve immediately.',
    ],
  },
  {
    id: 3,
    title: 'Sunday morning\npancakes',
    author: 'Sam Patel',
    category: 'Breakfast',
    prepTimeMinutes: 20,
    servings: 3,
    summary: 'Light, golden buttermilk pancakes with crisp edges and tender centers.',
    likes: 58,
    ingredients: [
      { amount: 180, unit: 'g', name: 'all-purpose flour' },
      { amount: 2, unit: 'tbsp', name: 'sugar & 2 tsp baking powder' },
      { amount: 240, unit: 'ml', name: 'buttermilk' },
      { amount: 1, name: 'large egg' },
      { amount: 3, unit: 'tbsp', name: 'melted unsalted butter' },
      { name: 'Pure maple syrup for serving' },
    ],
    steps: [
      'Whisk dry ingredients together in a large mixing bowl.',
      'Stir in buttermilk, egg, and melted butter until just combined—leave a few small lumps.',
      'Cook on a lightly buttered griddle over medium heat until bubbles form, then flip until golden.',
    ],
  },
  {
    id: 4,
    title: 'Creamy mushroom\nsoup',
    author: 'Emma Wilson',
    category: 'Dinner',
    prepTimeMinutes: 40,
    servings: 4,
    summary: 'Earthy cremini and shiitake mushrooms simmered with shallots, thyme, and a touch of cream.',
    likes: 37,
    ingredients: [
      { amount: 500, unit: 'g', name: 'mixed cremini and shiitake mushrooms' },
      { amount: 2, name: 'shallots, finely diced' },
      { amount: 2, unit: 'sprigs', name: 'fresh thyme' },
      { amount: 750, unit: 'ml', name: 'vegetable stock' },
      { amount: 80, unit: 'ml', name: 'heavy cream' },
      { amount: 2, unit: 'tbsp', name: 'unsalted butter' },
    ],
    steps: [
      'Sauté shallots and mushrooms in butter with thyme until deeply browned.',
      'Pour in vegetable stock, simmer 20 minutes, and blend until velvety.',
      'Swirl in heavy cream, season to taste, and serve warm with crusty bread.',
    ],
  },
  {
    id: 5,
    title: 'Soft scrambled\neggs on toast',
    author: 'Noah Takahashi',
    category: 'Breakfast',
    prepTimeMinutes: 12,
    servings: 1,
    summary: 'Silky low-heat eggs folded with cultured butter and chives over toasted country sourdough.',
    likes: 31,
    ingredients: [
      { amount: 3, name: 'pasture-raised eggs' },
      { amount: 1, unit: 'tbsp', name: 'cold unsalted butter, cubed' },
      { amount: 2, unit: 'slices', name: 'thick country sourdough' },
      { amount: 1, unit: 'tbsp', name: 'finely snipped chives' },
      { name: 'Pinch of flaky sea salt' },
    ],
    steps: [
      'Toast sourdough until golden and crisp around the crust.',
      'Whisk eggs gently and cook over low heat, stirring slowly with butter until soft curds form.',
      'Spoon onto warm toast and finish with chives and flaky salt.',
    ],
  },
  {
    id: 6,
    title: 'Charred lemon\nchickpea bowl',
    author: 'Priya Nair',
    category: 'Lunch',
    prepTimeMinutes: 25,
    servings: 2,
    summary: 'Crisp spiced chickpeas, warm farro, shaved fennel, and herb yogurt with charred lemon.',
    likes: 24,
    ingredients: [
      { amount: 400, unit: 'g', name: 'cooked chickpeas, patted dry' },
      { amount: 150, unit: 'g', name: 'cooked farro or brown rice' },
      { amount: 1, name: 'lemon, halved and seared' },
      { amount: 120, unit: 'g', name: 'plain Greek yogurt' },
      { amount: 2, unit: 'tbsp', name: 'olive oil & 1 tsp cumin' },
    ],
    steps: [
      'Crisp chickpeas in olive oil and cumin over medium-high heat for 8 minutes.',
      'Sear halved lemon cut-side down until caramelized.',
      'Layer warm farro, chickpeas, and shaved fennel over herbed yogurt and squeeze charred lemon over top.',
    ],
  },
  {
    id: 7,
    title: 'Miso glazed\nroasted eggplant',
    author: 'Hana Kim',
    category: 'Dinner',
    prepTimeMinutes: 30,
    servings: 2,
    summary: 'Tender blistered eggplant brushed with sweet-savory white miso, mirin, and toasted sesame.',
    likes: 46,
    ingredients: [
      { amount: 2, name: 'Japanese eggplants, halved lengthwise' },
      { amount: 2, unit: 'tbsp', name: 'white miso paste' },
      { amount: 1, unit: 'tbsp', name: 'mirin & 1 tbsp toasted sesame oil' },
      { amount: 1, unit: 'tsp', name: 'toasted white sesame seeds' },
      { amount: 1, name: 'scallion, thinly sliced' },
    ],
    steps: [
      'Score eggplant flesh in a diamond pattern and roast cut-side down at 220°C for 18 minutes.',
      'Whisk miso, mirin, and sesame oil into a glossy glaze.',
      'Flip eggplants, brush with glaze, broil 3 minutes until bubbling, and scatter with sesame and scallions.',
    ],
  },
  {
    id: 8,
    title: 'Warm sourdough\nricotta toast',
    author: 'Clara Jensen',
    category: 'Breakfast',
    prepTimeMinutes: 10,
    servings: 2,
    summary: 'Whipped whole-milk ricotta, wildflower honey, cracked black pepper, and lemon zest.',
    likes: 19,
    ingredients: [
      { amount: 2, unit: 'slices', name: 'sourdough bread' },
      { amount: 120, unit: 'g', name: 'whole-milk ricotta' },
      { amount: 1, unit: 'tbsp', name: 'wildflower honey' },
      { name: 'Freshly grated lemon zest & black pepper' },
    ],
    steps: [
      'Toast sourdough until crisp and lightly golden.',
      'Spread whipped ricotta generously across each warm slice.',
      'Drizzle with honey and finish with lemon zest and cracked black pepper.',
    ],
  },
];

export const DEFAULT_DIARY_ENTRIES: DiaryEntry[] = [
  {
    id: 101,
    dish: 'Roasted tomato pasta',
    date: '2026-12-02',
    rating: 5,
    notes: 'Added a splash of sherry vinegar right out of the oven—brightened the roasted tomatoes beautifully.',
  },
  {
    id: 102,
    dish: 'Sunday morning pancakes',
    date: '2026-11-29',
    rating: 4,
    notes: 'Rested the batter 10 minutes before cooking; much fluffier edges.',
  },
];

export const DEFAULT_PANTRY_ITEMS: PantryItem[] = [
  { id: 201, name: 'Cherry tomatoes', quantity: '500 g', category: 'Produce', inStock: true },
  { id: 202, name: 'Fresh basil', quantity: '1 bunch', category: 'Produce', inStock: false },
  { id: 203, name: 'Spaghetti', quantity: '1 kg', category: 'Dry Goods', inStock: true },
  { id: 204, name: 'White miso paste', quantity: '300 g', category: 'Dairy & Fridge', inStock: true },
  { id: 205, name: 'Buttermilk', quantity: '500 ml', category: 'Dairy & Fridge', inStock: false },
  { id: 206, name: 'Extra-virgin olive oil', quantity: '750 ml', category: 'Spices & Oils', inStock: true },
];

export const DEFAULT_PROFILE: CookProfile = {
  name: 'Home Cook',
  bio: 'Cooking seasonal weeknight dinners and simple Sunday breakfasts.',
  kitchenFocus: 'Fresh pasta, bright salads, and pantry staples',
};
