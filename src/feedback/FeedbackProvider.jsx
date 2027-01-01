import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CircleAlert, CircleCheck, TriangleAlert, X } from "lucide-react";
import { FeedbackContext } from "./useFeedback";

const STYLES = {
  success: { icon: CircleCheck, color: "var(--color-primary)" },
  warning: { icon: TriangleAlert, color: "var(--color-warning)" },
  error: { icon: CircleAlert, color: "var(--color-expense)" },
};

function Toast({ toast, onClose }) {
  const { icon: Icon, color } = STYLES[toast.type];

  useEffect(() => {
    const timer = setTimeout(onClose, toast.type === "success" ? 3500 : 7000);
    return () => clearTimeout(timer);
  }, [onClose, toast.type]);

  return (
    <div className="toast-in card pointer-events-auto flex items-start gap-3 border-l-4! p-3 shadow-xl" style={{ borderLeftColor: color }}>
      <Icon size={20} className="shrink-0" style={{ color }} />
      <p className="flex-1 text-sm font-semibold">{toast.text}</p>
      <button type="button" onClick={onClose} aria-label="Dismiss" className="cursor-pointer">
        <X size={16} />
      </button>
    </div>
  );
}

function ToastItem({ toast, remove }) {
  const onClose = useCallback(() => remove(toast.id), [remove, toast.id]);
  return <Toast toast={toast} onClose={onClose} />;
}

export default function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [question, setQuestion] = useState(null);
  const dialog = useRef(null);
  const nextId = useRef(0);

  const remove = useCallback((id) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  const value = useMemo(
    () => ({
      notify: (text, type = "success") =>
        setToasts((all) => [...all.slice(-3), { id: ++nextId.current, text, type }]),
      confirm: (text) => new Promise((resolve) => setQuestion({ text, resolve })),
    }),
    [],
  );

  useEffect(() => {
    if (question) dialog.current.showModal();
  }, [question]);

  function answer(yes) {
    question.resolve(yes);
    dialog.current.close();
    setQuestion(null);
  }

  return (
    <FeedbackContext value={value}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-3 top-20 z-100 space-y-2 sm:left-auto sm:w-96">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} remove={remove} />
        ))}
      </div>
      <dialog ref={dialog} onCancel={(e) => { e.preventDefault(); answer(false); }} className="card pop-in m-auto w-[calc(100%-2rem)] max-w-sm p-5 text-(--color-text-primary) backdrop:bg-black/40">
        <p className="font-semibold">{question?.text}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="chip cursor-pointer" onClick={() => answer(false)}>Cancel</button>
          <button type="button" className="chip chip-active cursor-pointer" onClick={() => answer(true)}>Confirm</button>
        </div>
      </dialog>
    </FeedbackContext>
  );
}
