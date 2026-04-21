import { useAuth } from '../../../../hooks/useAuth';
import { Key, User } from 'lucide-react';
import { SectionHeader, SurfaceCard, ThemeToggleButton } from '../shared/ui';
import { SettingsCardButton } from '../shared/SettingsCardButton';
import { settingsSectionsMeta } from '../shared/settingsSectionsMeta';

export const SettingsPage = ({ onNavigate }: { onNavigate?: (tab: string) => void }) => {
  const { user } = useAuth();
  const isStaff = user?.role === 'admin' || user?.role === 'supervisor';

  return (
    <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
      <SectionHeader
        eyebrow={isStaff ? 'لوحة تحكم منظمة' : 'إدارة الحساب'}
        title={isStaff ? 'إعدادات المنصة' : 'إعدادات الحساب'}
        description={isStaff ? 'كل قسم أصبح في صفحة مستقلة حتى تفتح الجزء المطلوب فقط بدون زحمة أو تشتيت.' : 'افتح القسم المطلوب من الأزرار التالية لإدارة حسابك بشكل أسهل.'}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <SettingsCardButton title="أمان الحساب" description="تغيير كلمة المرور، تسجيل الخروج، وحذف الحساب بعيداً عن باقي الإعدادات." icon={Key} onClick={() => onNavigate?.('settings-security')} accent="from-blue-500/25 via-cyan-400/15 to-transparent" />
        <SettingsCardButton title={isStaff ? 'بيانات المدرس' : 'البيانات الشخصية'} description={isStaff ? 'اسم المدرس، الهاتف، البريد، والنوع في صفحة مستقلة بعيداً عن صفحة الصورة.' : 'تعديل بيانات الطالب من الإعدادات، بينما تبقى صفحة الملف الشخصي مخصصة للصور فقط.'} icon={User} onClick={() => onNavigate?.('settings-profile')} accent="from-violet-500/25 via-sky-400/15 to-transparent" />
        {isStaff ? settingsSectionsMeta.filter((item) => !['settings-security', 'settings-profile'].includes(item.id)).map((item) => (
          <div key={item.id}>
            <SettingsCardButton title={item.title} description={item.description} icon={item.icon} onClick={() => onNavigate?.(item.id)} accent={item.accent} badge={item.id === 'landing-page-editor' ? 'جديد' : undefined} />
          </div>
        )) : null}
      </div>

      <SurfaceCard className="p-5 md:p-6 lg:p-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-black text-white">المظهر العام للمنصة</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">الوضع الليلي يحافظ على الهوية الحالية كما هي، بينما الوضع النهاري يقدّم نسخة فاتحة احترافية مع نفس اللغة البصرية ودعم العربية وRTL.</p>
          </div>
          <ThemeToggleButton className="self-start md:self-auto" />
        </div>
      </SurfaceCard>

      <SurfaceCard className="p-5 md:p-6 lg:p-7">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg md:text-xl font-black text-white">شكل أحدث على الموبايل والتابلت</h3>
            <p className="mt-2 text-sm leading-7 text-slate-300">تم تجهيز الإعدادات لتشتغل على صفحات مستقلة، وده بيسهّل الحركة من الموبايل بدون سكرول طويل أو أقسام متداخلة.</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-slate-200">اختر القسم المطلوب واشتغل عليه مباشرة</div>
        </div>
      </SurfaceCard>
    </div>
  );
};