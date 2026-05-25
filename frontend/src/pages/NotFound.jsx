import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-6 text-center dark:bg-slate-950">
      <div>
        <p className="text-sm font-semibold text-ocean">404</p>
        <h1 className="mt-2 text-5xl font-black text-slate-950 dark:text-white">Page not found</h1>
        <p className="mt-4 text-slate-500 dark:text-slate-400">
          The page you are looking for does not exist.
        </p>
        <Link className="btn-primary mt-8" to="/dashboard">
          Back to dashboard
        </Link>
      </div>
    </main>
  );
}

