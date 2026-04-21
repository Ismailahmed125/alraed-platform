import { Key, User, Phone, Trophy, LayoutDashboard, Globe, Users, Star, MessageSquare } from 'lucide-react';

export const settingsSectionsMeta = [
  { id: 'settings-security', title: 'أمان الحساب', description: 'تغيير كلمة المرور، تسجيل الخروج، وحذف الحساب في صفحة مستقلة.', icon: Key, accent: 'from-blue-500/30 via-cyan-400/20 to-transparent' },
  { id: 'settings-profile', title: 'البيانات الشخصية', description: 'تعديل بيانات الحساب من صفحة مستقلة بعيداً عن صفحة الصور والملف الشخصي.', icon: User, accent: 'from-violet-500/30 via-sky-400/20 to-transparent' },
  { id: 'settings-contact', title: 'روابط التواصل', description: 'إدارة واتساب والهاتف والسوشيال وروابط التواصل الظاهرة للطلاب.', icon: Phone, accent: 'from-emerald-500/25 via-cyan-400/15 to-transparent' },
  { id: 'settings-certificates', title: 'إعدادات الشهادات', description: 'قالب الشهادة وجوائز المراكز الأولى والنصوص الافتراضية.', icon: Trophy, accent: 'from-amber-500/25 via-orange-400/15 to-transparent' },
  { id: 'settings-terms', title: 'إعدادات الترم الحالي', description: 'تحديد هل المنصة تعرض الترم الأول فقط أو الثاني فقط أو الاثنين معًا.', icon: LayoutDashboard, accent: 'from-cyan-500/25 via-blue-500/15 to-transparent' },
  { id: 'landing-page-editor', title: 'تعديل هوية المنصة', description: 'واجهة موحدة لهوية المنصة، شاشة تسجيل الدخول، وأهم النصوص الأساسية بدون تكرار بين الأقسام.', icon: Globe, accent: 'from-sky-500/30 via-blue-500/20 to-transparent' },
  { id: 'manage-supervisors', title: 'إدارة المشرفين', description: 'إضافة وحذف المشرفين من داخل الإعدادات بدل ظهورهم في القائمة الجانبية.', icon: Users, accent: 'from-slate-500/25 via-slate-300/10 to-transparent' },
  { id: 'settings-student-reviews', title: 'آراء الطلاب', description: 'مراجعة الآراء القادمة من الواجهة واعتمادها أو رفضها أو تثبيتها أو حذفها.', icon: Star, accent: 'from-amber-500/25 via-yellow-400/15 to-transparent' },
  { id: 'settings-contact-messages', title: 'رسائل تواصل معنا', description: 'صفحة مستقلة تعرض كل الرسائل المرسلة من الصفحة الرئيسية مع التحكم في حالتها.', icon: MessageSquare, accent: 'from-amber-500/25 via-orange-400/15 to-transparent' },
] as const;