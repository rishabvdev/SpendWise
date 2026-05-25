import { Save } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { useFinance } from "../context/FinanceContext";

export default function Profile() {
  const { updateUser, user } = useAuth();
  const { monthlyBudget, updateBudget } = useFinance();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    monthlyBudget,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    updateUser({ name: form.name, email: form.email, monthlyBudget: Number(form.monthlyBudget) });
    updateBudget(form.monthlyBudget);
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Profile" title="Account settings" />
      <form onSubmit={handleSubmit} className="glass max-w-3xl rounded-3xl p-6">
        <div className="flex items-center gap-4">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-ocean text-3xl font-black text-white">
            {form.name?.charAt(0) || "U"}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-950 dark:text-white">{form.name}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{form.email}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <label>
            <span className="mb-2 block text-sm font-semibold">Full name</span>
            <input className="form-input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Email</span>
            <input className="form-input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Monthly budget</span>
            <input className="form-input" min="100" type="number" value={form.monthlyBudget} onChange={(event) => setForm({ ...form, monthlyBudget: event.target.value })} />
          </label>
          <label>
            <span className="mb-2 block text-sm font-semibold">Profile image URL</span>
            <input className="form-input" placeholder="Optional for future upload feature" />
          </label>
        </div>

        <button className="btn-primary mt-6">
          <Save className="h-4 w-4" />
          Save settings
        </button>
      </form>
    </div>
  );
}

