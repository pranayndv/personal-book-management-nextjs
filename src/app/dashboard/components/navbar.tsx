import { getSession } from "@/lib/session";

interface AdminNavbarProps {
  title?: string;
}

export default async function AdminNavbar({
  title = "Dashboard",
}: Readonly<AdminNavbarProps>) {
  const session = await getSession();

  const user = session.user;

  const initials = user?.name
    ?.split(" ")
    .map((name) => name[0])
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>

        <p className="mt-1 text-sm text-gray-500">Welcome back, {user?.name}</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
          {initials}
        </div>

        <div className="hidden lg:block">
          <h3 className="font-semibold text-gray-900">{user?.name}</h3>

          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>
    </header>
  );
}
