"use client";
import Button from "@/components/Button";
import { BookOpen, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useEncryptionState } from "@/hooks/useEncryptionState";
import { RegisterFormType } from "@/schema/UserSchema";
import { registerAction } from "@/actions/LoginAction";
import { Form } from "@/components/form/Form";
import FormField from "@/components/FormField";

const defaultValues: RegisterFormType = {
  firstName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterForm() {
  const router = useRouter();
  const methods = useForm<RegisterFormType>({
    defaultValues: defaultValues,
  });

  const { control } = methods;

  const [state, execute] = useEncryptionState(registerAction, {
    initialState: {
      success: false,
      message: "",
      data: null,
    },
    onSuccess: () => {
      router.push("/dashboard/statistics");
    },
  });

  return (
    <Form
      methods={methods}
      onSubmit={execute}
      className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4"
    >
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
          <div className="flex flex-col gap-5">
            <div>
              <FormField control={control} name="firstName" label="Full name" />
            </div>

            <div>
              <FormField control={control} name="email" label="Email address" />
            </div>

            <div>
              <FormField control={control} name="password" label="Password" />
            </div>

            <div>
              <FormField
                control={control}
                name="confirmPassword"
                label="Confirm password"
              />
            </div>

            <Button type="submit" fullWidth>
              Create account
            </Button>
          </div>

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
    </Form>
  );
}
