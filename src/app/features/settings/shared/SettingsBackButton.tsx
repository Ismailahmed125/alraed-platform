import { ChevronRight } from 'lucide-react';

export const SettingsBackButton = ({ onClick }: { onClick?: () => void }) => (
  <button type="button" onClick={onClick} className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/8 px-4 py-3 text-sm font-black text-white transition hover:bg-white/12">
    <ChevronRight size={18} />
    الرجوع للإعدادات
  </button>
);