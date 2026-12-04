import { useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import type { Recipe } from '../data/recipes';

interface RecipesPageProps {
  recipes: Recipe[];
  likedIds: number[];
  onToggleLike: (id: number) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onBackToDiscover: () => void;
  onOpenShareModal: () => void;
}

/** Collection page for saved recipes and user-published dishes. */
export default function RecipesPage({
  recipes,
  likedIds,
  onToggleLike,
  onOpenRecipe,
  onBackToDiscover,
  onOpenShareModal,
}: RecipesPageProps) {
  const [view, setView] = useState<'saved' | 'shared'>('saved');

  const likedSet = new Set(likedIds);
  const savedRecipes = recipes.filter((r) => likedSet.has(r.id));
  const sharedRecipes = recipes.filter((r) => r.isUserCreated);
  const visible = view === 'saved' ? savedRecipes : sharedRecipes;

  return (
    <div className="page-container">
      <section className="discover-tools">
        <div className="intro-row">
          <div className="intro">
            <h1 className="page-title">Recipes</h1>
            <p className="page-subtitle">
              Your saved favorites and dishes shared from your kitchen.
            </p>
          </div>
          <button type="button" className="mobile-share-button" onClick={onOpenShareModal}>
            + Share
          </button>
        </div>

        <div className="category-filters" role="group" aria-label="Recipe collection views">
          <button
            type="button"
            className={`category-pill${view === 'saved' ? ' is-active' : ''}`}
            onClick={() => setView('saved')}
          >
            Saved ({savedRecipes.length})
          </button>
          <button
            type="button"
            className={`category-pill${view === 'shared' ? ' is-active' : ''}`}
            onClick={() => setView('shared')}
          >
            Shared by you ({sharedRecipes.length})
          </button>
        </div>
      </section>

      <section className="recipes-section">
        {visible.length > 0 ? (
          <div className="recipe-grid">
            {visible.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                isLiked={likedSet.has(recipe.id)}
                onToggleLike={onToggleLike}
                onOpenRecipe={onOpenRecipe}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="empty-state-title">
              {view === 'saved' ? 'No saved recipes yet' : 'No shared recipes yet'}
            </h3>
            <p className="empty-state-body">
              {view === 'saved'
                ? 'Tap the heart on any dish in Discover to save it here.'
                : 'Publish a dish from your kitchen to see it in your collection.'}
            </p>
            <button
              type="button"
              className="reset-button"
              onClick={view === 'saved' ? onBackToDiscover : onOpenShareModal}
            >
              {view === 'saved' ? 'Browse Discover' : '+ Share a recipe'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
