import { useOutletContext } from "react-router-dom";
import EntryList from "../../components/EntryList";
import { downloadCsv } from "../../utils/money";

export default function Entries() {
  const { month, entries, categories, onDelete, onEdit } = useOutletContext();

  function exportCsv(rows) {
    downloadCsv(`khata-${month.getFullYear()}-${String(month.getMonth() + 1).padStart(2, "0")}.csv`, [
      ["Date", "Description", "Category", "Amount (NPR)"],
      ...rows.map((e) => [new Date(e.createdAt).toLocaleString("en-US"), e.description, e.category, e.amount]),
    ]);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <EntryList entries={entries} categories={categories} onDelete={onDelete} onEdit={onEdit} onExport={exportCsv} />
    </div>
  );
}
