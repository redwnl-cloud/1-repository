'use client';

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const assetData = [
  {
    name: "현금",
    type: "예금",
    amount: "₩10,000,000",
    date: "2026-03-10",
    category: "개인",
    memo: "주거래은행",
  },
  {
    name: "사업장 건물",
    type: "부동산",
    amount: "₩200,000,000",
    date: "2026-03-10",
    category: "사업",
    memo: "임대 중",
  },
];

const liabilityData = [
  {
    name: "주택담보대출",
    type: "대출",
    amount: "₩100,000,000",
    maturity: "2030-12-31",
    balance: "₩80,000,000",
    rate: "3.2%",
    monthly: "₩1,000,000",
    repayDate: "2026-03-10",
    category: "개인",
  },
  {
    name: "사업자금대출",
    type: "대출",
    amount: "₩50,000,000",
    maturity: "2028-06-30",
    balance: "₩30,000,000",
    rate: "4.5%",
    monthly: "₩800,000",
    repayDate: "2026-03-10",
    category: "사업",
  },
];

export default function AssetsLiabilitiesPage() {
  const [tab, setTab] = useState("assets");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [assets, setAssets] = useState(assetData);
  const [liabilities, setLiabilities] = useState(liabilityData);

  // 폼 상태
  const [form, setForm] = useState({
    name: '',
    type: '',
    amount: '',
    date: '',
    maturity: '',
    balance: '',
    rate: '',
    monthly: '',
    repayDate: '',
    category: '개인',
    memo: '',
  });

  const openModalForNew = () => {
    setEditingIndex(null);
    setForm({
      name: '',
      type: '',
      amount: '',
      date: '',
      maturity: '',
      balance: '',
      rate: '',
      monthly: '',
      repayDate: '',
      category: '개인',
      memo: '',
    });
    setIsModalOpen(true);
  };

  const openModalForEdit = (index: number) => {
    setEditingIndex(index);
    if (tab === "assets") {
      const asset = assets[index];
      setForm({
        name: asset.name,
        type: asset.type,
        amount: asset.amount.replace('₩', '').replace(/,/g, ''),
        date: asset.date,
        maturity: '',
        balance: '',
        rate: '',
        monthly: '',
        repayDate: '',
        category: asset.category,
        memo: asset.memo,
      });
    } else {
      const liability = liabilities[index];
      setForm({
        name: liability.name,
        type: liability.type,
        amount: liability.amount.replace('₩', '').replace(/,/g, ''),
        date: '',
        maturity: liability.maturity,
        balance: liability.balance.replace('₩', '').replace(/,/g, ''),
        rate: liability.rate.replace('%', ''),
        monthly: liability.monthly.replace('₩', '').replace(/,/g, ''),
        repayDate: liability.repayDate,
        category: liability.category,
        memo: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingIndex !== null) {
      // 수정
      if (tab === "assets") {
        const updatedAssets = [...assets];
        updatedAssets[editingIndex] = {
          name: form.name,
          type: form.type,
          amount: `₩${parseInt(form.amount).toLocaleString()}`,
          date: form.date,
          category: form.category,
          memo: form.memo,
        };
        setAssets(updatedAssets);
      } else {
        const updatedLiabilities = [...liabilities];
        updatedLiabilities[editingIndex] = {
          name: form.name,
          type: form.type,
          amount: `₩${parseInt(form.amount).toLocaleString()}`,
          maturity: form.maturity,
          balance: `₩${parseInt(form.balance).toLocaleString()}`,
          rate: `${form.rate}%`,
          monthly: `₩${parseInt(form.monthly).toLocaleString()}`,
          repayDate: form.repayDate,
          category: form.category,
        };
        setLiabilities(updatedLiabilities);
      }
    } else {
      // 추가
      if (tab === "assets") {
        const newAsset = {
          name: form.name,
          type: form.type,
          amount: `₩${parseInt(form.amount).toLocaleString()}`,
          date: form.date,
          category: form.category,
          memo: form.memo,
        };
        setAssets([...assets, newAsset]);
      } else {
        const newLiability = {
          name: form.name,
          type: form.type,
          amount: `₩${parseInt(form.amount).toLocaleString()}`,
          maturity: form.maturity,
          balance: `₩${parseInt(form.balance).toLocaleString()}`,
          rate: `${form.rate}%`,
          monthly: `₩${parseInt(form.monthly).toLocaleString()}`,
          repayDate: form.repayDate,
          category: form.category,
        };
        setLiabilities([...liabilities, newLiability]);
      }
    }
    setIsModalOpen(false);
    setEditingIndex(null);
  };

  const handleDelete = (index: number) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      if (tab === "assets") {
        setAssets(assets.filter((_, i) => i !== index));
      } else {
        setLiabilities(liabilities.filter((_, i) => i !== index));
      }
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">자산/부채 관리</h1>
      <div className="flex mb-4 border-b">
        <button
          className={`px-4 py-2 font-semibold ${
            tab === "assets"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500"
          }`}
          onClick={() => setTab("assets")}
        >
          자산
        </button>
        <button
          className={`px-4 py-2 font-semibold ${
            tab === "liabilities"
              ? "border-b-2 border-blue-500 text-blue-600"
              : "text-gray-500"
          }`}
          onClick={() => setTab("liabilities")}
        >
          부채
        </button>
      </div>

      {/* Add Button */}
      <div className="mb-6 flex justify-end">
        <button
          onClick={openModalForNew}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          {tab === "assets" ? "자산 등록" : "부채 등록"}
        </button>
      </div>

      {tab === "assets" ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">자산명</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">자산유형</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">현재금액</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">기준일</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">개인/사업</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">메모</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">액션</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => openModalForEdit(idx)}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">{asset.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{asset.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{asset.amount}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{asset.date}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{asset.category}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{asset.memo}</td>
                    <td className="px-6 py-4 text-sm" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDelete(idx)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">부채명</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">부채유형</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">부채금액</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">만기일</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">현재잔액</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">금리</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">월 상환액</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">상환일</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">개인/사업</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">액션</th>
                </tr>
              </thead>
              <tbody>
                {liabilities.map((liability, idx) => (
                  <tr
                    key={idx}
                    className="border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer"
                    onClick={() => openModalForEdit(idx)}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.type}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.amount}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.maturity}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.balance}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.rate}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.monthly}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.repayDate}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{liability.category}</td>
                    <td className="px-6 py-4 text-sm" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleDelete(idx)}
                        className="text-red-600 hover:text-red-800 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {editingIndex !== null ? (tab === "assets" ? "자산 수정" : "부채 수정") : (tab === "assets" ? "자산 등록" : "부채 등록")}
            </h2>
            <p className="text-gray-600 mb-4">
              {tab === "assets" ? "자산 정보를 입력하세요" : "부채 정보를 입력하세요"}
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {tab === "assets" ? "자산명" : "부채명"}
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {tab === "assets" ? "자산유형" : "부채유형"}
                </label>
                <input
                  type="text"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {tab === "assets" ? "현재금액" : "부채금액"}
                </label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                  required
                />
              </div>
              {tab === "assets" ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      기준일
                    </label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      메모
                    </label>
                    <input
                      type="text"
                      value={form.memo}
                      onChange={(e) => setForm({ ...form, memo: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      만기일
                    </label>
                    <input
                      type="date"
                      value={form.maturity}
                      onChange={(e) => setForm({ ...form, maturity: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      현재잔액
                    </label>
                    <input
                      type="number"
                      value={form.balance}
                      onChange={(e) => setForm({ ...form, balance: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      금리 (%)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={form.rate}
                      onChange={(e) => setForm({ ...form, rate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      월 상환액
                    </label>
                    <input
                      type="number"
                      value={form.monthly}
                      onChange={(e) => setForm({ ...form, monthly: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      상환일
                    </label>
                    <input
                      type="date"
                      value={form.repayDate}
                      onChange={(e) => setForm({ ...form, repayDate: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                      required
                    />
                  </div>
                </>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  개인/사업
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-700"
                >
                  <option value="개인">개인</option>
                  <option value="사업">사업</option>
                </select>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                >
                  {editingIndex !== null ? '수정' : '저장'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition"
                >
                  취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
