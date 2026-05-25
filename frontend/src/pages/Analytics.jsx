import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ChartCard from "../components/ChartCard";
import PageHeader from "../components/PageHeader";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency } from "../utils/finance";

const colors = ["#2563eb", "#14b8a6", "#fb7185", "#f59e0b", "#8b5cf6", "#22c55e", "#64748b"];

export default function Analytics() {
  const { categoryData, monthlyData, summary } = useFinance();

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Analytics" title="Spending intelligence" />

      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Income vs expenses" subtitle="Compare money coming in and going out">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="income" fill="#14b8a6" radius={[10, 10, 0, 0]} />
                <Bar dataKey="expense" fill="#fb7185" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard title="Category-wise analytics" subtitle="Where expenses are concentrated">
          <div className="grid items-center gap-4 md:grid-cols-[1fr_0.9fr]">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={110} paddingAngle={4}>
                    {categoryData.map((entry, index) => (
                      <Cell key={entry.name} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {categoryData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between rounded-2xl bg-slate-50 p-3 dark:bg-slate-950">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <span className="h-3 w-3 rounded-full" style={{ background: colors[index % colors.length] }} />
                    {item.name}
                  </span>
                  <span className="text-sm font-bold">{formatCurrency(item.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </div>

      <section className="glass rounded-3xl p-5">
        <h2 className="text-lg font-bold text-slate-950 dark:text-white">Expense progress bars</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {categoryData.map((item) => {
            const width = summary.expenses ? Math.round((item.value / summary.expenses) * 100) : 0;
            return (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-semibold">{item.name}</span>
                  <span>{width}%</span>
                </div>
                <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800">
                  <div className="h-full rounded-full bg-ocean" style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

