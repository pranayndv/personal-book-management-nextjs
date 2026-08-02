import { BookOpen } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-6 md:px-12 h-16 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-sm">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <span className="text-base font-bold text-gray-900">BookNest</span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href="/login"
          className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
        >
          Sign in
        </Link>
        <Link
          href="/register"
          className="px-4 py-2 bg-indigo-600 text-sm font-semibold text-white rounded-xl hover:bg-indigo-700 transition-all shadow-sm"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}
