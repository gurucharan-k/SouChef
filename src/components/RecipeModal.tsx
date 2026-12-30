import { useEffect, useRef, useState } from 'react';
import { formatIngredient, MAX_SERVINGS } from '../data/ingredients';
import { localDate } from '../data/pantry';
import type { DiaryEntry, PantryItem, Recipe } from '../data/recipes';
import { DishCover } from './DishCover';
import { KitchenTimer } from './KitchenTimer';
import { LikeButton } from './LikeButton';

interface RecipeModalProps {
  recipe: Recipe;
  isLiked: boolean;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onToggleLike: (id: number) => void;
  onLog: (entry: Omit<DiaryEntry, 'id'>) => void;
  pantry: PantryItem[];
  history: DiaryEntry[];
  onClose: () => void;
}

// Match whole pantry names inside descriptions such as "garlic, thinly sliced".
function words(name: string) {
  return name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function RecipeModal({
  recipe, isLiked, isSaved, onToggleSave, onToggleLike, pantry, history, onLog, onClose,
}: RecipeModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [servings, setServings] = useState(recipe.servings);
  const [checked, setChecked] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [step, setStep] = useState<number | null>(null);
  const [logging, setLogging] = useState(false);
  const [logged, setLogged] = useState(false);
  const [note, setNote] = useState('');
  const [rating, setRating] = useState(5);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  const title = recipe.title.replace(/\s+/g, ' ');
  const last = history.toSorted((a, b) => b.date.localeCompare(a.date))[0];
  const today = localDate();
  const names = pantry.filter((item) => !item.expiryDate || item.expiryDate >= today)
    .map((item) => words(item.name)).filter(Boolean);
  const matches = recipe.ingredients.map((item) =>
    names.some((name) => (' ' + words(item.name) + ' ').includes(' ' + name + ' ')),
  );
  const toggle = (ids: number[], i: number) =>
    ids.includes(i) ? ids.filter((id) => id !== i) : [...ids, i];

  function switchView(index: number | null) {
    setStep(index);
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  return (
    <dialog className="recipe-dialog" ref={dialog} aria-labelledby="recipe-modal-title"
      onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="modal-sheet modal-sheet-wide">
        <div className="kitchen-line recipe-actions">
          <LikeButton recipe={recipe} liked={isLiked} onToggle={onToggleLike} />
          <button type="button" className={`modal-action-pill${isSaved ? ' is-active' : ''}`}
            aria-pressed={isSaved} onClick={() => onToggleSave(recipe.id)}>
            {isSaved && <span aria-hidden="true">✓ </span>}{isSaved ? 'Saved' : 'Save'}
          </button>
          <button className="modal-close" onClick={onClose}>Close</button>
        </div>
        {step === null && !recipe.isUserCreated && <DishCover recipe={recipe} />}
        <div>
          <h2 id="recipe-modal-title" className="modal-title">{title}</h2>
          <p className="modal-meta">
            By {recipe.author} · {recipe.category} · {recipe.prepTimeMinutes} min ·{' '}
            {recipe.likes + Number(isLiked)} likes
          </p>
        </div>

        {step === null ? (
          <>
            {recipe.summary && <p className="modal-summary">{recipe.summary}</p>}
            {last && (
              <div className="kitchen-note">
                <h3 className="modal-subheading">Last cooked · {last.date} · {last.rating}/5</h3>
                {last.notes}
              </div>
            )}
            <div className="kitchen-line">
              <button className="primary-btn" onClick={() => {
                const next = recipe.steps.findIndex((_, index) => !done.includes(index));
                switchView(next === -1 ? 0 : next);
              }}>Start cooking</button>
              <span className="section-meta">{done.length} of {recipe.steps.length} steps done</span>
            </div>
            <div className="servings-bar">
              <span className="modal-subheading">Servings</span>
              <div className="servings-controls">
                <button className="stepper-btn" aria-label="Decrease servings" disabled={servings <= 1}
                  onClick={() => setServings(servings - 1)}>−</button>
                <span className="servings-value">{servings}</span>
                <button className="stepper-btn" aria-label="Increase servings" disabled={servings >= MAX_SERVINGS}
                  onClick={() => setServings(servings + 1)}>+</button>
              </div>
            </div>
            <div>
              <h3 className="modal-subheading">Ingredients · {checked.length}/{recipe.ingredients.length}</h3>
              {pantry.length > 0 && <p className="pantry-hint">
                {matches.filter(Boolean).length} possible pantry matches · Check amounts before cooking
              </p>}
              <ul className="checklist">
                {recipe.ingredients.map((item, i) => (
                  <li key={i}>
                    <label className={`checklist-row${checked.includes(i) ? ' is-done' : ''}`}>
                      <input type="checkbox" checked={checked.includes(i)}
                        onChange={() => setChecked(toggle(checked, i))} />
                      <span>{formatIngredient(item, servings / recipe.servings)}</span>
                      {matches[i] && <small className="match">In pantry</small>}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="modal-subheading">Steps</h3>
              <ol className="checklist">
                {recipe.steps.map((text, i) => (
                  <li key={i}>
                    <label className={`checklist-row${done.includes(i) ? ' is-done' : ''}`}>
                      <input type="checkbox" checked={done.includes(i)}
                        onChange={() => setDone(toggle(done, i))} />
                      <span><strong>{i + 1}.</strong> {text}</span>
                    </label>
                  </li>
                ))}
              </ol>
            </div>
          </>
        ) : (
          <section className="cook-step">
            <div className="kitchen-line">
              <span>Step {step + 1} of {recipe.steps.length}</span>
              <button className="subtle-link-btn" onClick={() => switchView(null)}>View recipe</button>
            </div>
            <progress value={step + 1} max={recipe.steps.length} aria-label="Current step" />
            <p aria-live="polite">{recipe.steps[step]}</p>
            <div className="kitchen-line">
              <button className="category-pill" onClick={() => switchView(step ? step - 1 : null)}>
                {step ? 'Back' : 'Ingredients'}
              </button>
              <button className="primary-btn" onClick={() => {
                if (!done.includes(step)) setDone([...done, step]);
                switchView(step + 1 < recipe.steps.length ? step + 1 : null);
              }}>{step === recipe.steps.length - 1 ? 'Finish steps' : 'Next step →'}</button>
            </div>
          </section>
        )}

        <div hidden={step === null}><KitchenTimer instruction={step === null ? undefined : recipe.steps[step]} /></div>
        {step === null && (
          logging ? (
            <form className="editor-form kitchen-note" onSubmit={(event) => {
              event.preventDefault();
              if (!note.trim()) return;
              onLog({ dish: title, recipeId: recipe.id, notes: note.trim(), date: localDate(), rating });
              setLogged(true);
              setLogging(false);
              setNote('');
            }}>
              <label className="form-field">How did it turn out?
                <textarea required value={note} onChange={(e) => setNote(e.target.value)}
                  placeholder="What would you change next time?" />
              </label>
              <label className="form-field">Your rating
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                  {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} / 5</option>)}
                </select>
              </label>
              <div className="kitchen-line">
                <button type="button" className="subtle-link-btn" onClick={() => setLogging(false)}>Cancel</button>
                <button className="primary-btn" disabled={!note.trim()}>Save diary entry</button>
              </div>
            </form>
          ) : logged ? <p role="status">Added to your Cooking Diary.</p> : (
            <button className="category-pill" onClick={() => setLogging(true)}>Log this dish</button>
          )
        )}
      </div>
    </dialog>
  );
}
