import React from 'react';

// Landing Pages
export const LandingPage: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🏠</span>
    <p className="text-xl font-bold mt-4">الصفحة الرئيسية</p>
  </div>
);

export const PublicContentPreviewPage: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">👁️</span>
    <p className="text-xl font-bold mt-4">معاينة المحتوى</p>
  </div>
);

export const TopStudentsPage: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🌟</span>
    <p className="text-xl font-bold mt-4">أفضل الطلاب</p>
  </div>
);

// Auth Forms
export const LoginForm: React.FC<{ onSuccess?: (token: string, user: any) => void; onRegisterClick?: () => void; onForgotClick?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🔐</span>
    <p className="text-xl font-bold mt-4">تسجيل الدخول</p>
  </div>
);

export const RegisterForm: React.FC<{ onSuccess?: (token: string, user: any) => void; onLoginClick?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">📝</span>
    <p className="text-xl font-bold mt-4">إنشاء حساب</p>
  </div>
);

export const ForgotPasswordForm: React.FC<{ onLoginClick?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🔑</span>
    <p className="text-xl font-bold mt-4">استرجاع كلمة المرور</p>
  </div>
);

// Student Features
export const Codes: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">💳</span>
    <p className="text-xl font-bold mt-4">تفعيل الأكواد</p>
  </div>
);

export const TeacherProfile: React.FC<{ onNavigate?: (tab: string) => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">👨‍🏫</span>
    <p className="text-xl font-bold mt-4">ملف المدرب</p>
  </div>
);

export const Account: React.FC<{ onNavigate?: (tab: string) => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">👤</span>
    <p className="text-xl font-bold mt-4">حسابي</p>
  </div>
);

export const ContactPage: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">📧</span>
    <p className="text-xl font-bold mt-4">تواصل معنا</p>
  </div>
);

// Admin Management Pages
export const ManageLessons: React.FC<{ searchQuery?: string }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">📚</span>
    <p className="text-xl font-bold mt-4">إدارة الدروس</p>
  </div>
);

export const ManageExams: React.FC<{ searchQuery?: string }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">✏️</span>
    <p className="text-xl font-bold mt-4">إدارة الامتحانات</p>
  </div>
);

export const ManageCodes: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🔐</span>
    <p className="text-xl font-bold mt-4">إدارة الأكواد</p>
  </div>
);

export const ManageSupervisors: React.FC = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🛡️</span>
    <p className="text-xl font-bold mt-4">إدارة المشرفين</p>
  </div>
);

// Settings Pages
export const SettingsPage: React.FC<{ onNavigate?: (tab: string) => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">⚙️</span>
    <p className="text-xl font-bold mt-4">الإعدادات</p>
  </div>
);

export const SettingsProfileDetailsPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">👁️</span>
    <p className="text-xl font-bold mt-4">بيانات الملف الشخصي</p>
  </div>
);

export const SettingsSecurityPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🔒</span>
    <p className="text-xl font-bold mt-4">الأمان</p>
  </div>
);

export const SettingsContactLinksPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🔗</span>
    <p className="text-xl font-bold mt-4">روابط التواصل</p>
  </div>
);

export const SettingsBrandingPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🎨</span>
    <p className="text-xl font-bold mt-4">العلامة التجارية</p>
  </div>
);

export const SettingsCertificatesPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">🎖️</span>
    <p className="text-xl font-bold mt-4">الشهادات</p>
  </div>
);

export const SettingsTermsPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">📄</span>
    <p className="text-xl font-bold mt-4">الشروط والأحكام</p>
  </div>
);

export const SettingsStudentReviewsPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">⭐</span>
    <p className="text-xl font-bold mt-4">تقييمات الطلاب</p>
  </div>
);

export const SettingsContactMessagesPage: React.FC<{ onBack?: () => void }> = () => (
  <div className="flex flex-col items-center justify-center py-20 text-slate-400">
    <span className="text-6xl">💌</span>
    <p className="text-xl font-bold mt-4">رسائل التواصل</p>
  </div>
);
