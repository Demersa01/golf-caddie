import { redirect } from "next/navigation";

import { auth } from "@/auth";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  // Middleware already gates these routes; this is defense in depth so a
  // matcher mistake can never expose a protected page.
  const session = await auth();
  if (!session?.user) redirect("/login");

  return <main className="mx-auto max-w-4xl p-6">{children}</main>;
}
