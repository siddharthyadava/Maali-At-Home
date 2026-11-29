import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  let counts = { bookings: 0, newBookings: 0, testimonials: 0, messages: 0 };
  let databaseReady = Boolean(process.env.DATABASE_URL);
  if (databaseReady) {
    try {
      const [bookings, newBookings, testimonials, messages] = await Promise.all([
        prisma.booking.count(), prisma.booking.count({ where: { status: "NEW" } }), prisma.testimonial.count(), prisma.contactMessage.count({ where: { resolved: false } }),
      ]);
      counts = { bookings, newBookings, testimonials, messages };
    } catch { databaseReady = false; }
  }
  return (
    <>
      <div className="admin-heading"><div><span>Dashboard</span><h1>Good morning.</h1><p>Here is what needs attention across Maali At Home.</p></div><Link className="button button-dark" href="/" target="_blank">View website</Link></div>
      {!databaseReady ? <div className="admin-alert"><strong>Database setup required</strong><p>Add the VPS PostgreSQL connection to <code>DATABASE_URL</code>, run migrations, and create the first admin account.</p></div> : null}
      <div className="admin-stat-grid">
        <article><span>All bookings</span><strong>{counts.bookings}</strong><Link href="/admin/bookings">Open bookings</Link></article>
        <article><span>New requests</span><strong>{counts.newBookings}</strong><Link href="/admin/bookings">Review queue</Link></article>
        <article><span>Testimonials</span><strong>{counts.testimonials}</strong><Link href="/admin/testimonials">Manage stories</Link></article>
        <article><span>Open messages</span><strong>{counts.messages}</strong><Link href="/admin/messages">Read messages</Link></article>
      </div>
      <section className="admin-panel"><h2>Launch checklist</h2><ul className="admin-checklist"><li>Replace placeholder phone and WhatsApp details in the environment file.</li><li>Seed the public services into PostgreSQL.</li><li>Add real completed projects only after client approval.</li><li>Record consent before publishing any testimonial photo or video.</li><li>Review draft privacy and terms content before launch.</li></ul></section>
    </>
  );
}
