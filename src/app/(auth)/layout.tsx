import type { ReactNode } from "react";
import { Layers } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">

      <header className="flex justify-end p-6">
        <LanguageSwitcher />
      </header>

      <main className="flex flex-1 items-center justify-center px-4 pb-20">
        <div className="w-full max-w-md">

          <div
            className="mb-8 flex items-center justify-center gap-3"
            dir="ltr"
          >
            <Layers
              size={42}
              className="text-teal-700"
            />

            <span className="text-4xl font-bold text-gray-800">
              Arkilivo
            </span>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            {children}
          </div>

        </div>
      </main>

    </div>
  );
}