import { useState } from "react";
import { forgotPassword } from "../api/auth";
import AuthCard from "../components/AuthCard";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "" });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "sending", text: "" });
    try {
      const { message } = await forgotPassword({ email });
      setStatus({ type: "sent", text: message });
    } catch (error) {
      setStatus({ type: "error", text: error.status ? error.message : "Can't reach the server." });
    }
  }

  return (
    <AuthCard title="Forgot password?">
      <form onSubmit={handleSubmit}>
        <label htmlFor="email" className="text-sm">Your account email</label>
        <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 mb-4 h-11 w-full rounded-lg px-3" />
        {status.text && (
          <p role="status" className={`mb-3 text-sm ${status.type === "error" ? "text-(--color-expense)" : "text-(--color-primary)"}`}>
            {status.text}{status.type === "sent" && " Check your spam folder too."}
          </p>
        )}
        <button type="submit" disabled={status.type === "sending"} className="h-11 w-full cursor-pointer rounded-lg font-semibold disabled:opacity-60">
          Send reset link
        </button>
      </form>
    </AuthCard>
  );
}
