import Link from "next/link";
import { Layers, UserCircle } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getLanguage } from "@/lib/language";

const profileNames = {
  en: "Profile",
  fi: "Profiili",
  ar: "الملف الشخصي",
};

export default async function Header() {
  const language = await getLanguage();

  return (
    <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-6 py-2">
      <Link
        href="/dashboard"
        className="flex items-center gap-2"
        dir="ltr"
      >
        <Layers className="h-7 w-7 text-teal-700" />

        <span className="text-xl font-bold text-gray-800">
          Arkilivo
        </span>
      </Link>

      <div className="flex flex-wrap items-center gap-5">
        <LanguageSwitcher />

        <Link
          href="/profile"
          className="flex items-center gap-2 text-gray-600 hover:text-teal-700"
        >
          <UserCircle size={26} />

          <span>{profileNames[language]}</span>
        </Link>
      </div>
    </header>
  );
}