export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount || 0);

export const getMonthName = (date) =>
  new Date(date).toLocaleString("en-US", { month: "short", year: "numeric" });

export const calculateSummary = (transactions, monthlyBudget = 2400) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);
  const balance = income - expenses;

  return {
    income,
    expenses,
    balance,
    monthlyBudget,
    budgetUsed: monthlyBudget ? Math.round((expenses / monthlyBudget) * 100) : 0,
    savingsPercentage: income ? Math.round((balance / income) * 100) : 0,
  };
};

export const getMonthlyData = (transactions) => {
  const map = {};
  transactions.forEach((item) => {
    const month = getMonthName(item.date);
    map[month] ||= { month, income: 0, expense: 0 };
    map[month][item.type] += Number(item.amount);
  });
  return Object.values(map).slice(-6);
};

export const getCategoryData = (transactions) => {
  const map = {};
  transactions
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      map[item.category] = (map[item.category] || 0) + Number(item.amount);
    });
  return Object.entries(map).map(([name, value]) => ({ name, value }));
};

export const createInsights = (transactions, summary) => {
  const categoryData = getCategoryData(transactions).sort((a, b) => b.value - a.value);
  const top = categoryData[0];
  const foodThisMonth = categoryData.find((item) => item.name === "Food")?.value || 0;
  const shopping = categoryData.find((item) => item.name === "Shopping")?.value || 0;

  return [
    top
      ? `Your biggest spending area is ${top.name}, with ${formatCurrency(top.value)} recorded.`
      : "Add your first transaction to unlock smart spending advice.",
    foodThisMonth > 400
      ? "You spent 20% more on food this month. Try setting a weekly meal budget."
      : "Food spending is steady compared with your other categories.",
    shopping > 300
      ? "You can save more by reducing shopping expenses this month."
      : `You are saving ${summary.savingsPercentage}% of your income. Nice portfolio-demo energy.`,
  ];
};

export const exportToCsv = (transactions) => {
  const headers = ["Date", "Type", "Category", "Description", "Amount"];
  const rows = transactions.map((item) => [
    item.date,
    item.type,
    item.category,
    item.description,
    item.amount,
  ]);
  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "smart-expense-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
};

