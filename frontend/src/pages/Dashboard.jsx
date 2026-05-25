import { ArrowDownRight, ArrowUpRight, PiggyBank, WalletCards } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "../components/ChartCard";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import TransactionList from "../components/TransactionList";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/finance";

export default function Dashboard() {
  const { insights, monthlyData, summary, transactions } = useFinance();
  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Dashboard" title="Financial overview">
        <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
          {summary.budgetUsed > 85
            ? "Budget warning: slow down spending"
            : "Budget health looks steady"}
        </div>
      </PageHeader>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={WalletCards}
          label="Total balance"
          value={formatCurrency(summary.balance)}
          detail="Income minus expenses"
        />
        <StatCard
          icon={ArrowUpRight}
          label="Total income"
          value={formatCurrency(summary.income)}
          detail="All income recorded"
          tone="green"
        />
        <StatCard
          icon={ArrowDownRight}
          label="Total expenses"
          value={formatCurrency(summary.expenses)}
          detail={`${summary.budgetUsed}% of monthly budget`}
          tone="rose"
        />
        <StatCard
          icon={PiggyBank}
          label="Savings rate"
          value={`${summary.savingsPercentage}%`}
          detail="Portfolio-friendly finance KPI"
          tone="amber"
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <ChartCard title="Expense trend" subtitle="Income and expenses over recent months">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="income" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expense" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="5%" stopColor="#fb7185" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#fb7185" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Area dataKey="income" stroke="#10b981" fill="url(#income)" strokeWidth={3} />
                <Area dataKey="expense" stroke="#fb7185" fill="url(#expense)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <section className="glass rounded-3xl p-5">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Smart insights</h2>
          <div className="mt-5 space-y-4">
            {insights.map((insight) => (
              <div key={insight} className="rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-950 dark:text-slate-300">
                {insight}
              </div>
            ))}
          </div>
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm">
              <span className="font-semibold">Budget used</span>
              <span>{summary.budgetUsed}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full ${summary.budgetUsed > 85 ? "bg-rose-500" : "bg-ocean"}`}
                style={{ width: `${Math.min(summary.budgetUsed, 100)}%` }}
              />
            </div>
          </div>
        </section>
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-950 dark:text-white">Recent transactions</h2>
        </div>
        <TransactionList transactions={recentTransactions} onDelete={() => {}} onEdit={() => {}} />
      </section>
    </div>
  );
}

