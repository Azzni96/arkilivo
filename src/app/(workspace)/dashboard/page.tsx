import { getLanguage } from "@/lib/language";

const titles = {
  en: "Dashboard",
  fi: "Etusivu",
  ar: "لوحة التحكم",
};

export default async function DashboardPage() {
  const language = await getLanguage();

  return (
    <h1 className="text-3xl font-bold">
      {titles[language]}
    </h1>
  );
}