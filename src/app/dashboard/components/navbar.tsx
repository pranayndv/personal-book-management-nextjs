import { getSession } from "@/lib/session";
import { Search } from "lucide-react";

interface AdminNavbarProps {
  title?: string;
  user?: {
    name: string;
    email?: string;
    image?: string;
  };
}

export default async function AdminNavbar({
  title = "Dashboard",
  user = {
    name: "Alex Johnson",
    email: "alex@example.com",
  },
}: Readonly<AdminNavbarProps>) {
  const session = await getSession();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      {/* Left */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back, {session.user?.name}
        </p>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Search */}

        {/* User */}
        <div className="flex items-center gap-3">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name}
              className="h-11 w-11 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
              {session.user?.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
          )}

          <div className="hidden lg:block">
            <h3 className="font-semibold text-gray-900">
              {session.user?.name}
            </h3>

            <p className="text-sm text-gray-500">{session.user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
