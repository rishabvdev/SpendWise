import { createContext, useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { seedTransactions } from "../utils/demoData";
import {
  calculateSummary,
  createInsights,
  getCategoryData,
  getMonthlyData,
} from "../utils/finance";

const FinanceContext = createContext(null);

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("smart-transactions");
    return saved ? JSON.parse(saved) : seedTransactions;
  });
  const [monthlyBudget, setMonthlyBudget] = useState(() => {
    return Number(localStorage.getItem("smart-budget")) || 2400;
  });

  const persist = (nextTransactions) => {
    localStorage.setItem("smart-transactions", JSON.stringify(nextTransactions));
    setTransactions(nextTransactions);
  };

  const addTransaction = (transaction) => {
    persist([{ ...transaction, id: crypto.randomUUID() }, ...transactions]);
    toast.success("Transaction added");
  };

  const updateTransaction = (id, updates) => {
    persist(transactions.map((item) => (item.id === id ? { ...item, ...updates } : item)));
    toast.success("Transaction updated");
  };

  const deleteTransaction = (id) => {
    persist(transactions.filter((item) => item.id !== id));
    toast.success("Transaction deleted");
  };

  const updateBudget = (budget) => {
    localStorage.setItem("smart-budget", String(budget));
    setMonthlyBudget(Number(budget));
    toast.success("Budget updated");
  };

  const summary = useMemo(
    () => calculateSummary(transactions, monthlyBudget),
    [monthlyBudget, transactions]
  );
  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);
  const categoryData = useMemo(() => getCategoryData(transactions), [transactions]);
  const insights = useMemo(
    () => createInsights(transactions, summary),
    [summary, transactions]
  );

  const value = {
    addTransaction,
    categoryData,
    deleteTransaction,
    insights,
    monthlyData,
    monthlyBudget,
    summary,
    transactions,
    updateBudget,
    updateTransaction,
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export const useFinance = () => useContext(FinanceContext);

