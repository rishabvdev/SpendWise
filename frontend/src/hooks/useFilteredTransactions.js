import { useMemo } from "react";

export function useFilteredTransactions(transactions, filters) {
  return useMemo(() => {
    return transactions.filter((item) => {
      const matchesSearch = item.description
        .toLowerCase()
        .includes(filters.search.toLowerCase());
      const matchesCategory = filters.category === "All" || item.category === filters.category;
      const matchesType = filters.type === "All" || item.type === filters.type;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [filters, transactions]);
}

