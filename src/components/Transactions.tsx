'use client';

import { Transaction, Category } from '@/types';
import { formatCurrency, formatDate, getAccountTypeLabel } from '@/lib/utils';
import { Trash2, Edit2, TrendingUp, TrendingDown } from 'lucide-react';

interface TransactionsProps {
  transactions: Transaction[];
  categories: Category[];
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (id: string) => void;
}

export function Transactions({
  transactions,
  categories,
  onEdit,
  onDelete,
}: TransactionsProps) {
  const getCategoryName = (categoryId: string) => {
    return (
      categories.find((c) => c.id === categoryId)?.name || 'Unknown Category'
    );
  };

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">거래내역</h2>

      {sortedTransactions.length > 0 ? (
        <div className="space-y-2">
          {sortedTransactions.map((transaction) => {
            const isIncome = transaction.type === 'income';
            const category = categories.find(
              (c) => c.id === transaction.category_id
            );

            return (
              <div
                key={transaction.id}
                className={`${
                  isIncome ? 'bg-green-50' : 'bg-red-50'
                } rounded-lg p-4 flex items-center justify-between`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div
                    className={`${
                      isIncome ? 'bg-green-200' : 'bg-red-200'
                    } p-2 rounded-full`}
                  >
                    {isIncome ? (
                      <TrendingUp
                        className={`w-5 h-5 ${
                          isIncome ? 'text-green-600' : 'text-red-600'
                        }`}
                      />
                    ) : (
                      <TrendingDown
                        className={`w-5 h-5 ${
                          isIncome ? 'text-green-600' : 'text-red-600'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">
                      {getCategoryName(transaction.category_id)}
                    </p>
                    <p className="text-sm text-gray-600">
                      {transaction.description} •{' '}
                      {getAccountTypeLabel(transaction.account_type)} •{' '}
                      {formatDate(transaction.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p
                    className={`text-lg font-bold ${
                      isIncome ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {isIncome ? '+' : '-'}{' '}
                    {formatCurrency(transaction.amount)}
                  </p>
                  <button
                    onClick={() => onEdit?.(transaction)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition"
                  >
                    <Edit2 className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => onDelete?.(transaction.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-gray-500 text-sm">거래내역이 없습니다.</p>
      )}
    </div>
  );
}
