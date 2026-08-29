import AdminSidebar from "@/components/Sidebar";
import AdminNavbar from "./components/navbar";
import { getSession } from "@/lib/session";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getSession();
  return (
    <div className="flex h-screen">
      <AdminSidebar session={session} />

      <div className="flex flex-1 flex-col">
        <AdminNavbar title="Dashboard" />

        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
