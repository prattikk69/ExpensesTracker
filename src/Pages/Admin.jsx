import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Ban, Download, Mail, ShieldCheck, ShieldOff, Trash2, UserCheck } from "lucide-react";
import { deleteMessage, deleteUser, getMessages, getStats, getUsers, updateUser } from "../api/admin";
import { getAnnouncements, getCategories } from "../api/data";
import { useFeedback } from "../feedback/useFeedback";
import { Announcements, Categories } from "../components/AdminPanels";
import { downloadCsv } from "../utils/money";
import { useAuth } from "../auth/useAuth";

const date = (value) =>
  value ? new Date(value).toLocaleDateString("en-US", { dateStyle: "medium" }) : "—";

const actionClass = "chip inline-flex cursor-pointer items-center gap-1 disabled:opacity-50";

export default function Admin() {
  const { user: me, setUser } = useAuth();
  const { notify, confirm } = useFeedback();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("users");
  const [search, setSearch] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const load = useCallback(
    () =>
      Promise.all([getStats(), getUsers(), getMessages(), getCategories(), getAnnouncements()])
        .then(([stats, { users }, { messages }, { categories }, { announcements }]) => {
          setData({ stats, users, messages, categories, announcements });
          setError("");
        })
        .catch((err) => {
          if (err.status === 401) return setUser(null);
          setError(err.message);
        }),
    [setUser],
  );

  useEffect(() => {
    document.title = "Admin";
    load();
  }, [load]);

  async function run(question, action) {
    if (question && !(await confirm(question))) return false;
    setIsBusy(true);
    try {
      await action();
      await load();
      notify("Done");
      return true;
    } catch (err) {
      notify(err.message, "error");
      return false;
    } finally {
      setIsBusy(false);
    }
  }

  const query = search.trim().toLowerCase();
  const users = data?.users.filter((u) =>
    [u.fullname, u.username, u.email].some((v) => v?.toLowerCase().includes(query)),
  );

  return (
    <main className="mx-auto max-w-4xl px-3 py-6 sm:px-4">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-(--color-text-secondary) hover:text-(--color-primary)">
        <ArrowLeft size={16} /> My expenses
      </Link>
      <h1 className="heading mt-2 text-2xl font-bold">Admin dashboard</h1>

      {error && (
        <div role="alert" className="card mt-4 p-5 text-sm">
          {error}{" "}
          <button type="button" className={actionClass} onClick={load}>Try again</button>
        </div>
      )}
      {!data && !error && <p role="status" className="mt-6">Loading...</p>}

      {data && (
        <>
          <dl className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["Users", data.stats.users],
              ["New this month", data.stats.newThisMonth],
              ["Blocked", data.stats.blocked],
              ["Expense entries", data.stats.expenses],
            ].map(([label, value]) => (
              <div key={label} className="card p-4">
                <dt className="text-xs text-(--color-text-secondary)">{label}</dt>
                <dd className="heading text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            {[["users", "Users"], ["categories", "Categories"], ["announcements", "Announcements"], ["messages", `Messages (${data.messages.length})`]].map(([id, label]) => (
              <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)} className={`chip cursor-pointer ${tab === id ? "chip-active" : ""}`}>
                {label}
              </button>
            ))}
          </div>

          {tab === "categories" ? (
            <Categories categories={data.categories} usage={data.stats.usage} run={run} isBusy={isBusy} />
          ) : tab === "announcements" ? (
            <Announcements announcements={data.announcements} run={run} isBusy={isBusy} />
          ) : tab === "users" ? (
            <>
              <button type="button" className={`${actionClass} mt-4`} onClick={() => downloadCsv("khata-users.csv", [
                ["Name", "Username", "Email", "Role", "Blocked", "Joined", "Entries"],
                ...users.map((u) => [u.fullname, u.username, u.email, u.role, u.blocked ? "yes" : "no", date(u.createdAt), u.expenseCount]),
              ])}>
                <Download size={14} /> Export CSV
              </button>
              <input
                type="search"
                aria-label="Search users"
                placeholder="Search by name, username or email"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mt-4 h-11 w-full rounded-lg px-3 text-base sm:text-sm"
              />
              <ul className="card mt-3 divide-y divide-(--color-border)">
                {users.length === 0 && <li className="p-5 text-center text-sm">No users found.</li>}
                {users.map((u) => (
                  <li key={u.id} className="flex flex-col gap-3 p-4 md:flex-row md:items-center">
                    <div className="min-w-0 flex-1 wrap-break-word">
                      <p className="font-semibold">
                        {u.fullname ?? "(no name)"}
                        {u.role === "admin" && <span className="ml-2 text-xs text-(--color-primary)">Admin</span>}
                        {u.blocked && <span className="ml-2 text-xs text-(--color-expense)">Blocked</span>}
                      </p>
                      <p className="text-xs text-(--color-text-secondary)">
                        @{u.username ?? "—"} · {u.email}
                      </p>
                      <p className="text-xs text-(--color-text-secondary)">
                        Joined {date(u.createdAt)} · {u.expenseCount} entries
                      </p>
                    </div>
                    {u.id === me.id ? (
                      <p className="text-xs text-(--color-text-secondary)">This is you</p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        <button type="button" disabled={isBusy} className={actionClass}
                          onClick={() => run(`${u.blocked ? "Unblock" : "Block"} ${u.email}?`, () => updateUser(u.id, { blocked: !u.blocked }))}>
                          {u.blocked ? <UserCheck size={14} /> : <Ban size={14} />}
                          {u.blocked ? "Unblock" : "Block"}
                        </button>
                        <button type="button" disabled={isBusy} className={actionClass}
                          onClick={() => run(`${u.role === "admin" ? "Remove admin rights from" : "Give admin rights to"} ${u.email}?`, () => updateUser(u.id, { role: u.role === "admin" ? "user" : "admin" }))}>
                          {u.role === "admin" ? <ShieldOff size={14} /> : <ShieldCheck size={14} />}
                          {u.role === "admin" ? "Remove admin" : "Make admin"}
                        </button>
                        <button type="button" disabled={isBusy} className={`${actionClass} text-(--color-expense)`}
                          onClick={() => run(`Delete ${u.email} and all their expenses? This cannot be undone.`, () => deleteUser(u.id))}>
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <ul className="card mt-4 divide-y divide-(--color-border)">
              {data.messages.length === 0 && <li className="p-5 text-center text-sm">No messages.</li>}
              {data.messages.map((m) => (
                <li key={m._id} className="p-4 wrap-break-word">
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-xs text-(--color-text-secondary)">{m.email} · {date(m.createdAt)}</p>
                  <p className="mt-2 text-sm whitespace-pre-wrap">{m.message}</p>
                  <div className="mt-3 flex gap-2">
                    <a className={actionClass} href={`mailto:${encodeURIComponent(m.email)}`}>
                      <Mail size={14} /> Reply
                    </a>
                    <button type="button" disabled={isBusy} className={actionClass}
                      onClick={() => run("Delete this message?", () => deleteMessage(m._id))}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
