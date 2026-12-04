import { useState } from 'react';
import type { CookProfile } from '../data/recipes';

interface ProfilePageProps {
  profile: CookProfile;
  savedCount: number;
  sharedCount: number;
  diaryCount: number;
  pantryCount: number;
  onUpdateProfile: (profile: CookProfile) => void;
  onResetDemoData: () => void;
}

/** Editable home cook profile with live activity summary. */
export default function ProfilePage({
  profile,
  savedCount,
  sharedCount,
  diaryCount,
  pantryCount,
  onUpdateProfile,
  onResetDemoData,
}: ProfilePageProps) {
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [kitchenFocus, setKitchenFocus] = useState(profile.kitchenFocus);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onUpdateProfile({
      name: name.trim() || 'Home Cook',
      bio: bio.trim(),
      kitchenFocus: kitchenFocus.trim(),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="page-container">
      <section className="discover-tools">
        <div className="intro">
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">
            Your kitchen identity, saved counts, and local preferences.
          </p>
        </div>

        <div className="stats-grid">
          <div className="editorial-card stat-box">
            <span className="stat-value">{savedCount}</span>
            <span className="stat-label">Saved recipes</span>
          </div>
          <div className="editorial-card stat-box">
            <span className="stat-value">{sharedCount}</span>
            <span className="stat-label">Shared dishes</span>
          </div>
          <div className="editorial-card stat-box">
            <span className="stat-value">{diaryCount}</span>
            <span className="stat-label">Diary notes</span>
          </div>
          <div className="editorial-card stat-box">
            <span className="stat-value">{pantryCount}</span>
            <span className="stat-label">Pantry items</span>
          </div>
        </div>
      </section>

      <section className="recipes-section">
        <form className="editorial-card form-panel" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Cook name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>

          <label className="form-field">
            <span>About your kitchen</span>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
          </label>

          <label className="form-field">
            <span>Current cooking focus</span>
            <input
              type="text"
              value={kitchenFocus}
              onChange={(e) => setKitchenFocus(e.target.value)}
            />
          </label>

          <div className="form-actions-between">
            <button
              type="button"
              className="subtle-link-btn"
              onClick={onResetDemoData}
            >
              Reset sample data
            </button>
            <button type="submit" className="primary-btn">
              {savedNotice ? 'Saved' : 'Save profile'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
