import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getLanguage } from "@/lib/language";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arkilivo",
  description: "Personal Life Management Application",
};

const directions = {
  en: "ltr",
  fi: "ltr",
  ar: "rtl",
} as const;

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const language = await getLanguage();

  return (
    <html lang={language} dir={directions[language]}>
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}