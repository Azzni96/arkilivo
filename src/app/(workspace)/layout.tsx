import type { ReactNode } from "react";

import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";

import { getTranslations } from "@/lib/translations";

export default async function WorkspaceLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getTranslations();

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <div className="flex flex-1 flex-col md:flex-row">
        <Sidebar navigation={t.navigation} />

        <main className="min-w-0 flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}