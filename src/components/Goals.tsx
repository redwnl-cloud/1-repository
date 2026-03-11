'use client';

import { Goal } from '@/types';
import { formatCurrency, calculateGoalProgress, getAccountTypeLabel, formatDate } from '@/lib/utils';
import { Trash2, Edit2, CheckCircle2, Clock } from 'lucide-react';

interface GoalsProps {
  goals: Goal[];
  onEdit?: (goal: Goal) => void;
  onDelete?: (id: string) => void;
}

export function Goals({ goals, onEdit, onDelete }: GoalsProps) {
  const activeGoals = goals.filter((g) => g.status === 'active');
  const completedGoals = goals.filter((g) => g.status === 'completed');

  const renderGoalList = (
    gls: Goal[],
    title: string,
    showStatus: boolean = false
  ) => (
    <div className="mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-4">
        {gls.length > 0 ? (
          gls.map((goal) => {
            const progress = calculateGoalProgress(
              goal.current_amount,
              goal.target_amount
            );

            return (
              <div
                key={goal.id}
                className={`${
                  goal.status === 'completed' ? 'bg-green-50' : 'bg-blue-50'
                } rounded-lg p-4`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900">
                        {goal.name}
                      </p>
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                        {getAccountTypeLabel(goal.account_type)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      목표 기한: {formatDate(goal.target_date)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit?.(goal)}
                      className="p-2 hover:bg-gray-200 rounded-lg transition"
                    >
                      <Edit2 className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      onClick={() => onDelete?.(goal.id)}
                      className="p-2 hover:bg-red-100 rounded-lg transition"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {formatCurrency(goal.current_amount)} /{' '}
                      {formatCurrency(goal.target_amount)}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`${
                        goal.status === 'completed'
                          ? 'bg-green-500'
                          : 'bg-blue-500'
                      } h-3 rounded-full transition-all`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 text-sm">목표가 없습니다.</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">목표 관리</h2>
      {renderGoalList(activeGoals, '진행 중인 목표')}
      {completedGoals.length > 0 && renderGoalList(completedGoals, '완료된 목표')}
    </div>
  );
}
