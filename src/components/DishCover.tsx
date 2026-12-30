import type { Recipe } from '../data/recipes';

export function DishCover({ recipe }: { recipe: Recipe }) {
  // The eight demo photographs share a 4 x 2 sheet, in recipe ID order.
  const index = recipe.id - 1;
  const photo = !recipe.isUserCreated && index >= 0 && index < 8;
  return (
    <div className="dish-cover" aria-hidden="true">
      {photo ? (
        <span className="dish-photo" style={{
          backgroundPosition: `${(index % 4) * 100 / 3}% ${Math.floor(index / 4) * 100}%`,
        }} />
      ) : (
        <span className="dish-monogram">{recipe.title.trim()[0]?.toUpperCase()}</span>
      )}
    </div>
  );
}
