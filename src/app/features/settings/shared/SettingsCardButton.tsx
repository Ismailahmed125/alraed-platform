import { ChevronLeft } from 'lucide-react';

export const SettingsCardButton = ({ title, description, icon: Icon, onClick, badge, accent }: { title: string; description: string; icon: any; onClick?: () => void; badge?: string; accent?: string }) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 text-right transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/25 hover:bg-white/[0.1]"
  >
    <div className={`absolute inset-0 opacity-80 bg-gradient-to-br ${accent || 'from-blue-500/20 via-cyan-400/10 to-transparent'}`} />
    <div className="relative flex items-start gap-4">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.4rem] border border-white/10 bg-slate-950/50 text-sky-200 shadow-[0_12px_24px_rgba(2,6,23,.18)]">
        <Icon size={24} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-black text-white">{title}</h3>
          {badge ? <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-2.5 py-1 text-[11px] font-black text-sky-100">{badge}</span> : null}
        </div>
        <p className="mt-2 text-sm leading-7 text-slate-300">{description}</p>
        <div className="mt-4 inline-flex items-center gap-2 text-sm font-black text-sky-200">
          فتح الصفحة
          <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-1" />
        </div>
      </div>
    </div>
  </button>
);