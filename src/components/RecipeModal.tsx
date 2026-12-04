import { useEffect, useState } from 'react';
import type { IngredientItem, Recipe } from '../data/recipes';

interface RecipeModalProps {
  recipe: Recipe | null;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
  onClose: () => void;
}

function formatScaledAmount(amount: number, ratio: number): string {
  const scaled = amount * ratio;
  const rounded = Math.round(scaled * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1).replace(/\.0$/, '');
}

function formatIngredient(item: IngredientItem, ratio: number): string {
  if (item.amount === undefined) {
    return item.name;
  }
  const scaledAmount = formatScaledAmount(item.amount, ratio);
  return item.unit
    ? `${scaledAmount} ${item.unit} ${item.name}`
    : `${scaledAmount} ${item.name}`;
}

/** Interactive recipe detail modal with serving scaler and checkable ingredients/steps. */
export function RecipeModal({
  recipe,
  isLiked,
  onToggleLike,
  onClose,
}: RecipeModalProps) {
  const [servings, setServings] = useState(recipe?.servings ?? 2);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(() => new Set());
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(() => new Set());

  useEffect(() => {
    if (!recipe) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, onClose]);

  if (!recipe) {
    return null;
  }

  const ratio = servings / recipe.servings;

  const toggleIndex = (
    setter: React.Dispatch<React.SetStateAction<Set<number>>>,
    idx: number,
  ) => {
    setter((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      onClick={onClose}
    >
      <div className="modal-sheet modal-sheet-wide" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 id="recipe-modal-title" className="modal-title">
              {recipe.title.replace(/\n/g, ' ')}
            </h2>
            <p className="modal-meta">
              By {recipe.author} · {recipe.category} · {recipe.prepTimeMinutes} min ·{' '}
              {recipe.likes + (isLiked ? 1 : 0)} likes
            </p>
          </div>
          <div className="modal-header-actions">
            <button
              type="button"
              className={`modal-action-pill${isLiked ? ' is-active' : ''}`}
              onClick={() => onToggleLike(recipe.id)}
            >
              {isLiked ? 'Saved' : 'Save'}
            </button>
            <button type="button" className="modal-close" onClick={onClose}>
              Close
            </button>
          </div>
        </div>

        <p className="modal-summary">{recipe.summary}</p>

        <div className="servings-bar">
          <span className="modal-subheading">Servings</span>
          <div className="servings-controls">
            <button
              type="button"
              className="stepper-btn"
              aria-label="Decrease servings"
              onClick={() => setServings((s) => Math.max(1, s - 1))}
            >
              −
            </button>
            <span className="servings-value">{servings}</span>
            <button
              type="button"
              className="stepper-btn"
              aria-label="Increase servings"
              onClick={() => setServings((s) => Math.min(12, s + 1))}
            >
              +
            </button>
          </div>
        </div>

        <div>
          <h3 className="modal-subheading">Ingredients</h3>
          <ul className="checklist">
            {recipe.ingredients.map((item, idx) => {
              const checked = checkedIngredients.has(idx);
              return (
                <li key={`${item.name}-${idx}`}>
                  <label className={`checklist-row${checked ? ' is-done' : ''}`}>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleIndex(setCheckedIngredients, idx)}
                    />
                    <span>{formatIngredient(item, ratio)}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h3 className="modal-subheading">Steps</h3>
          <ol className="checklist">
            {recipe.steps.map((step, idx) => {
              const done = completedSteps.has(idx);
              return (
                <li key={`${idx}-${step.slice(0, 16)}`}>
                  <label className={`checklist-row${done ? ' is-done' : ''}`}>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() => toggleIndex(setCompletedSteps, idx)}
                    />
                    <span>
                      <strong>{idx + 1}.</strong> {step}
                    </span>
                  </label>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
