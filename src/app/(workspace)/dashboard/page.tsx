import { getTranslations } from "@/lib/translations";

export default async function DashboardPage() {
  const t = await getTranslations();

  return (
    <h1 className="text-3xl font-bold">
      {t.navigation.dashboard}
    </h1>
  );
}