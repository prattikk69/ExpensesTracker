import { ReceiptText } from "lucide-react";

export default function EmptyExpenses({ message = "Added expenses will be shown here." }) {
  return (
    <div className="card flex flex-col items-center justify-center gap-2 p-8 text-center">
      <ReceiptText className="text-(--color-text-secondary)" />
      <p className="text-lg font-semibold">No entries found.</p>
      <p className="text-sm text-(--color-text-secondary)">{message}</p>
    </div>
  );
}
