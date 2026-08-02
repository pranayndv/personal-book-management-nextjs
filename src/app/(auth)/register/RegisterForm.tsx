import Button from "@/common/Button";
import Input from "@/common/Input";
import { BookOpen, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
export default function RegisterForm() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2.5 mb-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-sm">
              <BookOpen className="h-5 w-5 text-white" />
            </div>

            <span className="text-xl font-bold text-gray-900">BookNest</span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Start building your reading library today
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
          <form className="flex flex-col gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Full name
              </label>

              <Input placeholder="Alex Johnson" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Email address
              </label>

              <Input type="email" placeholder="you@example.com" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <Input type="password" placeholder="Minimum 8 characters" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Confirm password
              </label>

              <Input type="password" placeholder="Repeat your password" />
            </div>

            <Button type="submit" fullWidth>
              Create account
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-indigo-600 hover:text-indigo-700"
            >
              Sign in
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
