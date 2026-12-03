import Link from "next/link";
import { updateBookingStatus } from "@/app/admin/actions";
import type { Prisma } from "@/generated/prisma/client";
import type { BookingStatus } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statuses = ["NEW", "CONTACTED", "SITE_VISIT_SCHEDULED", "QUOTED", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as const;
const label = (value: string) => value.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

function valueOf(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function filterDate(value: string, endOfDay = false) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(`${value}T${endOfDay ? "23:59:59.999" : "00:00:00.000"}`);
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export default async function AdminBookingsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const q = valueOf(query.q).trim();
  const rawStatus = valueOf(query.status);
  const status = statuses.includes(rawStatus as (typeof statuses)[number]) ? rawStatus as BookingStatus : undefined;
  const from = valueOf(query.from);
  const to = valueOf(query.to);
  const fromDate = filterDate(from);
  const toDate = filterDate(to, true);

  const where: Prisma.BookingWhereInput = {
    ...(status ? { status } : {}),
    ...(q ? { OR: [
      { reference: { contains: q, mode: "insensitive" } },
      { name: { contains: q, mode: "insensitive" } },
      { phone: { contains: q } },
      { city: { contains: q, mode: "insensitive" } },
    ] } : {}),
    ...(fromDate || toDate ? { createdAt: { ...(fromDate ? { gte: fromDate } : {}), ...(toDate ? { lte: toDate } : {}) } } : {}),
  };
  const bookings = await prisma.booking.findMany({ where, orderBy: { createdAt: "desc" }, take: 100 }).catch(() => []);

  return (
    <>
      <div className="admin-heading"><div><span>Customer requests</span><h1>Bookings</h1><p>Search requests, filter the queue and keep each enquiry moving.</p></div></div>
      <form className="admin-filter-bar" method="get">
        <div><label htmlFor="booking-search">Search</label><input id="booking-search" name="q" defaultValue={q} placeholder="Name, phone, city or reference" /></div>
        <div><label htmlFor="booking-status">Status</label><select id="booking-status" name="status" defaultValue={status ?? ""}><option value="">All statuses</option>{statuses.map((item) => <option key={item} value={item}>{label(item)}</option>)}</select></div>
        <div><label htmlFor="booking-from">From</label><input id="booking-from" name="from" type="date" defaultValue={from} /></div>
        <div><label htmlFor="booking-to">To</label><input id="booking-to" name="to" type="date" defaultValue={to} /></div>
        <button className="button button-dark" type="submit">Apply filters</button>
        <Link href="/admin/bookings">Clear</Link>
      </form>
      <p className="admin-result-count">Showing {bookings.length} booking{bookings.length === 1 ? "" : "s"}</p>
      <div className="admin-table-wrap">
        <table className="admin-table"><thead><tr><th>Reference</th><th>Customer</th><th>Request</th><th>Received</th><th>Status & notes</th></tr></thead>
          <tbody>{bookings.map((booking) => <tr key={booking.id}>
            <td><strong>{booking.reference}</strong></td>
            <td><strong>{booking.name}</strong><a href={`tel:${booking.phone}`}>{booking.phone}</a>{booking.email ? <a href={`mailto:${booking.email}`}>{booking.email}</a> : null}</td>
            <td><strong>{label(booking.serviceSlug)}</strong><span>{booking.spaceType} · {booking.city}</span>{booking.message ? <details><summary>Read customer note</summary><p>{booking.message}</p></details> : null}</td>
            <td>{booking.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}</td>
            <td><form className="admin-status-form" action={updateBookingStatus}><input type="hidden" name="id" value={booking.id} /><select name="status" defaultValue={booking.status}>{statuses.map((item) => <option key={item} value={item}>{label(item)}</option>)}</select><textarea name="adminNotes" defaultValue={booking.adminNotes ?? ""} placeholder="Private follow-up note" aria-label={`Private note for ${booking.reference}`} /><button type="submit">Save update</button></form></td>
          </tr>)}</tbody>
        </table>
        {!bookings.length ? <div className="admin-empty">No bookings match these filters.</div> : null}
      </div>
    </>
  );
}
