import { BudgetSummary, DailyExpense, Expense } from "./types";

export const MOCK_SUMMARY: BudgetSummary = {
  monthlyBudget: 0,
  totalSpent: 0,
  availableBalance: 0,
  spentPercentage: 0,
};

export const MOCK_EXPENSES: Expense[] = [];

export const MOCK_DAILY_CHART: DailyExpense[] = Array.from({ length: 30 }, (_, i) => ({ day: i + 1, amount: 0 }));
