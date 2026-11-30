'use client';

import { useEffect, useState } from 'react';
import type { Patient } from '@/types';
import { checkStatus } from '@/lib/dateUtils';
import { StatCard, LoadingBlock, EmptyState, SectionHeader } from '@/components/ui';

export default function DashboardPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/patients')
      .then(r => r.json())
      .then(pRes => {
        setPatients(pRes.data ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // 計算慢箋統計
  const urgentPatients = patients.filter(p => {
    const s = checkStatus(p);
    return s.includes('🔴') || s.includes('❌');
  });
  const activePatients = patients.filter(p => !p.completed);

  // 需要注意的慢箋（前5筆）
  const urgentList = patients
    .filter(p => {
      const s = checkStatus(p);
      return s.includes('🔴') || s.includes('⚠️') || s.includes('❌');
    })
    .slice(0, 5)
    .map(p => ({ ...p, status: checkStatus(p) }));

  if (loading) {
    return <LoadingBlock />;
  }

  return (
    <div className="space-y-6">
      {/* 標題 */}
      <div>
        <h1 className="text-2xl font-bold text-[#0e141b]">首頁總覽</h1>
        <p className="text-sm text-[#4e7397] mt-1">立安藥局管理系統</p>
      </div>

      {/* 統計卡片 */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          label="追蹤中個案"
          value={activePatients.length}
          sub={`共 ${patients.length} 位`}
          color="blue"
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          }
        />
        <StatCard
          label="需領藥提醒"
          value={urgentPatients.length}
          sub="立即處理"
          color={urgentPatients.length > 0 ? 'red' : 'green'}
          icon={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 17H2a3 3 0 0 0 3-3V9a7 7 0 0 1 14 0v5a3 3 0 0 0 3 3zm-8.27 4a2 2 0 0 1-3.46 0"/>
            </svg>
          }
        />
      </div>

      {/* 主要內容區 */}
      <div className="grid grid-cols-1 gap-6">

        {/* 需要注意的慢箋 */}
        <div className="card">
          <SectionHeader title="需要處理的慢箋" href="/chronic-prescriptions" />
          {urgentList.length === 0 ? (
            <EmptyState icon="✅" message="目前沒有需要緊急處理的個案" />
          ) : (
            <div className="space-y-2">
              {urgentList.map((p) => (
                <div key={p.rowIndex} className="flex items-center justify-between py-2 border-b border-[#f1f5f9] last:border-0">
                  <div>
                    <span className="font-medium text-sm text-[#0e141b]">{p.name}</span>
                    <span className="text-xs text-[#4e7397] ml-2">{p.district}</span>
                  </div>
                  <span className="text-xs">{p.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
