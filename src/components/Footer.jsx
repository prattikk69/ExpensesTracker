import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-(--color-border) bg-(--color-surface-card)">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-(--color-text-secondary) sm:flex-row">
        <p>© {new Date().getFullYear()} Khata · Daily Expense Diary</p>
        <Link to="/contact" className="font-semibold text-(--color-primary) hover:underline">
          Contact the admin
        </Link>
      </div>
    </footer>
  );
}
