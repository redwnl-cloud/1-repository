import { createClient } from '@supabase/supabase-js';
import { LocalData } from '@/types';

// 로컬 테스트 환경에서는 Supabase 클라이언트 초기화하지 않음
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = 
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// 로컬 테스트용 Mock 데이터
const mockData: LocalData = {
  accounts: [
    {
      id: '1',
      name: '국민은행 통장',
      type: 'checking',
      balance: 5000000,
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: '삼성증권 계좌',
      type: 'investment',
      balance: 15000000,
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      name: '사업자 통장',
      type: 'checking',
      balance: 8000000,
      account_type: 'business',
      created_at: new Date().toISOString(),
    },
  ],
  liabilities: [
    {
      id: '1',
      name: '신용카드 A',
      type: 'credit_card',
      balance: 800000,
      interest_rate: 12.5,
      account_type: 'personal',
      due_date: '2026-03-25',
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: '주택담보대출',
      type: 'mortgage',
      balance: 300000000,
      interest_rate: 3.8,
      account_type: 'personal',
      due_date: '2056-03-09',
      created_at: new Date().toISOString(),
    },
  ],
  categories: [
    { id: '1', name: '급여', type: 'income', color: '#10b981' },
    { id: '2', name: '부업', type: 'income', color: '#3b82f6' },
    { id: '3', name: '식비', type: 'expense', color: '#ef4444' },
    { id: '4', name: '교통비', type: 'expense', color: '#f97316' },
    { id: '5', name: '유틸리티', type: 'expense', color: '#8b5cf6' },
    { id: '6', name: '여가', type: 'expense', color: '#ec4899' },
  ],
  transactions: [
    {
      id: '1',
      category_id: '1',
      amount: 3500000,
      type: 'income',
      description: '3월 월급',
      date: '2026-03-01',
      account_id: '1',
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      category_id: '3',
      amount: 450000,
      type: 'expense',
      description: '3월 식비',
      date: '2026-03-09',
      account_id: '1',
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
    {
      id: '3',
      category_id: '4',
      amount: 250000,
      type: 'expense',
      description: '3월 교통비',
      date: '2026-03-09',
      account_id: '1',
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
  ],
  goals: [
    {
      id: '1',
      name: '긴급자금(3개월)',
      target_amount: 10000000,
      current_amount: 5000000,
      target_date: '2026-12-31',
      status: 'active',
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
    {
      id: '2',
      name: '전세 보증금',
      target_amount: 500000000,
      current_amount: 250000000,
      target_date: '2027-12-31',
      status: 'active',
      account_type: 'personal',
      created_at: new Date().toISOString(),
    },
  ],
};

// 로컬 저장소 초기화
function initializeLocalStorage() {
  if (typeof window !== 'undefined') {
    if (!localStorage.getItem('assetManager_data')) {
      localStorage.setItem('assetManager_data', JSON.stringify(mockData));
    }
  }
}

export function getLocalData(): LocalData {
  if (typeof window === 'undefined') return mockData;
  initializeLocalStorage();
  const data = localStorage.getItem('assetManager_data');
  return data ? JSON.parse(data) : mockData;
}

export function saveLocalData(data: LocalData) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('assetManager_data', JSON.stringify(data));
  }
}
