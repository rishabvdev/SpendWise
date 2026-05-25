import { ArrowRight, BarChart3, ShieldCheck, WalletCards } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="relative overflow-hidden px-6 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-mint text-lg font-black text-slate-950">
              S
            </div>
            <span className="font-bold">Smart Expense Tracker</span>
          </div>
          <Link to="/login" className="btn-primary bg-white text-slate-950 hover:bg-slate-100">
            Login
          </Link>
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-semibold text-mint">Modern finance portfolio project</p>
            <h1 className="mt-4 text-5xl font-black tracking-tight md:text-7xl">
              Smart Expense Tracker
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              A polished full-stack dashboard for tracking budgets, spending patterns,
              savings, and monthly money habits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">
                Get started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="btn-secondary border-slate-700 bg-slate-900 text-white hover:bg-slate-800">
                View demo
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur">
            <div className="rounded-[1.5rem] bg-slate-900 p-5">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Balance", "$6,850", WalletCards],
                  ["Expenses", "$1,955", BarChart3],
                  ["Secure", "JWT", ShieldCheck],
                ].map(([label, value, Icon]) => (
                  <div key={label} className="rounded-3xl bg-white p-5 text-slate-950">
                    <Icon className="h-6 w-6 text-ocean" />
                    <p className="mt-5 text-sm text-slate-500">{label}</p>
                    <p className="text-2xl font-black">{value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 h-72 rounded-3xl bg-gradient-to-br from-blue-500 via-teal-400 to-emerald-300 p-6">
                <div className="h-full rounded-3xl bg-white/20 p-5 backdrop-blur">
                  <p className="text-sm font-semibold">Monthly overview</p>
                  <div className="mt-10 flex h-36 items-end gap-4">
                    {[45, 70, 52, 86, 62, 95].map((height) => (
                      <div key={height} className="flex-1 rounded-t-2xl bg-white/80" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

