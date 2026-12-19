import { useEffect, useRef, useState } from 'react';
import type { PantryCategory, PantryItem } from '../data/recipes';
import { expiryStatus, localDate } from '../data/pantry';

const PANTRY_CATEGORIES: PantryCategory[] = [
  'Produce', 'Dry Goods', 'Dairy & Fridge', 'Spices & Oils',
];
const FILTERS = ['All', 'Expiring soon', 'Expired'] as const;

interface PantryPageProps {
  items: PantryItem[];
  onSaveItem: (item: PantryItem) => void;
  onDeleteItem: (id: number) => void;
}

function expiryLabel(date: string | undefined, now: Date) {
  if (!date) return 'No expiry date';
  if (date === localDate(now)) return 'Expires today';
  const day = new Date(date + 'T00:00:00').toLocaleDateString(undefined, { dateStyle: 'medium' });
  const status = expiryStatus(date, now);
  if (status === 'expired') return `Expired ${day}`;
  if (status === 'soon') return `Expires soon · ${day}`;
  return `Expires ${day}`;
}

export default function PantryPage({ items, onSaveItem, onDeleteItem }: PantryPageProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [name, setName] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [category, setCategory] = useState<PantryCategory>('Produce');
  const [filter, setFilter] = useState<typeof FILTERS[number]>('All');
  const nameInput = useRef<HTMLInputElement>(null);

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const timer = window.setTimeout(() => setNow(new Date()), midnight.getTime() - Date.now());
    return () => window.clearTimeout(timer);
  }, [now]);

  const groups = {
    All: items,
    'Expiring soon': items.filter((item) => expiryStatus(item.expiryDate, now) === 'soon'),
    Expired: items.filter((item) => expiryStatus(item.expiryDate, now) === 'expired'),
  };

  const fillForm = (item?: PantryItem) => {
    setEditingId(item?.id ?? null);
    setName(item?.name ?? '');
    setExpiryDate(item?.expiryDate ?? '');
    setCategory(item?.category ?? 'Produce');
    if (item) nameInput.current?.focus();
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    onSaveItem({
      id: editingId ?? Date.now(),
      name: name.trim(),
      category,
      expiryDate: expiryDate || undefined,
    });
    fillForm();
    setFilter('All');
  };

  return (
    <div className="page-container">
      <section className="discover-tools">
        <div className="intro">
          <h1 className="page-title">Pantry</h1>
          <p className="page-subtitle">See what you have and what expires in the next three days.</p>
        </div>

        <form className="editorial-card form-panel" onSubmit={handleSubmit}>
          <div className="form-row-three">
            <label className="form-field">
              <span>Ingredient</span>
              <input
                ref={nameInput}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arborio rice"
                required
                pattern=".*\S.*"
              />
            </label>
            <label className="form-field">
              <span>Expiry date (optional)</span>
              <input type="date" value={expiryDate} max="9999-12-31"
                onChange={(e) => setExpiryDate(e.target.value)} />
            </label>
            <label className="form-field">
              <span>Section</span>
              <select value={category} onChange={(e) => setCategory(e.target.value as PantryCategory)}>
                {PANTRY_CATEGORIES.map((cat) => <option key={cat}>{cat}</option>)}
              </select>
            </label>
          </div>
          <div className="form-actions-between">
            {editingId !== null && (
              <button type="button" className="subtle-link-btn" onClick={() => fillForm()}>
                Cancel edit
              </button>
            )}
            <button type="submit" className="primary-btn">
              {editingId === null ? 'Add to pantry' : 'Save changes'}
            </button>
          </div>
        </form>

        <div className="category-filters" role="group" aria-label="Pantry filter">
          {FILTERS.map((label) => (
            <button
              key={label}
              type="button"
              className={`category-pill${filter === label ? ' is-active' : ''}`}
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >
              {label} ({groups[label].length})
            </button>
          ))}
        </div>
      </section>

      <section className="recipes-section">
        <div className="pantry-list">
          {groups[filter].map((item) => (
            <div key={item.id} className="editorial-card pantry-row">
              <div className="pantry-info">
                <span className="pantry-name">{item.name}</span>
                <span className="pantry-meta">
                  {item.category} · {expiryLabel(item.expiryDate, now)}
                </span>
              </div>
              <div className="pantry-actions">
                <button type="button" className="category-pill"
                  aria-label={`Edit ${item.name}`} onClick={() => fillForm(item)}>
                  Edit
                </button>
                <button type="button" className="subtle-link-btn"
                  aria-label={`Remove ${item.name}`}
                  onClick={() => {
                    if (editingId === item.id) fillForm();
                    onDeleteItem(item.id);
                  }}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        {groups[filter].length === 0 && (
          <div className="empty-state">
            <h3 className="empty-state-title">
              {items.length === 0 ? 'Your pantry is empty' : 'No ingredients match this filter'}
            </h3>
            <p className="empty-state-body">Add an ingredient above or change the filter.</p>
          </div>
        )}
      </section>
    </div>
  );
}
