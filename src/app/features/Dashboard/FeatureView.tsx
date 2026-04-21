import React from 'react';

interface DashboardProps {
  onWatch?: (lesson: any) => void;
  onNavigate?: (tab: string) => void;
  onTakeExam?: (id: number | null) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onWatch, onNavigate, onTakeExam }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
      <span className="text-6xl">📊</span>
      <p className="text-xl font-bold mt-4">لوحة التحكم</p>
      <p className="text-sm mt-2">جاري تطوير هذا القسم</p>
    </div>
  );
};

export const AdminStats: React.FC<DashboardProps> = ({ onWatch, onNavigate, onTakeExam }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
      <span className="text-6xl">📈</span>
      <p className="text-xl font-bold mt-4">إحصائيات الأدمن</p>
      <p className="text-sm mt-2">جاري تطوير هذا القسم</p>
    </div>
  );
};
