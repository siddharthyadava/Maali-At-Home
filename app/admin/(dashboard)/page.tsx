import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type ActivityItem = {
  id: string;
  title: string;
  copy: string;
  label: string;
  href: string;
  createdAt: Date;
};

export default async function AdminOverviewPage() {
  let counts = { newBookings: 0, unreadMessages: 0, publishedProjects: 0, publishedTestimonials: 0 };
  let totals = { bookings: 0, messages: 0 };
  let activity: ActivityItem[] = [];
  let databaseReady = Boolean(process.env.DATABASE_URL);

  if (databaseReady) {
    try {
      const [newBookings, unreadMessages, publishedProjects, publishedTestimonials, bookings, messages, recentBookings, recentMessages] = await Promise.all([
        prisma.booking.count({ where: { status: "NEW" } }),
        prisma.contactMessage.count({ where: { readAt: null } }),
        prisma.project.count({ where: { published: true } }),
        prisma.testimonial.count({ where: { published: true } }),
        prisma.booking.count(),
        prisma.contactMessage.count(),
        prisma.booking.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, reference: true, name: true, serviceSlug: true, createdAt: true } }),
        prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5, select: { id: true, name: true, subject: true, readAt: true, createdAt: true } }),
      ]);
      counts = { newBookings, unreadMessages, publishedProjects, publishedTestimonials };
      totals = { bookings, messages };
      activity = [
        ...recentBookings.map((item) => ({ id: `booking-${item.id}`, title: item.name, copy: `${item.reference} · ${item.serviceSlug.replaceAll("-", " ")}`, label: "Booking", href: "/admin/bookings", createdAt: item.createdAt })),
        ...recentMessages.map((item) => ({ id: `message-${item.id}`, title: item.name, copy: item.subject || "General enquiry", label: item.readAt ? "Message" : "Unread message", href: "/admin/messages", createdAt: item.createdAt })),
      ].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()).slice(0, 6);
    } catch {
      databaseReady = false;
    }
  }

  return (
    <>
      <div className="admin-heading"><div><span>Dashboard</span><h1>Good to see you.</h1><p>A quick view of enquiries and published content.</p></div><Link className="button button-dark" href="/" target="_blank">View website</Link></div>
      {!databaseReady ? <div className="admin-alert"><strong>Database connection required</strong><p>Check <code>DATABASE_URL</code>, run the latest migrations, and reload this page.</p></div> : null}
      <div className="admin-stat-grid">
        <article><span>New bookings</span><strong>{counts.newBookings}</strong><Link href="/admin/bookings">{totals.bookings} total bookings</Link></article>
        <article><span>Unread messages</span><strong>{counts.unreadMessages}</strong><Link href="/admin/messages">{totals.messages} total messages</Link></article>
        <article><span>Published projects</span><strong>{counts.publishedProjects}</strong><Link href="/admin/projects">Manage projects</Link></article>
        <article><span>Published stories</span><strong>{counts.publishedTestimonials}</strong><Link href="/admin/testimonials">Manage testimonials</Link></article>
      </div>
      <section className="admin-panel">
        <div className="admin-panel-heading"><div><h2>Recent activity</h2><p>The latest booking and contact-form activity.</p></div></div>
        {activity.length ? <div className="admin-activity-list">{activity.map((item) => <Link href={item.href} key={item.id}><span><strong>{item.title}</strong><small>{item.copy}</small></span><span><small>{item.label}</small>{item.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}</span></Link>)}</div> : <div className="admin-empty">New enquiries will appear here.</div>}
      </section>
    </>
  );
}
