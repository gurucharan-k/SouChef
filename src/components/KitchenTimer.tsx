import { useEffect, useState } from 'react';

export function KitchenTimer({ instruction }: { instruction?: string }) {
  const minutes = Number(instruction?.match(/\b(\d{1,3})\s*(?:min|minutes?)\b/i)?.[1]);
  const [seconds, setSeconds] = useState(300);
  const [end, setEnd] = useState<number | null>(null);

  useEffect(() => {
    if (end === null) return;
    const timer = window.setInterval(() => {
      // Compare against a deadline so a background tab doesn't slow the timer.
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(left);
      if (!left) setEnd(null);
    }, 250);
    return () => window.clearInterval(timer);
  }, [end]);

  const running = end !== null;
  const digits = (n: number) => String(n).padStart(2, '0');
  return (
    <div className="kitchen-timer">
      {minutes > 0 && !running && (
        <button className="category-pill" onClick={() => setSeconds(minutes * 60)}>
          Use {minutes} min from this step
        </button>
      )}
      <div className="kitchen-line">
        <strong role="timer">{digits(Math.floor(seconds / 60))}:{digits(seconds % 60)}</strong>
        <button className="category-pill" disabled={running || seconds < 60}
          onClick={() => setSeconds(seconds - 60)}>−1 min</button>
        <button className="category-pill" onClick={() => {
          setSeconds(seconds + 60);
          if (end !== null) setEnd(end + 60000);
        }}>+1 min</button>
      </div>
      <div className="kitchen-line">
        <button className="category-pill" disabled={!seconds} onClick={() =>
          setEnd(running ? null : Date.now() + seconds * 1000)
        }>{running ? 'Pause timer' : 'Start timer'}</button>
        <button className="subtle-link-btn" onClick={() => {
          setEnd(null);
          setSeconds(300);
        }}>Reset timer</button>
      </div>
      <small role="status">{seconds ? 'Keep this recipe open for the timer.' : 'Time’s up!'}</small>
    </div>
  );
}
