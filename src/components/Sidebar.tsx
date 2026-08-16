"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LayoutDashboard,
  BookMarked,
  User,
  Settings,
} from "lucide-react";
import { SessionData } from "@/lib/session";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard/statistics",
    icon: LayoutDashboard,
  },
  {
    title: "Books",
    href: "/dashboard/books",
    icon: BookMarked,
    badge: 8,
  },
  {
    title: "Users",
    href: "/dashboard/users",
    icon: User,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export default function AdminSidebar({
  session,
}: Readonly<{ session: SessionData }>) {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-68 flex-col border-r border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-4 border-b border-gray-100 px-6 py-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 shadow-md">
          <BookOpen className="h-5 w-5 text-white" />
        </div>

        <h1 className="text-2xl font-bold text-gray-900">BookNest</h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 py-8">
        <ul className="space-y-3">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group flex items-center justify-between rounded-full px-4 py-3 transition-all duration-200 ${
                    active
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <Icon
                      className={`h-5 w-5 ${
                        active
                          ? "text-indigo-600"
                          : "text-gray-400 group-hover:text-gray-600"
                      }`}
                    />

                    <span className="text-lg font-medium">{item.title}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User */}
      <div className="border-t border-gray-100 px-6 py-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-semibold text-white">
            AJ
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {session?.user?.name}
            </h3>

            <p className="text-sm text-gray-400">{session?.user?.email}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
