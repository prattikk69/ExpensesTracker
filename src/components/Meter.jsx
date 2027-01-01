import { LEVEL_COLOR } from "../utils/money";

export function Bar({ value, max, color = "var(--color-primary)", label }) {
  const percent = max ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100} className="h-2.5 overflow-hidden rounded-full bg-(--color-chip)">
      <div className="bar-grow h-full rounded-full transition-[width] duration-700" style={{ width: `${percent}%`, background: color }} />
    </div>
  );
}

export function Ring({ spent, limit, state }) {
  const percent = limit ? (spent * 100) / limit : 0;
  const length = 2 * Math.PI * 52;
  return (
    <div className="relative mx-auto size-48">
      <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="11" stroke="var(--color-chip)" />
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="11" strokeLinecap="round" stroke={LEVEL_COLOR[state]}
          strokeDasharray={length} strokeDashoffset={length * (1 - Math.min(percent, 100) / 100)}
          className="transition-all duration-1000 ease-out" opacity={percent ? 1 : 0} />
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <p className="heading text-4xl font-bold">{limit ? `${Math.floor(percent)}%` : "—"}</p>
        <p className="text-xs text-(--color-text-secondary)">{limit ? "of budget used" : "no limit set"}</p>
      </div>
    </div>
  );
}
