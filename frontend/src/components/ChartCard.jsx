export default function ChartCard({ title, subtitle, children }) {
  return (
    <section className="glass rounded-3xl p-5">
      <div className="mb-5">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">{title}</h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

