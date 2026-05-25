import { useEffect, useState } from "react";
import { categories } from "../utils/demoData";

const initialState = {
  amount: "",
  type: "expense",
  category: "Food",
  description: "",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionForm({ editingTransaction, onCancel, onSubmit }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        ...editingTransaction,
        date: editingTransaction.date.slice(0, 10),
      });
    }
  }, [editingTransaction]);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ ...form, amount: Number(form.amount) });
    setForm(initialState);
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-5">
      <h2 className="text-lg font-bold text-slate-950 dark:text-white">
        {editingTransaction ? "Edit transaction" : "Add transaction"}
      </h2>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <input
          className="form-input"
          min="1"
          required
          type="number"
          placeholder="Amount"
          value={form.amount}
          onChange={(event) => setForm({ ...form, amount: event.target.value })}
        />
        <select
          className="form-input"
          value={form.type}
          onChange={(event) => setForm({ ...form, type: event.target.value })}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <select
          className="form-input"
          value={form.category}
          onChange={(event) => setForm({ ...form, category: event.target.value })}
        >
          {categories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
        <input
          className="form-input"
          required
          type="date"
          value={form.date}
          onChange={(event) => setForm({ ...form, date: event.target.value })}
        />
        <input
          className="form-input md:col-span-2"
          maxLength="120"
          placeholder="Description or note"
          value={form.description}
          onChange={(event) => setForm({ ...form, description: event.target.value })}
        />
      </div>
      <div className="mt-5 flex gap-3">
        <button className="btn-primary" type="submit">
          {editingTransaction ? "Save changes" : "Add transaction"}
        </button>
        {editingTransaction && (
          <button className="btn-secondary" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

