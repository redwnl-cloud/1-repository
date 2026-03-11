import { Account, Liability, Transaction, Goal, DashboardStats } from '@/types';

export function calculateNetAssets(assets: number, liabilities: number): number {
  return assets - liabilities;
}

export function calculateMonthlySurplus(income: number, expense: number): number {
  return income - expense;
}

export function calculateGoalProgress(current: number, target: number): number {
  if (target === 0) return 0;
  return Math.min(Math.round((current / target) * 100), 100);
}

export function getTotalAssets(accounts: Account[]): number {
  return accounts.reduce((sum, account) => sum + account.balance, 0);
}

export function getTotalLiabilities(liabilities: Liability[]): number {
  return liabilities.reduce((sum, liability) => sum + liability.balance, 0);
}

export function getMonthlyIncome(transactions: Transaction[]): number {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return transactions
    .filter((t) => {
      const transDate = new Date(t.date);
      return (
        t.type === 'income' &&
        transDate.getMonth() === currentMonth &&
        transDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getMonthlyExpense(transactions: Transaction[]): number {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  return transactions
    .filter((t) => {
      const transDate = new Date(t.date);
      return (
        t.type === 'expense' &&
        transDate.getMonth() === currentMonth &&
        transDate.getFullYear() === currentYear
      );
    })
    .reduce((sum, t) => sum + t.amount, 0);
}

export function getAccountTypeLabel(type: 'personal' | 'business'): string {
  return type === 'personal' ? '개인' : '사업';
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(d);
}

export function formatShortDate(date: string | Date): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
  }).format(d);
}
