import archiveIcon from '../assets/icons/archive.svg';
import bookOpenIcon from '../assets/icons/book-open.svg';
import compassIcon from '../assets/icons/compass.svg';
import notebookPenIcon from '../assets/icons/notebook-pen.svg';
import userRoundNavIcon from '../assets/icons/user-round-nav.svg';

export type NavTab = 'discover' | 'recipes' | 'diary' | 'pantry' | 'profile';

interface NavItemConfig {
  id: NavTab;
  label: string;
  icon: string;
  defaultDarkIcon?: boolean;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'discover', label: 'Discover', icon: compassIcon, defaultDarkIcon: true },
  { id: 'recipes', label: 'Recipes', icon: bookOpenIcon },
  { id: 'diary', label: 'Cooking Diary', icon: notebookPenIcon },
  { id: 'pantry', label: 'Pantry', icon: archiveIcon },
  { id: 'profile', label: 'Profile', icon: userRoundNavIcon },
];

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

/** Persistent bottom navigation bar with five editorial sections. */
export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {NAV_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        let iconClass = '';
        if (isActive && !item.defaultDarkIcon) {
          iconClass = 'nav-icon-active-tint';
        } else if (!isActive && item.defaultDarkIcon) {
          iconClass = 'nav-icon-inactive';
        }

        return (
          <button
            key={item.id}
            type="button"
            className={`nav-item${isActive ? ' is-active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onSelectTab(item.id)}
          >
            <img
              src={item.icon}
              alt=""
              width={22}
              height={22}
              className={iconClass || undefined}
            />
            <span className="nav-label">{item.label}</span>
            <span className="nav-dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
