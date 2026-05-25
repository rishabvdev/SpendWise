import { motion } from "framer-motion";

export default function StatCard({ icon: Icon, label, value, tone = "blue", detail }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600 dark:bg-blue-950/50",
    green: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50",
    rose: "bg-rose-50 text-rose-600 dark:bg-rose-950/50",
    amber: "bg-amber-50 text-amber-600 dark:bg-amber-950/50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">{value}</p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{detail}</p>
        </div>
        <div className={`rounded-2xl p-3 ${tones[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}

