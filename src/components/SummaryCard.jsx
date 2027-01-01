import FormattedAmount from "./NumberFormatter";

export default function SummaryCard({ label, total, count, today, topCategory }) {
  return (
    <section className="card lift @container p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs text-(--color-text-secondary)">{label}</p>
        <span className="whitespace-nowrap rounded-full bg-(--color-chip) px-2.5 py-1 text-xs font-semibold text-(--color-primary)">
          {count} {count === 1 ? "entry" : "entries"}
        </span>
      </div>
      <p key={total} className="pop-in heading text-[clamp(1.75rem,12cqw,2.75rem)] font-bold">
        <FormattedAmount amount={total} />
      </p>
      <hr className="my-4 border-(--color-border)" />
      <div className="grid grid-cols-2 gap-3">
        <div>
          <p className="text-xs text-(--color-text-secondary)">Today</p>
          <p className="mt-1 font-bold">{today === null ? "—" : <FormattedAmount amount={today} />}</p>
        </div>
        <div>
          <p className="text-xs text-(--color-text-secondary)">Top category</p>
          <p className="mt-1 font-semibold text-(--color-highlight)">{topCategory ?? "—"}</p>
        </div>
      </div>
    </section>
  );
}
