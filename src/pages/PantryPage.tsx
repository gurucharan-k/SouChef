import { useMemo, useState } from 'react';
import type { PantryCategory, PantryItem } from '../data/recipes';

type StockFilter = 'all' | 'inStock' | 'restock';

const PANTRY_CATEGORIES: PantryCategory[] = [
  'Produce',
  'Dry Goods',
  'Dairy & Fridge',
  'Spices & Oils',
];

interface PantryPageProps {
  items: PantryItem[];
  onAddItem: (item: Omit<PantryItem, 'id'>) => void;
  onToggleStock: (id: number) => void;
  onDeleteItem: (id: number) => void;
}

/** Interactive pantry inventory tracker with stock status toggling and filtering. */
export default function PantryPage({
  items,
  onAddItem,
  onToggleStock,
  onDeleteItem,
}: PantryPageProps) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState<PantryCategory>('Produce');
  const [filter, setFilter] = useState<StockFilter>('all');

  const visibleItems = useMemo(() => {
    if (filter === 'inStock') {
      return items.filter((i) => i.inStock);
    }
    if (filter === 'restock') {
      return items.filter((i) => !i.inStock);
    }
    return items;
  }, [items, filter]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) {
      return;
    }
    onAddItem({
      name: cleanName,
      quantity: quantity.trim() || '1 unit',
      category,
      inStock: true,
    });
    setName('');
    setQuantity('');
  };

  const restockCount = items.filter((i) => !i.inStock).length;

  return (
    <div className="page-container">
      <section className="discover-tools">
        <div className="intro">
          <h1 className="page-title">Pantry</h1>
          <p className="page-subtitle">
            Track what is stocked and what needs a market run.
          </p>
        </div>

        <form className="editorial-card form-panel" onSubmit={handleSubmit}>
          <div className="form-row-three">
            <label className="form-field">
              <span>Ingredient</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arborio rice"
                required
              />
            </label>

            <label className="form-field">
              <span>Quantity</span>
              <input
                type="text"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="e.g. 500 g"
              />
            </label>

            <label className="form-field">
              <span>Section</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PantryCategory)}
              >
                {PANTRY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Add to pantry
            </button>
          </div>
        </form>

        <div className="category-filters" role="group" aria-label="Pantry filter">
          <button
            type="button"
            className={`category-pill${filter === 'all' ? ' is-active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({items.length})
          </button>
          <button
            type="button"
            className={`category-pill${filter === 'inStock' ? ' is-active' : ''}`}
            onClick={() => setFilter('inStock')}
          >
            On hand ({items.length - restockCount})
          </button>
          <button
            type="button"
            className={`category-pill${filter === 'restock' ? ' is-active' : ''}`}
            onClick={() => setFilter('restock')}
          >
            Need to buy ({restockCount})
          </button>
        </div>
      </section>

      <section className="recipes-section">
        {visibleItems.length > 0 ? (
          <div className="pantry-list">
            {visibleItems.map((item) => (
              <div key={item.id} className="editorial-card pantry-row">
                <div className="pantry-info">
                  <span className="pantry-name">{item.name}</span>
                  <span className="pantry-meta">
                    {item.quantity} · {item.category}
                  </span>
                </div>

                <div className="pantry-actions">
                  <button
                    type="button"
                    className={`category-pill${item.inStock ? ' is-active' : ''}`}
                    onClick={() => onToggleStock(item.id)}
                  >
                    {item.inStock ? 'On hand' : 'Restock'}
                  </button>
                  <button
                    type="button"
                    className="subtle-link-btn"
                    onClick={() => onDeleteItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="empty-state-title">Nothing in this view</h3>
            <p className="empty-state-body">
              Add pantry items above or switch the stock filter.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
