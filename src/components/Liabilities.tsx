'use client';

import { Liability } from '@/types';
import { formatCurrency, getAccountTypeLabel } from '@/lib/utils';
import { Trash2, Edit2 } from 'lucide-react';

interface LiabilitiesProps {
  liabilities: Liability[];
  onEdit?: (liability: Liability) => void;
  onDelete?: (id: string) => void;
}

export function Liabilities({
  liabilities,
  onEdit,
  onDelete,
}: LiabilitiesProps) {
  const personalLiabilities = liabilities.filter(
    (l) => l.account_type === 'personal'
  );
  const businessLiabilities = liabilities.filter(
    (l) => l.account_type === 'business'
  );

  const renderLiabilityList = (
    liabs: Liability[],
    title: string,
    bgColor: string
  ) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-2">
        {liabs.length > 0 ? (
          liabs.map((liability) => (
            <div
              key={liability.id}
              className={`${bgColor} rounded-lg p-4 flex items-center justify-between`}
            >
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{liability.name}</p>
                <p className="text-sm text-gray-600">
                  {liability.type} • 금리: {liability.interest_rate}% •{' '}
                  {getAccountTypeLabel(liability.account_type)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="text-lg font-bold text-red-600">
                  {formatCurrency(liability.balance)}
                </p>
                <button
                  onClick={() => onEdit?.(liability)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition"
                >
                  <Edit2 className="w-4 h-4 text-gray-600" />
                </button>
                <button
                  onClick={() => onDelete?.(liability.id)}
                  className="p-2 hover:bg-red-100 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-sm">부채가 없습니다.</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">부채 관리</h2>
      {renderLiabilityList(personalLiabilities, '개인 부채', 'bg-red-50')}
      {renderLiabilityList(businessLiabilities, '사업 부채', 'bg-orange-50')}
    </div>
  );
}
