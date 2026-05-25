import { Pencil, Trash2 } from "lucide-react";
import { formatCurrency } from "../utils/finance";

export default function TransactionList({ transactions, onDelete, onEdit }) {
  if (!transactions.length) {
    return (
      <div className="glass rounded-3xl p-10 text-center">
        <p className="text-lg font-semibold text-slate-950 dark:text-white">No transactions found</p>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Try changing your filters or add a new transaction.
        </p>
      </div>
    );
  }

  return (
    <div className="glass overflow-hidden rounded-3xl">
      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {transactions.map((item) => (
          <div
            key={item.id || item._id}
            className="grid gap-4 p-4 transition hover:bg-slate-50 dark:hover:bg-slate-900 sm:grid-cols-[1fr_auto_auto]"
          >
            <div>
              <p className="font-semibold text-slate-950 dark:text-white">{item.description}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {item.category} • {new Date(item.date).toLocaleDateString()}
              </p>
            </div>
            <p
              className={`font-bold ${
                item.type === "income" ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {item.type === "income" ? "+" : "-"}
              {formatCurrency(item.amount)}
            </p>
            <div className="flex gap-2">
              <button className="btn-secondary !p-3" onClick={() => onEdit(item)} aria-label="Edit">
                <Pencil className="h-4 w-4" />
              </button>
              <button
                className="btn-secondary !p-3 text-rose-600"
                onClick={() => onDelete(item.id || item._id)}
                aria-label="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

