'use client';

import { useState, useEffect } from 'react';
import { Trash2, Plus } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface LedgerEntry {
  id: number;
  date: string;
  type: 'income' | 'expense';
  category: string;
  amount: number;
  paymentMethod: string;
  memo: string;
  accountType: 'personal' | 'business';
}

export default function LedgerPage() {
  const [month, setMonth] = useState('2026-03');
  const [category, setCategory] = useState('all');
  const [type, setType] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // form state
  const [form, setForm] = useState({
    date: '',
    type: 'income',
    category: '',
    amount: '',
    paymentMethod: '',
    memo: '',
    accountType: 'personal',
  });

  const openModalForNew = () => {
    setEditingId(null);
    setForm({
      date: '',
      type: 'income',
      category: '',
      amount: '',
      paymentMethod: '',
      memo: '',
      accountType: 'personal',
    });
    setIsModalOpen(true);
  };

  const openModalForEdit = (entry: LedgerEntry) => {
    setEditingId(entry.id);
    setForm({
      date: entry.date,
      type: entry.type,
      category: entry.category,
      amount: String(entry.amount),
      paymentMethod: entry.paymentMethod,
      memo: entry.memo,
      accountType: entry.accountType,
    });
    setIsModalOpen(true);
  };

  const saveEntry = async () => {
    const updated: LedgerEntry = {
      id: editingId ?? (entries.length ? Math.max(...entries.map(e => e.id)) + 1 : 1),
      date: form.date,
      type: form.type as 'income' | 'expense',
      category: form.category,
      amount: Number(form.amount),
      paymentMethod: form.paymentMethod,
      memo: form.memo,
      accountType: form.accountType as 'personal' | 'business',
    };

    try {
      let newEntries: LedgerEntry[];
      if (editingId !== null) {
        newEntries = entries.map(e => (e.id === editingId ? updated : e));
      } else {
        newEntries = [...entries, updated];
      }
      
      // Immediately save to localStorage
      localStorage.setItem('ledger_entries', JSON.stringify(newEntries));
      setEntries(newEntries);
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to save entry:', error);
      alert('거래 저장에 실패했습니다.');
    }
  };

  const removeEntry = async (id: number) => {
    const confirmDelete = window.confirm('해당 거래를 삭제할까요?');
    if (confirmDelete) {
      try {
        const newEntries = entries.filter((e) => e.id !== id);
        // Immediately save to localStorage
        localStorage.setItem('ledger_entries', JSON.stringify(newEntries));
        setEntries(newEntries);
        window.alert('삭제되었습니다.');
      } catch (error) {
        console.error('Failed to delete entry:', error);
        alert('거래 삭제에 실패했습니다.');
      }
    }
  };

  // Ledger entries state
  const [entries, setEntries] = useState<LedgerEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage on mount
  useEffect(() => {
    const loadEntries = async () => {
      setIsLoading(true);
      try {
        const savedEntries = localStorage.getItem('ledger_entries');
        if (savedEntries) {
          setEntries(JSON.parse(savedEntries));
        }
      } catch (error) {
        console.error('Failed to load entries:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadEntries();
  }, []);

  // Save to localStorage as backup whenever entries change
  useEffect(() => {
    if (entries.length > 0) {
      localStorage.setItem('ledger_entries', JSON.stringify(entries));
    }
  }, [entries]);

  // Save on page unload to ensure data persistence
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (entries.length > 0) {
        localStorage.setItem('ledger_entries', JSON.stringify(entries));
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [entries]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const filteredEntries = entries.filter(entry => {
    const entryMonth = entry.date.slice(0, 7);
    const monthMatch = month === 'all' || entryMonth === month;
    const categoryMatch = category === 'all' || entry.category === category;
    const typeMatch = type === 'all' || entry.type === type;
    return monthMatch && categoryMatch && typeMatch;
  });

  // pagination calculations
  const pageCount = Math.max(1, Math.ceil(filteredEntries.length / itemsPerPage));
  const pagedEntries = filteredEntries.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const incomeCategories = ['급여','부수입','사업수입','환급','기타수입'];
  const expenseCategories = ['식비','교통','카페','유흥','쇼핑','통신','보험','사업비','기타지출'];
  const paymentMethods = ['카드','현금(체크카드)','계좌이체'];
  
  // combined for filter when type is all
  const allCategories = [...incomeCategories, ...expenseCategories];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">가계부</h1>
        <p className="text-gray-600 mt-2">수입과 지출 내역을 월별로 관리</p>
      </div>

      {/* Filter & Action Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          {/* Month Dropdown */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              월별
            </label>
            <select
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
            >
              <option value="all">전체 월</option>
              <option value="2026-03">2026년 3월</option>
              <option value="2026-02">2026년 2월</option>
              <option value="2026-01">2026년 1월</option>
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              카테고리
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
            >
              <option value="all">전체</option>
              {(type === 'all'
                ? allCategories
                : type === 'income'
                ? incomeCategories
                : expenseCategories
              ).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Type Dropdown */}
          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              구분
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700"
            >
              <option value="all">전체</option>
              <option value="income">수입</option>
              <option value="expense">지출</option>
            </select>
          </div>

          {/* Add Transaction Button */}
          <div className="w-full sm:w-auto">
            <label className="block text-sm font-medium text-gray-700 mb-2 invisible">
              Action
            </label>
            <button onClick={openModalForNew} className="w-full sm:w-auto flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <Plus className="w-4 h-4" />
              거래 추가
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      {filteredEntries.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 rounded-lg border border-green-200 p-6">
            <p className="text-sm font-medium text-green-800">총 수입</p>
            <p className="text-2xl font-bold text-green-600 mt-2">
              {formatCurrency(
                filteredEntries
                  .filter((e) => e.type === 'income')
                  .reduce((sum, e) => sum + e.amount, 0)
              )}
            </p>
          </div>
          <div className="bg-red-50 rounded-lg border border-red-200 p-6">
            <p className="text-sm font-medium text-red-800">총 지출</p>
            <p className="text-2xl font-bold text-red-600 mt-2">
              {formatCurrency(
                filteredEntries
                  .filter((e) => e.type === 'expense')
                  .reduce((sum, e) => sum + e.amount, 0)
              )}
            </p>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  날짜
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  구분
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  카테고리
                </th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
                  금액
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  결제수단
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  메모
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  개인/사업
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-900">
                  삭제
                </th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center">
                    <p className="text-gray-500 text-sm">로딩 중...</p>
                  </td>
                </tr>
              ) : pagedEntries.length > 0 ? (
                pagedEntries.map((entry) => (
                  <tr
                    key={entry.id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => openModalForEdit(entry)}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {formatDate(entry.date)}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          entry.type === 'income'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {entry.type === 'income' ? '수입' : '지출'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {entry.category}
                    </td>
                    <td
                      className={`px-6 py-4 text-sm font-semibold text-right ${
                        entry.type === 'income'
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {entry.type === 'income' ? '+' : '-'}
                      {formatCurrency(Math.abs(entry.amount))}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {entry.paymentMethod}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                      {entry.memo}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                          entry.accountType === 'personal'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {entry.accountType === 'personal' ? '개인' : '사업'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeEntry(entry.id);
                          }}
                          className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center">
                    <p className="text-gray-500 text-sm">
                      해당하는 거래내역이 없습니다.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination controls */}
      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <span>페이지당 항목:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="px-2 py-1 border border-gray-300 rounded"
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-1">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            &lt;
          </button>
          <span>
            {currentPage}/{pageCount}
          </span>
          <button
            disabled={currentPage === pageCount}
            onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            &gt;
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {editingId !== null ? '거래 수정' : '거래 추가'}
            </h2>
            <p className="text-gray-600 mb-4">수입 또는 지출 내역을 입력하세요</p>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  날짜
                </label>
                <input
                  type="date"
                  placeholder="날짜를 선택하세요"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  구분
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value as 'income' | 'expense' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                >
                  <option value="income">수입</option>
                  <option value="expense">지출</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  카테고리
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring=2 focus:ring-blue-500 text-gray-700"
                >
                  <option value="">선택</option>
                  {(form.type === 'income' ? incomeCategories : expenseCategories).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  금액
                </label>
                <input
                  type="number"
                  placeholder="금액을 입력하세요"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  결제수단
                </label>
                <select
                  value={form.paymentMethod}
                  onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                >
                  <option value="">선택</option>
                  {paymentMethods.map((pm) => (
                    <option key={pm} value={pm}>
                      {pm}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  메모
                </label>
                <input
                  type="text"
                  placeholder="메모를 입력하세요"
                  value={form.memo}
                  onChange={(e) => setForm({ ...form, memo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-700"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  개인/사업
                </label>
                <select
                  value={form.accountType}
                  onChange={(e) => setForm({ ...form, accountType: e.target.value as 'personal' | 'business' })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                >
                  <option value="personal">개인</option>
                  <option value="business">사업</option>
                </select>
              </div>
            </form>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingId(null);
                }}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                취소
              </button>
              <button
                onClick={saveEntry}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {editingId !== null ? '수정' : '저장'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
