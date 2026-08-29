import { ReactNode } from "react";
const variants = {
  primary: {
    bg: "bg-indigo-100",
    color: "text-indigo-600",
  },
  gray: {
    bg: "bg-gray-100",
    color: "text-gray-500",
  },
  blue: {
    bg: "bg-blue-100",
    color: "text-blue-500",
  },
  green: {
    bg: "bg-green-100",
    color: "text-green-500",
  },
};
interface StatsCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon: ReactNode;
  iconBg?: string;
  iconColor?: string;
  variants?: "primary" | "gray" | "blue" | "green";
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon,
  iconBg = "bg-indigo-100",
  iconColor = "text-indigo-600",
  variants,
}: Readonly<StatsCardProps>) {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-200 hover:shadow-md">
      <div
        className={`flex h-14 w-14 items-center justify-center rounded-full ${variants}`}
      >
        <span className={iconColor}>{icon}</span>
      </div>

      <div className="mt-8">
        <h2 className="text-5xl font-bold text-secondary">{value}</h2>

        <h3 className="mt-2 text-2xl font-medium text-secondary-80">{title}</h3>

        {subtitle && (
          <p className="mt-1 text-lg text-secondary-80/70">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
