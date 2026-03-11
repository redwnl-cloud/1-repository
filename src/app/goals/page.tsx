'use client';

import { useState } from 'react';
import { Goals } from '@/components';
import { getLocalData } from '@/lib/supabase';
import { Goal } from '@/types';

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(getLocalData().goals || []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">목표 관리</h1>
      <Goals
        goals={goals}
        onDelete={(id) => {
          const updatedGoals = goals.filter((g) => g.id !== id);
          setGoals(updatedGoals);
        }}
      />
    </div>
  );
}
