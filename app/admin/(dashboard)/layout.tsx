import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin-nav";
import { getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  const unreadMessages = await prisma.contactMessage.count({ where: { readAt: null } }).catch(() => 0);
  return <div className="admin-shell"><AdminNav adminName={session.name} unreadMessages={unreadMessages} /><main className="admin-main">{children}</main></div>;
}
