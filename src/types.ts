export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  icon: string;
  type: "income" | "expense";
  description?: string;
  time?: string;
  paymentMethod?: string;
  observations?: string;
}

export type Expense = Transaction; // For backward compatibility if needed, though I'll update references

export interface DailyExpense {
  day: number;
  amount: number;
}

export interface BudgetSummary {
  monthlyBudget: number;
  totalIncome: number;
  totalSpent: number;
  availableBalance: number;
  spentPercentage: number;
}
