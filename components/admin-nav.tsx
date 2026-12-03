import Link from "next/link";
import { CalendarDays, FolderKanban, LayoutDashboard, Mail, MessageSquareQuote, Settings, Sprout } from "lucide-react";
import { logoutAdmin } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/services", label: "Services", icon: Sprout },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminNav({ adminName, unreadMessages }: { adminName: string; unreadMessages: number }) {
  return (
    <aside className="admin-sidebar">
      <Link className="admin-brand" href="/admin"><span><Sprout size={21} /></span>Maali At Home</Link>
      <nav>{items.map(({ href, label, icon: Icon }) => <Link href={href} key={href}><Icon size={18} /><span>{label}</span>{href === "/admin/messages" && unreadMessages ? <strong className="admin-nav-badge" aria-label={`${unreadMessages} unread messages`}>{unreadMessages > 99 ? "99+" : unreadMessages}</strong> : null}</Link>)}</nav>
      <div className="admin-user"><span>Signed in as</span><strong>{adminName}</strong><form action={logoutAdmin}><button type="submit">Sign out</button></form></div>
    </aside>
  );
}
