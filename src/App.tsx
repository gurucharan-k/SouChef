import { useState } from 'react';
import { AddRecipeModal } from './components/AddRecipeModal';
import { BottomNav, type NavTab } from './components/BottomNav';
import { Header } from './components/Header';
import { RecipeModal } from './components/RecipeModal';
import {
  DEFAULT_DIARY_ENTRIES,
  DEFAULT_PANTRY_ITEMS,
  DEFAULT_PROFILE,
  DEFAULT_RECIPES,
  type CookProfile,
  type DiaryEntry,
  type PantryItem,
  type Recipe,
} from './data/recipes';
import { useLocalStorage } from './hooks/useLocalStorage';
import DiaryPage from './pages/DiaryPage';
import Discover from './pages/Discover';
import PantryPage from './pages/PantryPage';
import ProfilePage from './pages/ProfilePage';
import RecipesPage from './pages/RecipesPage';
import './styles/base.css';

function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('discover');
  const [recipes, setRecipes] = useLocalStorage<Recipe[]>('souchef_recipes_v1', DEFAULT_RECIPES);
  const [likedIds, setLikedIds] = useLocalStorage<number[]>('souchef_likes_v1', []);
  const [diaryEntries, setDiaryEntries] = useLocalStorage<DiaryEntry[]>(
    'souchef_diary_v1',
    DEFAULT_DIARY_ENTRIES,
  );
  const [pantryItems, setPantryItems] = useLocalStorage<PantryItem[]>(
    'souchef_pantry_v1',
    DEFAULT_PANTRY_ITEMS,
  );
  const [profile, setProfile] = useLocalStorage<CookProfile>(
    'souchef_profile_v1',
    DEFAULT_PROFILE,
  );

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const handleToggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddRecipe = (newRecipe: Omit<Recipe, 'id' | 'likes' | 'isUserCreated'>) => {
    const created: Recipe = {
      ...newRecipe,
      id: Date.now(),
      likes: 0,
      isUserCreated: true,
    };
    setRecipes((prev) => [created, ...prev]);
    setActiveTab('discover');
  };

  const handleAddDiaryEntry = (entry: Omit<DiaryEntry, 'id'>) => {
    setDiaryEntries((prev) => [{ ...entry, id: Date.now() }, ...prev]);
  };

  const handleDeleteDiaryEntry = (id: number) => {
    setDiaryEntries((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleAddPantryItem = (item: Omit<PantryItem, 'id'>) => {
    setPantryItems((prev) => [{ ...item, id: Date.now() }, ...prev]);
  };

  const handleTogglePantryStock = (id: number) => {
    setPantryItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inStock: !item.inStock } : item,
      ),
    );
  };

  const handleDeletePantryItem = (id: number) => {
    setPantryItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDemoData = () => {
    setRecipes(DEFAULT_RECIPES);
    setLikedIds([]);
    setDiaryEntries(DEFAULT_DIARY_ENTRIES);
    setPantryItems(DEFAULT_PANTRY_ITEMS);
    setProfile(DEFAULT_PROFILE);
  };

  const sharedCount = recipes.filter((r) => r.isUserCreated).length;

  return (
    <div className="app-shell">
      <Header
        activeTab={activeTab}
        savedCount={likedIds.length}
        onSelectTab={setActiveTab}
        onOpenShareModal={() => setIsShareOpen(true)}
      />

      <main className="app-main">
        {activeTab === 'discover' && (
          <Discover
            recipes={recipes}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onOpenRecipe={setSelectedRecipe}
            onOpenShareModal={() => setIsShareOpen(true)}
          />
        )}

        {activeTab === 'recipes' && (
          <RecipesPage
            recipes={recipes}
            likedIds={likedIds}
            onToggleLike={handleToggleLike}
            onOpenRecipe={setSelectedRecipe}
            onBackToDiscover={() => setActiveTab('discover')}
            onOpenShareModal={() => setIsShareOpen(true)}
          />
        )}

        {activeTab === 'diary' && (
          <DiaryPage
            entries={diaryEntries}
            onAddEntry={handleAddDiaryEntry}
            onDeleteEntry={handleDeleteDiaryEntry}
          />
        )}

        {activeTab === 'pantry' && (
          <PantryPage
            items={pantryItems}
            onAddItem={handleAddPantryItem}
            onToggleStock={handleTogglePantryStock}
            onDeleteItem={handleDeletePantryItem}
          />
        )}

        {activeTab === 'profile' && (
          <ProfilePage
            profile={profile}
            savedCount={likedIds.length}
            sharedCount={sharedCount}
            diaryCount={diaryEntries.length}
            pantryCount={pantryItems.length}
            onUpdateProfile={setProfile}
            onResetDemoData={handleResetDemoData}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {selectedRecipe && (
        <RecipeModal
          key={selectedRecipe.id}
          recipe={selectedRecipe}
          isLiked={likedIds.includes(selectedRecipe.id)}
          onToggleLike={handleToggleLike}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {isShareOpen && (
        <AddRecipeModal
          isOpen={isShareOpen}
          defaultAuthor={profile.name}
          onClose={() => setIsShareOpen(false)}
          onAddRecipe={handleAddRecipe}
        />
      )}
    </div>
  );
}

export default App;
