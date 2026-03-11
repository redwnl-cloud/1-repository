'use client';

import { DashboardStats } from '@/types';
import { formatCurrency } from '@/lib/utils';
import { TrendingUp, TrendingDown, Target, Wallet } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  className?: string;
}

function StatCard({ label, value, icon, className = '' }: StatCardProps) {
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">
            {formatCurrency(value)}
          </p>
        </div>
        <div className="text-blue-500 opacity-20">{icon}</div>
      </div>
    </div>
  );
}

interface DashboardProps {
  stats: DashboardStats;
}

export function Dashboard({ stats }: DashboardProps) {
  return (
    <div className="space-y-6">
      {/* 핵심 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="총 자산"
          value={stats.total_assets}
          icon={<Wallet className="w-12 h-12" />}
          className="border-l-green-500"
        />
        <StatCard
          label="총 부채"
          value={stats.total_liabilities}
          icon={<TrendingDown className="w-12 h-12" />}
          className="border-l-red-500"
        />
        <StatCard
          label="순자산"
          value={stats.net_assets}
          icon={<Target className="w-12 h-12" />}
          className={`border-l-${stats.net_assets >= 0 ? 'blue' : 'yellow'}-500`}
        />
        <StatCard
          label="월 잉여자금"
          value={stats.monthly_surplus}
          icon={<TrendingUp className="w-12 h-12" />}
          className={`border-l-${stats.monthly_surplus >= 0 ? 'green' : 'red'}-500`}
        />
      </div>

      {/* 월 수입/지출 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">월 수입</h3>
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-green-600">
            {formatCurrency(stats.monthly_income)}
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">월 지출</h3>
            <TrendingDown className="w-6 h-6 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-red-600">
            {formatCurrency(stats.monthly_expense)}
          </p>
        </div>
      </div>

      {/* 목표 진행률 */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">목표 진행률</h3>
        <div className="space-y-4">
          {stats.goals_progress.length > 0 ? (
            stats.goals_progress.map((goal) => (
              <div key={goal.id}>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium text-gray-700">{goal.name}</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {goal.progress_percentage}%
                  </p>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{ width: `${goal.progress_percentage}%` }}
                  ></div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm">설정된 목표가 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}
