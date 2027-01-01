import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, LogOut, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { logout } from "../api/auth";
import { useAuth } from "../auth/useAuth";
import { useFeedback } from "../feedback/useFeedback";

const arrowClass =
  "grid size-8 sm:size-9 place-items-center rounded-lg border border-(--color-border) cursor-pointer hover:bg-(--color-accent-soft) disabled:opacity-35 disabled:cursor-not-allowed disabled:hover:bg-transparent";

export default function Nav({ month, onPrevious, onNext, isCurrentMonth }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const { user, setUser } = useAuth();
  const { notify } = useFeedback();

  const handleLogout = async () => {
    if (isLeaving) return;
    setIsLeaving(true);
    try {
      await logout();
      setUser(null);
    } catch {
      setIsLeaving(false);
      notify("Couldn't log out. Please try again.", "error");
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-surface-card)">
      <nav className="mx-auto flex h-18 max-w-5xl items-center justify-between gap-2 px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-(--color-primary) text-(--color-text-on-primary)">
            <BookOpen size={18} />
          </span>
          <span className="heading text-lg font-bold max-[359px]:hidden">Khata</span>
          <span className="hidden text-sm text-(--color-text-secondary) md:inline">
            Daily Expense Diary
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <div className="flex items-center gap-1 sm:gap-3">
            <button type="button" className={arrowClass} onClick={onPrevious} aria-label="Previous month">
              <ChevronLeft size={18} />
            </button>
            <p className="min-w-18 text-center text-sm font-semibold sm:min-w-32" aria-live="polite">
              <span className="sm:hidden">
                {month.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
              <span className="hidden sm:inline">
                {month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
              </span>
            </p>
            <button type="button" className={arrowClass} onClick={onNext} disabled={isCurrentMonth} aria-label="Next month">
              <ChevronRight size={18} />
            </button>
          </div>

          {user?.role === "admin" && (
            <Link to="/admin" aria-label="Admin dashboard" title="Admin dashboard" className="grid size-8 place-items-center rounded-lg text-(--color-primary) hover:bg-(--color-accent-soft) sm:size-9">
              <Shield size={18} />
            </Link>
          )}

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout"
            title="Logout"
            className={`grid size-8 cursor-pointer place-items-center rounded-lg text-(--color-text-secondary) transition-opacity duration-300 hover:text-(--color-expense) sm:size-9 ${
              isLeaving ? "opacity-0" : "opacity-100"
            }`}
          >
            <LogOut size={18} />
          </button>
        </div>
      </nav>
    </header>
  );
}
