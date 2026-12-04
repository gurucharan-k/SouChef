import userRoundHeaderIcon from '../assets/icons/user-round-header.svg';
import type { NavTab } from './BottomNav';

interface HeaderProps {
  activeTab: NavTab;
  savedCount: number;
  onSelectTab: (tab: NavTab) => void;
  onOpenShareModal: () => void;
}

const DESKTOP_TABS: { id: Exclude<NavTab, 'profile'>; label: string }[] = [
  { id: 'discover', label: 'Discover' },
  { id: 'recipes', label: 'Recipes' },
  { id: 'diary', label: 'Cooking Diary' },
  { id: 'pantry', label: 'Pantry' },
];

/** Responsive top header: compact mobile bar matching Figma, expanding with inline nav on tablet/desktop. */
export function Header({
  activeTab,
  savedCount,
  onSelectTab,
  onOpenShareModal,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <button
          type="button"
          className="wordmark-button"
          onClick={() => onSelectTab('discover')}
        >
          <span className="wordmark">SouChef</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary">
          {DESKTOP_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                className={`desktop-nav-item${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(tab.id)}
              >
                <span>{tab.label}</span>
                {tab.id === 'recipes' && savedCount > 0 && (
                  <span className="nav-count">{savedCount}</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="share-recipe-button"
            onClick={onOpenShareModal}
          >
            + Share recipe
          </button>

          <button
            type="button"
            className="profile-button"
            aria-label="Open profile"
            aria-pressed={activeTab === 'profile'}
            onClick={() => onSelectTab('profile')}
          >
            <img
              src={userRoundHeaderIcon}
              alt=""
              width={20}
              height={20}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
