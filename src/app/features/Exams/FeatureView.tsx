import React from 'react';

interface ExamsProps {
  onTakeExam?: (id: number | null) => void;
  searchQuery?: string;
}

export const Exams: React.FC<ExamsProps> = ({ onTakeExam, searchQuery }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-slate-400">
      <span className="text-6xl">📝</span>
      <p className="text-xl font-bold mt-4">الامتحانات</p>
      <p className="text-sm mt-2">جاري تطوير هذا القسم</p>
    </div>
  );
};
