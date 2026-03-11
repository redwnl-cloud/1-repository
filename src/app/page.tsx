import { TrendingUp, TrendingDown, DollarSign, CreditCard, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  // Mock data for the dashboard
  const summaryData = {
    totalAssets: 28000000, // ₩28,000,000
    totalLiabilities: 8000000, // ₩8,000,000
    netWorth: 20000000, // ₩20,000,000
    monthlySurplus: 3200000, // ₩3,200,000
  };

  const recentTransactions = [
    {
      id: 1,
      description: '월급',
      amount: 3500000,
      type: 'income',
      date: '2026-03-01',
      category: '급여'
    },
    {
      id: 2,
      description: '식비',
      amount: -450000,
      type: 'expense',
      date: '2026-03-02',
      category: '식비'
    },
    {
      id: 3,
      description: '교통비',
      amount: -250000,
      type: 'expense',
      date: '2026-03-03',
      category: '교통비'
    },
    {
      id: 4,
      description: '부업 수입',
      amount: 800000,
      type: 'income',
      date: '2026-03-05',
      category: '부업'
    },
    {
      id: 5,
      description: '유틸리티',
      amount: -180000,
      type: 'expense',
      date: '2026-03-07',
      category: '공과금'
    },
  ];

  const goals = [
    {
      id: 1,
      name: '긴급자금',
      current: 5000000,
      target: 10000000,
      percentage: 50
    },
    {
      id: 2,
      name: '전세 보증금',
      current: 250000000,
      target: 500000000,
      percentage: 50
    },
    {
      id: 3,
      name: '연말 여행',
      current: 1200000,
      target: 3000000,
      percentage: 40
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">자산관리 대시보드</h1>
          <p className="text-gray-600 mt-2">재정 현황을 한눈에 확인하세요</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* 총자산 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">총자산</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {formatCurrency(summaryData.totalAssets)}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* 총부채 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">총부채</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {formatCurrency(summaryData.totalLiabilities)}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-full">
                <CreditCard className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          {/* 순자산 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">순자산</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {formatCurrency(summaryData.netWorth)}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          {/* 이번 달 잉여자금 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">이번 달 잉여자금</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {formatCurrency(summaryData.monthlySurplus)}
                </p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 최근 거래내역 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">최근 거래내역</h2>
              <Link href="/ledger">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  전체 보기
                </button>
              </Link>
            </div>

            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2 rounded-full ${
                      transaction.type === 'income'
                        ? 'bg-green-100'
                        : 'bg-red-100'
                    }`}>
                      {transaction.type === 'income' ? (
                        <ArrowUpRight className={`w-4 h-4 ${
                          transaction.type === 'income'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`} />
                      ) : (
                        <ArrowDownRight className={`w-4 h-4 ${
                          transaction.type === 'income'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`} />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-gray-500">
                        {transaction.category} • {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className={`font-semibold ${
                      transaction.type === 'income'
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : ''}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 목표 달성률 */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">목표 달성률</h2>
              <Link href="/goals">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  전체 보기
                </button>
              </Link>
            </div>

            <div className="space-y-6">
              {goals.map((goal) => (
                <div key={goal.id}>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-medium text-gray-700">{goal.name}</p>
                    <p className="text-sm font-semibold text-gray-900">
                      {goal.percentage}%
                    </p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${goal.percentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{formatCurrency(goal.current)}</span>
                    <span>{formatCurrency(goal.target)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}