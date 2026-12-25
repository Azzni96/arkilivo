"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Pill,
  UserRound,
} from "lucide-react";

import type { Translations } from "@/locales/en";

type SidebarProps = {
  navigation: Translations["navigation"];
};

const menuItems = [
  {
    key: "dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    key: "medication",
    href: "/medication",
    icon: Pill,
  },
  {
    key: "profile",
    href: "/profile",
    icon: UserRound,
  },
] as const;

export default function Sidebar({
  navigation,
}: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-gray-200 bg-white p-4 md:w-64 md:border-b-0 md:border-e">
      <p className="mb-4 hidden px-3 text-xs font-semibold uppercase text-gray-500 md:block">
        {navigation.workspace}
      </p>

      <nav
        aria-label={navigation.workspace}
        className="grid grid-cols-3 gap-2 md:grid-cols-1"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center text-sm transition-colors md:flex-row md:justify-start md:gap-3 md:px-3 md:text-base ${
                isActive
                  ? "bg-teal-50 font-medium text-teal-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={20} />

              <span>{navigation[item.key]}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}