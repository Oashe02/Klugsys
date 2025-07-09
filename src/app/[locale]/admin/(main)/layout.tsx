"use server";
import { SessionProvider } from "./sessionProvider";
import { redirect } from "next/navigation";
import { validateRequest } from "@/auth";
import AdminNavbar from "./navbar";

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await validateRequest();
  if (!auth.user) redirect("/admin/signin");
  return (
    <SessionProvider value={auth}>
      <AdminNavbar className="sticky top-0" session={auth.session} />
      <main>{children}</main>
    </SessionProvider>
  );
}
