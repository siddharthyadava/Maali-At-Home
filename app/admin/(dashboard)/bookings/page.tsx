import { updateBookingStatus } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statuses = ["NEW", "CONTACTED", "SITE_VISIT_SCHEDULED", "QUOTED", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"] as const;
const label = (value: string) => value.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({ orderBy: { createdAt: "desc" }, take: 100 }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>Customer requests</span><h1>Bookings</h1><p>Review consultation requests and keep each enquiry moving.</p></div></div>
      <div className="admin-table-wrap">
        <table className="admin-table"><thead><tr><th>Reference</th><th>Customer</th><th>Request</th><th>Received</th><th>Status</th></tr></thead>
          <tbody>{bookings.map((booking) => <tr key={booking.id}>
            <td><strong>{booking.reference}</strong></td>
            <td><strong>{booking.name}</strong><span>{booking.phone}</span><span>{booking.email}</span></td>
            <td><strong>{label(booking.serviceSlug)}</strong><span>{booking.spaceType} · {booking.city}</span>{booking.message ? <details><summary>Read note</summary><p>{booking.message}</p></details> : null}</td>
            <td>{booking.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}</td>
            <td><form action={updateBookingStatus}><input type="hidden" name="id" value={booking.id} /><select name="status" defaultValue={booking.status}>{statuses.map((status) => <option key={status} value={status}>{label(status)}</option>)}</select><button type="submit">Update</button></form></td>
          </tr>)}</tbody>
        </table>
        {!bookings.length ? <div className="admin-empty">No booking requests yet.</div> : null}
      </div>
    </>
  );
}
