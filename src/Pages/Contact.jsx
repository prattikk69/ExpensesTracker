import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Send } from "lucide-react";
import { sendMessage } from "../api/contact";
import { useAuth } from "../auth/useAuth";
import Footer from "../components/Footer";

const fieldClass = "mt-1 mb-4 w-full rounded-lg px-3 py-2.5 text-base sm:text-sm";

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({ name: user?.fullname ?? "", email: user?.email ?? "", message: "" });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  useEffect(() => {
    document.title = "Contact the admin";
  }, []);

  const field = (name) => ({
    id: name,
    required: true,
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "sending", text: "" });
    try {
      await sendMessage(form);
      setForm({ ...form, message: "" });
      setStatus({ type: "sent", text: "Message sent to the admin." });
    } catch (error) {
      setStatus({ type: "error", text: error.status ? error.message : "Can't reach the server." });
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="w-full flex-1 px-4 py-8">
        <form onSubmit={handleSubmit} className="card mx-auto max-w-md p-5 sm:p-8">
          <Link to={user ? "/dashboard" : "/"} className="mb-4 inline-flex items-center gap-1 text-sm text-(--color-text-secondary) hover:text-(--color-primary)">
            <ArrowLeft size={16} /> Go back
          </Link>
          <h1 className="heading mb-4 text-2xl font-bold">Contact the admin</h1>

          <label htmlFor="name" className="text-sm">Name</label>
          <input {...field("name")} maxLength={60} className={fieldClass} />
          <label htmlFor="email" className="text-sm">Email</label>
          <input {...field("email")} type="email" maxLength={100} className={fieldClass} />
          <label htmlFor="message" className="text-sm">Message</label>
          <textarea {...field("message")} rows={5} maxLength={1000} className={`${fieldClass} border border-(--color-border) bg-(--color-bg-app)`} />

          {status.text && (
            <p role="status" className={`mb-3 text-sm ${status.type === "error" ? "text-(--color-expense)" : "text-(--color-primary)"}`}>
              {status.text}
            </p>
          )}
          <button type="submit" disabled={status.type === "sending"} className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg font-semibold disabled:opacity-60">
            <Send size={16} /> Send message
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
}
