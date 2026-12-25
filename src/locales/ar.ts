import type { Translations } from "./en";

const ar: Translations = {
  common: {
    save: "حفظ",
    cancel: "إلغاء",
    edit: "تعديل",
    delete: "حذف",
    add: "إضافة",
    back: "رجوع",
  },

  navigation: {
    workspace: "مساحة العمل",
    dashboard: "لوحة التحكم",
    medication: "الأدوية",
    print: "الطباعة",
    profile: "الملف الشخصي",
    settings: "الإعدادات",
  },

  auth: {
    login: "تسجيل الدخول",
    register: "إنشاء حساب",
    logout: "تسجيل الخروج",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    showPassword: "إظهار كلمة المرور",
    hidePassword: "إخفاء كلمة المرور",
    noAccount: "ليس لديك حساب؟",
    confirmPassword: "تأكيد كلمة المرور",
    passwordMismatch: "كلمتا المرور غير متطابقتين",
    alreadyHaveAccount: "لديك حساب بالفعل؟",

    preview:
      "هذه معاينة فقط. تسجيل الدخول وإنشاء الحساب غير مفعّلين حالياً.",

passwordRules: {
  length: "الطول الحالي / الحد الأدنى",
  letter: "حرف إنجليزي كبير واحد على الأقل (A-Z)",
  digit: "رقم واحد على الأقل من 0 إلى 9",
  symbol: "رمز خاص واحد على الأقل (! @ # $ %)",
  englishOnly: "أحرف إنجليزية وأرقام ورموز إنجليزية فقط",
  email: "تجنب 3 خانات متتالية من بريدك الإلكتروني",
},
  },
};

export default ar;