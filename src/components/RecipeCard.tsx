import heartIcon from '../assets/icons/heart.svg';
import imageIcon from '../assets/icons/image.svg';
import type { Recipe } from '../data/recipes';

interface RecipeCardProps {
  recipe: Recipe;
  isLiked: boolean;
  onToggleLike: (id: number) => void;
  onOpenRecipe: (recipe: Recipe) => void;
}

/** Community recipe card with editorial image placeholder, serif title, author, and like button. */
export default function RecipeCard({
  recipe,
  isLiked,
  onToggleLike,
  onOpenRecipe,
}: RecipeCardProps) {
  const readableTitle = recipe.title.replace(/\n/g, ' ');
  const displayLikes = recipe.likes + (isLiked ? 1 : 0);

  return (
    <article className="recipe-card">
      <button
        type="button"
        className="recipe-card-trigger"
        onClick={() => onOpenRecipe(recipe)}
        aria-label={`View recipe ${readableTitle}`}
      >
        <div className="recipe-image-placeholder">
          <img src={imageIcon} alt="" width={28} height={28} />
          <span className="recipe-image-label">Recipe photo</span>
        </div>
        <h3 className="recipe-title">{recipe.title}</h3>
      </button>

      <div className="recipe-footer">
        <span className="recipe-author">{recipe.author}</span>
        <button
          type="button"
          className={`like-button${isLiked ? ' is-liked' : ''}`}
          aria-pressed={isLiked}
          aria-label={
            isLiked
              ? `Unlike ${readableTitle} (${displayLikes} likes)`
              : `Like ${readableTitle} (${displayLikes} likes)`
          }
          title={`${displayLikes} likes`}
          onClick={() => onToggleLike(recipe.id)}
        >
          <img
            src={heartIcon}
            alt=""
            width={16}
            height={16}
            className="like-icon"
          />
        </button>
      </div>
    </article>
  );
}
