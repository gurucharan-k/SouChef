import { useMemo, useState } from 'react';
import searchIcon from '../assets/icons/search.svg';
import RecipeCard from '../components/RecipeCard';
import type { Recipe, RecipeCategory } from '../data/recipes';

type FilterOption = 'All' | RecipeCategory;
type SortOption = 'featured' | 'quickest' | 'popular';

const CATEGORIES: FilterOption[] = ['All', 'Breakfast', 'Lunch', 'Dinner'];

interface DiscoverProps {
  recipes: Recipe[];
  likedIds: number[];
  onToggleLike: (id: number) => void;
  onOpenRecipe: (recipe: Recipe) => void;
  onOpenShareModal: () => void;
}

/** Responsive Discover screen with live search, category pills, sort controls, and dynamic recipe grid. */
export default function Discover({
  recipes,
  likedIds,
  onToggleLike,
  onOpenRecipe,
  onOpenShareModal,
}: DiscoverProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<FilterOption>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const likedSet = useMemo(() => new Set(likedIds), [likedIds]);

  const filteredRecipes = useMemo(() => {
    const normalize = (text: string) => text.trim().replace(/\s+/g, ' ').toLowerCase();
    const normalized = normalize(query);
    const list = recipes.filter((recipe) => {
      const matchesCategory =
        activeCategory === 'All' || recipe.category === activeCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        normalize(recipe.title).includes(normalized) ||
        normalize(recipe.author).includes(normalized) ||
        normalize(recipe.summary).includes(normalized) ||
        recipe.ingredients.some((ing) => normalize(ing.name).includes(normalized))
      );
    });

    if (sortBy === 'quickest') {
      return [...list].sort((a, b) => a.prepTimeMinutes - b.prepTimeMinutes);
    }
    if (sortBy === 'popular') {
      return [...list].sort((a, b) => {
        const likesA = a.likes + (likedSet.has(a.id) ? 1 : 0);
        const likesB = b.likes + (likedSet.has(b.id) ? 1 : 0);
        return likesB - likesA;
      });
    }
    return list;
  }, [recipes, query, activeCategory, sortBy, likedSet]);

  const handleResetFilters = () => {
    setQuery('');
    setActiveCategory('All');
    setSortBy('featured');
  };

  return (
    <div className="page-container">
      <section className="discover-tools" aria-label="Discover tools">
        <div className="intro-row">
          <div className="intro">
            <h1 className="page-title">Discover</h1>
            <p className="page-subtitle">What’s cooking today?{' '}
              {filteredRecipes.length > 0 && (
                <button className="surprise" type="button" onClick={() => {
                  const index = Math.floor(Math.random() * filteredRecipes.length);
                  onOpenRecipe(filteredRecipes[index]);
                }}>Surprise me</button>
              )}</p>
          </div>
          <button
            type="button"
            className="mobile-share-button"
            onClick={onOpenShareModal}
          >
            + Add
          </button>
        </div>

        <div className="tools-controls">
          <label className="search-box">
            <img src={searchIcon} alt="" width={18} height={18} />
            <input
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dishes, recipes, and cooks"
              aria-label="Search dishes, recipes, and cooks"
            />
          </label>

          <div className="category-filters" role="group" aria-label="Category filters">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`category-pill${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="recipes-section" aria-label="Discover recipes">
        <div className="section-heading">
          <div className="section-heading-left">
            <h2 className="section-title">ON THE MENU</h2>
            {filteredRecipes.length !== recipes.length && (
              <span className="section-meta">
                ({filteredRecipes.length} of {recipes.length})
              </span>
            )}
          </div>

          <label className="sort-control">
            <span className="sr-only">Sort recipes</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort recipes"
            >
              <option value="featured">Featured</option>
              <option value="quickest">Quickest</option>
              <option value="popular">Most liked</option>
            </select>
          </label>
        </div>

        {filteredRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredRecipes.map((recipe) => (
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
            <h3 className="empty-state-title">No matching recipes</h3>
            <p className="empty-state-body">
              Try another dish name, ingredient, cook, or category.
            </p>
            <button
              type="button"
              className="reset-button"
              onClick={handleResetFilters}
            >
              Reset filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
