import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { loading, register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await register(form);
    navigate("/dashboard");
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-slate-950">
      <form onSubmit={handleSubmit} className="glass w-full max-w-md rounded-3xl p-8">
        <p className="text-sm font-semibold text-ocean">Start tracking today</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Create account</h1>
        <div className="mt-8 space-y-4">
          <input className="form-input" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Full name" required />
          <input className="form-input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
          <input className="form-input" type="password" minLength="6" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password" required />
        </div>
        <button className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Creating..." : "Sign up"}
        </button>
        <p className="mt-5 text-center text-sm text-slate-500">
          Already have an account? <Link className="font-semibold text-ocean" to="/login">Login</Link>
        </p>
      </form>
    </main>
  );
}
