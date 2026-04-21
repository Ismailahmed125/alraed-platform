import { useTheme } from '../../../../theme';
import { SunMedium, MoonStar } from 'lucide-react';

export const SurfaceCard = ({ children, className = '' }: any) => (
  <div className={`fresh-card rounded-[2rem] text-slate-100 soft-animated-border ${className}`.trim()}>{children}</div>
);

export const SectionHeader = ({ eyebrow, title, description, action }: any) => (
  <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
    <div>
      {eyebrow ? <p className="text-sky-300 font-black mb-2 tracking-wide">{eyebrow}</p> : null}
      <h2 className="text-2xl md:text-4xl font-black text-white leading-tight">{title}</h2>
      {description ? <p className="text-slate-300 leading-7 mt-3 max-w-3xl">{description}</p> : null}
    </div>
    {action ? <div className="lg:text-left">{action}</div> : null}
  </div>
);

export const ThemeToggleButton = ({ compact = false, className = '' }: { compact?: boolean; className?: string }) => {
  const { theme, resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
      aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/6 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/12 ${compact ? 'h-11 w-11 px-0' : 'px-4 py-3'} ${className}`.trim()}
    >
      <span className={`inline-flex items-center justify-center rounded-xl ${compact ? 'h-10 w-10' : 'h-9 w-9'} bg-gradient-to-br ${isDark ? 'from-amber-300/30 via-orange-300/20 to-transparent text-amber-100' : 'from-slate-200/70 via-slate-100/70 to-white text-slate-700'}`}>
        {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
      </span>
      {!compact ? (
        <span className="flex flex-col items-start text-right leading-none">
          <span className="text-[10px] font-black text-slate-300">{theme === 'dark' ? 'الوضع الحالي' : 'اختر المظهر'}</span>
          <span className="mt-1 text-sm font-black text-white">{isDark ? 'ليلي' : 'نهاري'}</span>
        </span>
      ) : null}
    </button>
  );
};