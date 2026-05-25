import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { loading, login } = useAuth();
  const [form, setForm] = useState({ email: "riya@example.com", password: "password123" });

  const handleSubmit = async (event) => {
    event.preventDefault();
    await login(form);
    navigate("/dashboard");
  };

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4 dark:bg-slate-950">
      <form onSubmit={handleSubmit} className="glass w-full max-w-md rounded-3xl p-8">
        <p className="text-sm font-semibold text-ocean">Welcome back</p>
        <h1 className="mt-2 text-3xl font-black text-slate-950 dark:text-white">Login</h1>
        <div className="mt-8 space-y-4">
          <input className="form-input" type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
          <input className="form-input" type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password" required />
        </div>
        <button className="btn-primary mt-6 w-full" disabled={loading}>
          {loading ? "Signing in..." : "Login"}
        </button>
        <p className="mt-5 text-center text-sm text-slate-500">
          New here? <Link className="font-semibold text-ocean" to="/register">Create account</Link>
        </p>
      </form>
    </main>
  );
}

