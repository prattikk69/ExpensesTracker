import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Gauge, ListChecks, Megaphone, PlusCircle, TriangleAlert, X } from "lucide-react";
import { useAuth } from "../auth/useAuth";
import { useFeedback } from "../feedback/useFeedback";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { createExpense, deleteExpense, getExpenses, updateExpense } from "../api/expenses";
import { getAnnouncements, getBudget, getCategories, saveBudget } from "../api/data";
import { alertText, budgetAlerts } from "../utils/money";

const startOfMonth = (date, offset = 0) => new Date(date.getFullYear(), date.getMonth() + offset, 1);
const monthRange = (from) => ({ from, to: startOfMonth(from, 1) });

const TABS = [
  { to: "/dashboard", label: "Add", icon: PlusCircle, end: true },
  { to: "/dashboard/entries", label: "Entries", icon: ListChecks },
  { to: "/dashboard/budget", label: "Budget", icon: Gauge },
];

function browserNotify(text) {
  try {
    if (window.Notification?.permission === "granted") new Notification("Khata budget alert", { body: text });
  } catch {
    // some mobile browsers only allow these from a service worker; the in-app alert still shows
  }
}

export default function Dashboard() {
  const { setUser } = useAuth();
  const { notify } = useFeedback();
  const { pathname } = useLocation();
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [reloadCount, setReloadCount] = useState(0);
  const [result, setResult] = useState({ key: null, entries: [], error: false });
  const [shared, setShared] = useState(null); // categories, budget, announcements
  const [sharedError, setSharedError] = useState(false);
  const [current, setCurrent] = useState([]); // this month's entries, for budget alerts
  const [dismissed, setDismissed] = useState([]);

  const key = month.getTime();
  const isLoading = result.key !== key || (!shared && !sharedError);
  const entries = result.key === key ? result.entries : [];
  const isCurrentMonth = key === startOfMonth(new Date()).getTime();
  const reload = () => setReloadCount((n) => n + 1);

  useEffect(() => {
    document.title = "Dashboard";
  }, []);

  useEffect(() => {
    Promise.all([getCategories(), getBudget(), getAnnouncements()])
      .then(([{ categories }, budget, { announcements }]) => {
        setShared({ categories, budget, announcements });
        setSharedError(false);
      })
      .catch((error) => (error.status === 401 ? setUser(null) : setSharedError(true)));
  }, [reloadCount, setUser]);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
    const selected = getExpenses({ ...monthRange(new Date(key)), signal });
    const thisMonth = key === startOfMonth(new Date()).getTime()
      ? selected
      : getExpenses({ ...monthRange(startOfMonth(new Date())), signal });

    Promise.all([selected, thisMonth])
      .then(([data, now]) => {
        setResult({ key, entries: data, error: false });
        setCurrent(now);
      })
      .catch((error) => {
        if (signal.aborted) return;
        if (error.status === 401) return setUser(null);
        setResult({ key, entries: [], error: true });
      });

    return () => controller.abort();
  }, [key, reloadCount, setUser]);

  const alerts = shared ? budgetAlerts(shared.budget, current) : [];

  // tell the user only when this expense pushes a limit to a new level
  function announceBudget(before, after) {
    const was = new Map(budgetAlerts(shared.budget, before).map((a) => [a.name, a.level]));
    budgetAlerts(shared.budget, after)
      .filter((a) => was.get(a.name) !== a.level)
      .forEach((a) => {
        notify(alertText(a), a.level === "over" ? "error" : "warning");
        browserNotify(alertText(a));
      });
  }

  async function handleAdd(expense) {
    await createExpense(expense);
    notify("Expense added");
    announceBudget(current, [...current, expense]);
    setCurrent((all) => [...all, expense]);
    setMonth(startOfMonth(new Date()));
    reload();
  }

  async function handleEdit(id, changes) {
    await updateExpense(id, changes);
    const thisMonth = startOfMonth(new Date()).getTime() === startOfMonth(new Date(changes.createdAt)).getTime();
    const others = current.filter((e) => e.id !== id);
    const after = thisMonth ? [...others, { ...changes, id }] : others;
    announceBudget(current, after);
    setCurrent(after);
    reload();
  }

  async function handleDelete(id) {
    await deleteExpense(id);
    reload();
  }

  async function handleBudget(budget) {
    const saved = await saveBudget(budget);
    setShared((s) => ({ ...s, budget: saved }));
  }

  const news = shared?.announcements.filter((a) => !dismissed.includes(a._id)) ?? [];
  const failed = sharedError || (!isLoading && result.error);

  return (
    <div className="flex min-h-screen flex-col pb-16 md:pb-0">
      <Nav
        month={month}
        isCurrentMonth={isCurrentMonth}
        onPrevious={() => setMonth((m) => startOfMonth(m, -1))}
        onNext={() => setMonth((m) => startOfMonth(m, 1))}
      />

      {/* bottom bar on phones, tabs under the header on larger screens */}
      <nav aria-label="Dashboard sections" className="fixed inset-x-0 bottom-0 z-40 border-t border-(--color-border) bg-(--color-surface-card) md:static md:mx-auto md:mt-5 md:w-fit md:rounded-full md:border md:p-1">
        <ul className="flex">
          {TABS.map(({ to, label, icon: Icon, end }) => (
            <li key={to} className="flex-1">
              <NavLink to={to} end={end} className={({ isActive }) =>
                `relative flex flex-col items-center gap-0.5 py-2.5 text-xs font-semibold transition-colors duration-300 md:flex-row md:gap-2 md:rounded-full md:px-6 md:text-sm ${
                  isActive ? "text-(--color-primary) md:bg-(--color-primary) md:text-(--color-text-on-primary)" : "text-(--color-text-secondary) hover:text-(--color-primary)"
                }`}>
                <Icon size={18} /> {label}
                {label === "Budget" && alerts.length > 0 && (
                  <span className="pulse-dot absolute top-1.5 right-[30%] size-2.5 rounded-full bg-(--color-expense) md:top-1 md:right-2" aria-label={`${alerts.length} budget alerts`} />
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main className="mx-auto w-full max-w-5xl flex-1 px-3 py-5 sm:px-4">
        <div className="mb-4 space-y-2 empty:hidden">
          {news.map((a) => (
            <div key={a._id} className="fade-up card flex items-start gap-3 bg-(--color-accent-soft)! p-3 text-sm">
              <Megaphone size={18} className="shrink-0 text-(--color-primary)" />
              <p className="flex-1 wrap-break-word">{a.text}</p>
              <button type="button" aria-label="Dismiss announcement" className="cursor-pointer" onClick={() => setDismissed((d) => [...d, a._id])}>
                <X size={16} />
              </button>
            </div>
          ))}
          {alerts.length > 0 && !pathname.endsWith("/budget") && (
            <NavLink to="/dashboard/budget" className="fade-up card flex items-center gap-3 border-(--color-warning)! bg-(--color-warning-bg)! p-3 text-sm font-semibold">
              <TriangleAlert size={18} className="shrink-0 text-(--color-warning)" />
              <span>{alertText(alerts[0])}{alerts.length > 1 && ` (+${alerts.length - 1} more)`}</span>
            </NavLink>
          )}
        </div>

        {failed ? (
          <div role="alert" className="card p-8 text-center text-sm">
            <p>Couldn't load your data.</p>
            <button type="button" className="chip chip-active mt-3 cursor-pointer" onClick={() => { setResult({ key: null, entries: [], error: false }); reload(); }}>
              Try again
            </button>
          </div>
        ) : isLoading ? (
          <div role="status" aria-label="Loading" className="grid gap-4 md:grid-cols-2">
            <div className="skeleton h-52" />
            <div className="skeleton h-52" />
          </div>
        ) : (
          <div key={pathname} className="fade-up">
            <Outlet context={{ month, isCurrentMonth, entries, ...shared, onAdd: handleAdd, onDelete: handleDelete, onEdit: handleEdit, onBudget: handleBudget }} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
