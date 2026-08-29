"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/common/Navbar";

export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hideNavbar =
    pathname.startsWith("/dashboard") || pathname.startsWith("/auth");

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}
