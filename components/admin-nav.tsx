import Link from "next/link";
import { CalendarDays, FolderKanban, LayoutDashboard, Mail, MessageSquareQuote, Sprout } from "lucide-react";
import { logoutAdmin } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/services", label: "Services", icon: Sprout },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
];

export function AdminNav({ adminName }: { adminName: string }) {
  return (
    <aside className="admin-sidebar">
      <Link className="admin-brand" href="/admin"><span><Sprout size={21} /></span>Maali At Home</Link>
      <nav>{items.map(({ href, label, icon: Icon }) => <Link href={href} key={href}><Icon size={18} />{label}</Link>)}</nav>
      <div className="admin-user"><span>Signed in as</span><strong>{adminName}</strong><form action={logoutAdmin}><button type="submit">Sign out</button></form></div>
    </aside>
  );
}
