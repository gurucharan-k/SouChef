import type { Recipe } from '../data/recipes';

interface Props {
  recipe: Recipe;
  liked: boolean;
  onToggle: (id: number) => void;
}

export function LikeButton({ recipe, liked, onToggle }: Props) {
  const count = recipe.likes + Number(liked);
  const title = recipe.title.replace(/\s+/g, ' ');

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    onToggle(recipe.id);
    // Animate the tap only. Restoring old likes on a reload should stay quiet.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const button = event.currentTarget;
    button.querySelector('svg')?.animate(
      { transform: liked
        ? ['scale(1)', 'scale(.76)', 'scale(1)']
        : ['scale(1)', 'scale(.78)', 'scale(1.42) rotate(-8deg)', 'scale(.95)', 'scale(1)'] },
      { duration: liked ? 210 : 390, easing: 'ease-out' },
    );
    button.querySelector('span')?.animate(
      { transform: [`translateY(${liked ? -5 : 5}px)`, 'translateY(0)'], opacity: [0.3, 1] },
      { duration: 220, easing: 'ease-out' },
    );
  }

  return (
    <button type="button" className="like-button" aria-pressed={liked}
      aria-label={`${liked ? 'Unlike' : 'Like'} ${title} (${count} likes)`} onClick={toggle}>
      <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"
        stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"
        fill={liked ? 'currentColor' : 'none'}>
        <path d="M12 21 3.6 12.7C-2.1 6.9 6.3-1 12 5.5 17.7-1 26.1 6.9 20.4 12.7Z" />
      </svg>
      <span>{count}</span>
    </button>
  );
}
