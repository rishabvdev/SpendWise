import { BarChart3, LayoutDashboard, LogOut, Menu, Moon, ReceiptText, Sun, User, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/transactions", label: "Transactions", icon: ReceiptText },
  { to: "/profile", label: "Profile", icon: User },
];

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const Sidebar = () => (
    <aside className="flex h-full flex-col justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ocean text-lg font-black text-white">
            S
          </div>
          <div>
            <p className="font-bold text-slate-950 dark:text-white">Smart Expense</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Finance dashboard</p>
          </div>
        </div>
        <nav className="mt-8 space-y-2">
          {navItems.map(({ icon: Icon, label, to }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="space-y-3">
        <button className="btn-secondary w-full" onClick={toggleTheme}>
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {theme === "dark" ? "Light mode" : "Dark mode"}
        </button>
        <button className="btn-secondary w-full" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_30%),linear-gradient(180deg,#f8fafc,#eef2ff)] dark:bg-[radial-gradient(circle_at_top_left,#172554,transparent_30%),linear-gradient(180deg,#020617,#0f172a)]">
      <div className="flex">
        <div className="fixed inset-y-0 left-0 hidden w-72 border-r border-white/60 bg-white/80 p-6 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80 lg:block">
          <Sidebar />
        </div>
        {open && (
          <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden">
            <div className="h-full w-80 bg-white p-6 dark:bg-slate-950">
              <button className="mb-6 ml-auto block" onClick={() => setOpen(false)}>
                <X className="h-6 w-6" />
              </button>
              <Sidebar />
            </div>
          </div>
        )}
        <main className="min-h-screen flex-1 p-4 lg:ml-72 lg:p-8">
          <header className="mb-6 flex items-center justify-between rounded-3xl border border-white/60 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70 lg:hidden">
            <button onClick={() => setOpen(true)} aria-label="Open navigation">
              <Menu className="h-6 w-6" />
            </button>
            <p className="font-bold">Smart Expense</p>
            <div className="h-9 w-9 rounded-full bg-slate-200 dark:bg-slate-800" />
          </header>
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 hidden items-center justify-end gap-3 lg:flex">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-950 dark:text-white">{user?.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{user?.email}</p>
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-full bg-ocean font-bold text-white">
                {user?.name?.charAt(0) || "U"}
              </div>
            </div>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

