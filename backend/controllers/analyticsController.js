const Transaction = require("../models/Transaction");
const asyncHandler = require("../utils/asyncHandler");

const monthKey = (date) =>
  new Date(date).toLocaleString("en-US", { month: "short", year: "numeric" });

const getSummary = asyncHandler(async (req, res) => {
  const transactions = await Transaction.find({ user: req.user._id }).sort({
    date: 1,
  });

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);
  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);
  const balance = income - expenses;
  const savingsPercentage = income ? Math.round((balance / income) * 100) : 0;

  const categoryTotals = {};
  const monthlyTotals = {};

  transactions.forEach((item) => {
    const month = monthKey(item.date);
    monthlyTotals[month] ||= { month, income: 0, expense: 0 };
    monthlyTotals[month][item.type] += item.amount;

    if (item.type === "expense") {
      categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
    }
  });

  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const budgetUsed = req.user.monthlyBudget
    ? Math.round((expenses / req.user.monthlyBudget) * 100)
    : 0;

  const insights = [
    topCategory
      ? `Your highest spending category is ${topCategory[0]} at $${topCategory[1].toFixed(0)}.`
      : "Add your first expense to unlock spending insights.",
    budgetUsed > 80
      ? `You have used ${budgetUsed}% of your monthly budget.`
      : `You are within budget with ${Math.max(0, 100 - budgetUsed)}% remaining.`,
    categoryTotals.Shopping > categoryTotals.Food
      ? "You can save more by reducing shopping expenses."
      : "Food and essentials are currently under control.",
  ];

  res.json({
    summary: {
      balance,
      income,
      expenses,
      savingsPercentage,
      budgetUsed,
      monthlyBudget: req.user.monthlyBudget,
    },
    monthlyData: Object.values(monthlyTotals),
    categoryData: Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value,
    })),
    insights,
  });
});

module.exports = { getSummary };

