"use client";

import Input from "@/components/Input";
import { Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const statuses = [
  { label: "All", value: "ALL" },
  { label: "Want to Read", value: "WANT_TO_READ" },
  { label: "Reading", value: "READING" },
  { label: "Completed", value: "COMPLETED" },
];

export default function BookFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // If there is no status in the URL, default to ALL
  const currentStatus = searchParams.get("status") ?? "ALL";

  const setStatus = (status: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (status === "ALL") {
      params.delete("status");
    } else {
      params.set("status", status);
    }

    const queryString = params.toString();

    router.push(queryString ? `${pathname}?${queryString}` : pathname);
  };

  const resetFilters = () => {
    router.push(pathname);
  };

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
      {/* Search */}
      {/* <div className="w-full lg:max-w-md">
        <Input
          leftIcon={<Search size={20} />}
          placeholder="Search books or authors..."
          inputClassName="h-12 rounded-full"
        />
      </div> */}

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {statuses.map((status) => {
          const isActive = currentStatus === status.value;

          return (
            <button
              key={status.value}
              onClick={() => setStatus(status.value)}
              className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700"
                  : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {status.label}
            </button>
          );
        })}

        {/* Reset */}
        <button
          onClick={resetFilters}
          className="rounded-full border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
