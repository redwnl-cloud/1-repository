'use client';

import { Account } from '@/types';
import { formatCurrency, getAccountTypeLabel } from '@/lib/utils';
import { Trash2, Edit2 } from 'lucide-react';

interface AccountsProps {
  accounts: Account[];
  onEdit?: (account: Account) => void;
  onDelete?: (id: string) => void;
}

export function Accounts({ accounts, onEdit, onDelete }: AccountsProps) {
  const personalAccounts = accounts.filter(
    (a) => a.account_type === 'personal'
  );
  const businessAccounts = accounts.filter(
    (a) => a.account_type === 'business'
  );

  const renderAccountList = (
    accs: Account[],
    title: string,
    bgColor: string
  ) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-2">
        {accs.length > 0 ? (
          accs.map((account) => (
            <div
              key={account.id}
              className={`${bgColor} rounded-lg p-4 flex items-center justify-between`}
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{account.name}</p>
                <p className="text-sm text-gray-600">
                  {account.type} • {getAccountTypeLabel(account.account_type)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg font-bold text-gray-900">
                  {formatCurrency(account.balance)}
                </p>
                <button
                  onClick={() => onEdit?.(account)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4 text-gray-600" />
                </button>
                <button
                  onClick={() => onDelete?.(account.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">계정이 없습니다.</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">자산 관리</h2>
      {renderAccountList(personalAccounts, '개인 계정', 'bg-blue-50')}
      {renderAccountList(businessAccounts, '사업 계정', 'bg-purple-50')}
    </div>
  );
}
