export default function SkeletonCard() {
  return (
    <div className="glass h-36 animate-pulse rounded-3xl p-5">
      <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-5 h-8 w-36 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-3 w-48 rounded bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}

