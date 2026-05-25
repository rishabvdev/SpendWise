import { Download, Search } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useFinance } from "../context/FinanceContext";
import { useFilteredTransactions } from "../hooks/useFilteredTransactions";
import { categories } from "../utils/demoData";
import { exportToCsv } from "../utils/finance";

export default function Transactions() {
  const { addTransaction, deleteTransaction, transactions, updateTransaction } = useFinance();
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [filters, setFilters] = useState({ search: "", category: "All", type: "All" });
  const filteredTransactions = useFilteredTransactions(transactions, filters);

  const handleSubmit = (transaction) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id || editingTransaction._id, transaction);
      setEditingTransaction(null);
    } else {
      addTransaction(transaction);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Transactions" title="Manage money records">
        <button className="btn-secondary" onClick={() => exportToCsv(filteredTransactions)}>
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </PageHeader>

      <TransactionForm
        editingTransaction={editingTransaction}
        onCancel={() => setEditingTransaction(null)}
        onSubmit={handleSubmit}
      />

      <section className="glass rounded-3xl p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_220px_180px]">
          <label className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="form-input pl-11"
              placeholder="Search transactions"
              value={filters.search}
              onChange={(event) => setFilters({ ...filters, search: event.target.value })}
            />
          </label>
          <select
            className="form-input"
            value={filters.category}
            onChange={(event) => setFilters({ ...filters, category: event.target.value })}
          >
            <option>All</option>
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
          <select
            className="form-input"
            value={filters.type}
            onChange={(event) => setFilters({ ...filters, type: event.target.value })}
          >
            <option>All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
      </section>

      <TransactionList
        transactions={filteredTransactions}
        onDelete={deleteTransaction}
        onEdit={setEditingTransaction}
      />
    </div>
  );
}

