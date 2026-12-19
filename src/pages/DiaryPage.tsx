import { useState } from 'react';
import { localDate } from '../data/pantry';
import type { DiaryEntry } from '../data/recipes';

interface DiaryPageProps {
  entries: DiaryEntry[];
  onAddEntry: (entry: Omit<DiaryEntry, 'id'>) => void;
  onDeleteEntry: (id: number) => void;
}

/** Dynamic cooking journal for logging tasting notes and adjustments. */
export default function DiaryPage({
  entries,
  onAddEntry,
  onDeleteEntry,
}: DiaryPageProps) {
  const [dish, setDish] = useState('');
  const [date, setDate] = useState(() => localDate());
  const [rating, setRating] = useState(5);
  const [notes, setNotes] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanDish = dish.trim();
    const cleanNotes = notes.trim();
    if (!cleanDish || !cleanNotes) {
      return;
    }
    onAddEntry({ dish: cleanDish, date, rating, notes: cleanNotes });
    setDish('');
    setNotes('');
    setRating(5);
  };

  return (
    <div className="page-container">
      <section className="discover-tools">
        <div className="intro">
          <h1 className="page-title">Cooking Diary</h1>
          <p className="page-subtitle">
            Notes, timing tweaks, and memories from what you cooked.
          </p>
        </div>

        <form className="editorial-card form-panel" onSubmit={handleSubmit}>
          <div className="form-row-three">
            <label className="form-field form-span-2">
              <span>What did you cook?</span>
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="e.g. Brown butter gnocchi"
                required
              />
            </label>

            <label className="form-field">
              <span>Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>
          </div>

          <div className="form-row-grid">
            <label className="form-field">
              <span>Kitchen rating</span>
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value={5}>5 / 5 — Make again soon</option>
                <option value={4}>4 / 5 — Very good</option>
                <option value={3}>3 / 5 — Needs tweaking</option>
                <option value={2}>2 / 5 — Fair</option>
                <option value={1}>1 / 5 — Skip next time</option>
              </select>
            </label>

            <label className="form-field">
              <span>Tasting &amp; prep notes</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What worked or what you would change"
                required
              />
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Log entry
            </button>
          </div>
        </form>
      </section>

      <section className="recipes-section">
        <div className="section-heading">
          <h2 className="section-title">RECENT ENTRIES</h2>
          <span className="section-meta">{entries.length} logged</span>
        </div>

        {entries.length > 0 ? (
          <div className="diary-list">
            {entries.map((entry) => (
              <article key={entry.id} className="editorial-card diary-entry">
                <div className="diary-entry-header">
                  <div>
                    <h3 className="diary-dish">{entry.dish}</h3>
                    <p className="diary-meta">
                      {entry.date} · {entry.rating}/5
                    </p>
                  </div>
                  <button
                    type="button"
                    className="subtle-link-btn"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label={`Delete diary entry for ${entry.dish}`}
                  >
                    Remove
                  </button>
                </div>
                <p className="diary-notes">{entry.notes}</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3 className="empty-state-title">No entries yet</h3>
            <p className="empty-state-body">
              Record your first kitchen experiment above.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
