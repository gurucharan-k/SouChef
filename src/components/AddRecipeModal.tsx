import { useEffect, useState } from 'react';
import type { Recipe, RecipeCategory } from '../data/recipes';

interface AddRecipeModalProps {
  isOpen: boolean;
  defaultAuthor: string;
  onClose: () => void;
  onAddRecipe: (recipe: Omit<Recipe, 'id' | 'likes' | 'isUserCreated'>) => void;
}

/** Modal allowing home cooks to publish a new recipe into the dynamic community feed. */
export function AddRecipeModal({
  isOpen,
  defaultAuthor,
  onClose,
  onAddRecipe,
}: AddRecipeModalProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState(defaultAuthor);
  const [category, setCategory] = useState<RecipeCategory>('Dinner');
  const [prepTimeMinutes, setPrepTimeMinutes] = useState(25);
  const [servings, setServings] = useState(2);
  const [summary, setSummary] = useState('');
  const [ingredientsText, setIngredientsText] = useState('');
  const [stepsText, setStepsText] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanAuthor = author.trim() || 'Home Cook';

    if (!cleanTitle) {
      setError('Please enter a recipe title.');
      return;
    }

    const parsedIngredients = ingredientsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const match = /^(\d+(?:\.\d+)?)\s+([a-zA-Z]+)?\s*(.+)$/.exec(line);
        if (match) {
          return {
            amount: Number(match[1]),
            unit: match[2] || undefined,
            name: match[3].trim(),
          };
        }
        return { name: line };
      });

    const parsedSteps = stepsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onAddRecipe({
      title: cleanTitle,
      author: cleanAuthor,
      category,
      prepTimeMinutes: Math.max(1, Number(prepTimeMinutes) || 20),
      servings: Math.max(1, Number(servings) || 2),
      summary: summary.trim() || 'Shared from your home kitchen.',
      ingredients:
        parsedIngredients.length > 0
          ? parsedIngredients
          : [{ name: 'Seasonal ingredients to taste' }],
      steps:
        parsedSteps.length > 0
          ? parsedSteps
          : ['Prepare ingredients and cook to taste.'],
    });

    setTitle('');
    setSummary('');
    setIngredientsText('');
    setStepsText('');
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-recipe-title"
      onClick={onClose}
    >
      <div className="modal-sheet modal-sheet-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="add-recipe-title" className="modal-title">
              Share a recipe
            </h2>
            <p className="modal-meta">Publish to the community Discover feed</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            Cancel
          </button>
        </div>

        <form className="editor-form" onSubmit={handleSubmit}>
          {error && <p className="form-error">{error}</p>}

          <div className="form-row-grid">
            <label className="form-field">
              <span>Dish title *</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Lemon herb roast chicken"
                required
              />
            </label>

            <label className="form-field">
              <span>Cook name</span>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name"
              />
            </label>
          </div>

          <div className="form-row-three">
            <label className="form-field">
              <span>Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as RecipeCategory)}
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
              </select>
            </label>

            <label className="form-field">
              <span>Prep (min)</span>
              <input
                type="number"
                min={1}
                max={480}
                value={prepTimeMinutes}
                onChange={(e) => setPrepTimeMinutes(Number(e.target.value))}
              />
            </label>

            <label className="form-field">
              <span>Servings</span>
              <input
                type="number"
                min={1}
                max={24}
                value={servings}
                onChange={(e) => setServings(Number(e.target.value))}
              />
            </label>
          </div>

          <label className="form-field">
            <span>Short note</span>
            <input
              type="text"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="A quick description of the dish"
            />
          </label>

          <label className="form-field">
            <span>Ingredients (one per line)</span>
            <textarea
              rows={3}
              value={ingredientsText}
              onChange={(e) => setIngredientsText(e.target.value)}
              placeholder={'250 g spaghetti\n2 tbsp olive oil\nHandful of fresh basil'}
            />
          </label>

          <label className="form-field">
            <span>Steps (one per line)</span>
            <textarea
              rows={3}
              value={stepsText}
              onChange={(e) => setStepsText(e.target.value)}
              placeholder={'Boil salted water.\nToss pasta with olive oil and basil.'}
            />
          </label>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Publish recipe
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
