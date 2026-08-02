import Link from "next/link";
import { BookOpen, ChevronLeft } from "lucide-react";
import Input from "@/common/Input";
import Button from "@/common/Button";

export default function LoginForm() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="mb-6 inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-sm">
              <BookOpen className="h-5 w-5 text-white" />
            </div>

            <span className="text-xl font-bold text-gray-900">BookNest</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">Welcome back</h1>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to your reading library
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          <form className="flex flex-col gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Email address
              </label>

              <Input type="email" placeholder="you@example.com" />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-semibold text-gray-700">
                  Password
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </Link>
              </div>

              <Input type="password" placeholder="Your password" />
            </div>

            <Button type="submit" fullWidth>
              Sign in
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Create one
            </Link>
          </p>
        </div>

        <Link
          href="/"
          className="mx-auto mt-6 flex items-center justify-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-gray-600"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
