export type AccountType = 'personal' | 'business';
export type TransactionType = 'income' | 'expense';
export type GoalStatus = 'active' | 'completed' | 'abandoned';

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'investment' | 'crypto';
  balance: number;
  account_type: AccountType;
  created_at?: string;
  updated_at?: string;
}

export interface Liability {
  id: string;
  name: string;
  type: 'credit_card' | 'loan' | 'mortgage' | 'other';
  balance: number;
  interest_rate: number;
  account_type: AccountType;
  due_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color?: string;
  created_at?: string;
}

export interface Transaction {
  id: string;
  category_id: string;
  amount: number;
  type: TransactionType;
  description: string;
  date: string;
  account_id?: string;
  account_type: AccountType;
  created_at?: string;
}

export interface Goal {
  id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  target_date: string;
  status: GoalStatus;
  account_type: AccountType;
  created_at?: string;
  updated_at?: string;
}

export interface DashboardStats {
  total_assets: number;
  total_liabilities: number;
  net_assets: number;
  monthly_income: number;
  monthly_expense: number;
  monthly_surplus: number;
  goals_progress: Array<{
    id: string;
    name: string;
    progress_percentage: number;
  }>;
}

export interface LocalData {
  accounts: Account[];
  liabilities: Liability[];
  categories: Category[];
  transactions: Transaction[];
  goals: Goal[];
}
