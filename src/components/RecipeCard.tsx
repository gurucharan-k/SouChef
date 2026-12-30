import { DishCover } from './DishCover';
import { LikeButton } from './LikeButton';
import type { Recipe } from '../data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

export default function RecipeCard({
  recipe,
  isLiked,
  onToggleLike,
  onOpenRecipe,
}: RecipeCardProps) {
  const readableTitle = recipe.title.replace(/\n/g, ' ');

  return (
    <article className="recipe-card">
      <button
        type="button"
        className="recipe-card-trigger"
        onClick={() => onOpenRecipe(recipe)}
        aria-label={`View recipe ${readableTitle}`}
      >
        <DishCover recipe={recipe} />
        <span className="dish-meta">{recipe.category} · {recipe.prepTimeMinutes} min</span>
        <h3 className="recipe-title">{readableTitle}</h3>
      </button>

      <div className="recipe-footer">
        <span className="recipe-author">{recipe.author}</span>
        <LikeButton recipe={recipe} liked={isLiked} onToggle={onToggleLike} />
      </div>
    </article>
  );
}
