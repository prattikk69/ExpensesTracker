import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { resetPassword } from "../api/auth";
import { useAuth } from "../auth/useAuth";
import { useFeedback } from "../feedback/useFeedback";
import AuthCard from "../components/AuthCard";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const { setUser } = useAuth();
  const { notify } = useFeedback();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== repeat) return setError("The passwords don't match.");
    setError("");
    setIsSaving(true);
    try {
      await resetPassword({ token, password });
      setUser(null); // the server has ended every session
      notify("Password changed. Log in with the new one.");
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.status ? err.message : "Can't reach the server.");
      setIsSaving(false);
    }
  }

  const inputClass = "mt-1 mb-4 h-11 w-full rounded-lg px-3";

  return (
    <AuthCard title="Choose a new password">
      {!token ? (
        <p>This link is incomplete. <Link to="/forgot-password" className="text-(--color-primary) underline">Ask for a new one.</Link></p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label htmlFor="password" className="text-sm">New password</label>
          <input id="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          <label htmlFor="repeat" className="text-sm">Repeat it</label>
          <input id="repeat" type="password" autoComplete="new-password" required value={repeat} onChange={(e) => setRepeat(e.target.value)} className={inputClass} />
          {error && <p role="alert" className="mb-3 text-sm text-(--color-expense)">{error}</p>}
          <button type="submit" disabled={isSaving} className="h-11 w-full cursor-pointer rounded-lg font-semibold disabled:opacity-60">
            Change password
          </button>
        </form>
      )}
    </AuthCard>
  );
}
