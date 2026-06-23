// User Types
export interface User {
  id: number;
  username: string;
  fullname: string;
  email?: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterCredentials {
  fullname: string;
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: {
    user: User;
    token: string;
  };
}

// Expense Types
export interface Expense {
  id: number;
  category: string;
  amount: number;
  description: string;
  expense_date: string;
  created_at: string;
}

export interface ExpenseInput {
  category: string;
  amount: string;
  description: string;
  expense_date: string;
}

export interface ExpenseResponse {
  success: boolean;
  message: string;
  data?: Expense | Expense[];
}

// Report Types
export interface DailyReport {
  date: string;
  total: number;
  count: number;
}

export interface CategoryReport {
  category: string;
  amount: number;
  percentage: number;
}

export interface MonthlyReport {
  month: string;
  total: number;
  count: number;
}

export interface ReportData {
  daily: DailyReport[];
  byCategory: CategoryReport[];
  monthly: MonthlyReport[];
  totalExpenses: number;
  averageExpense: number;
  highestExpense: number;
  lowestExpense: number;
}

// Navigation Types
export type RootStackParamList = {
  Login: undefined;
  MainApp: undefined;
  ExpenseDetail: { expenseId: number };
};

export type MainAppTabParamList = {
  Dashboard: undefined;
  AddExpense: undefined;
  History: undefined;
  Reports: undefined;
  Profile: undefined;
  Settings: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
