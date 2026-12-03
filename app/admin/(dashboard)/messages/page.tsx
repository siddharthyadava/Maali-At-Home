import Link from "next/link";
import { markMessageRead, reopenMessage, resolveMessage } from "@/app/admin/actions";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function valueOf(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export default async function AdminMessagesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams;
  const q = valueOf(query.q).trim();
  const status = ["unread", "open", "resolved"].includes(valueOf(query.status)) ? valueOf(query.status) : "all";
  const where: Prisma.ContactMessageWhereInput = {
    ...(status === "unread" ? { readAt: null } : {}),
    ...(status === "open" ? { resolved: false } : {}),
    ...(status === "resolved" ? { resolved: true } : {}),
    ...(q ? { OR: [
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { subject: { contains: q, mode: "insensitive" } },
      { message: { contains: q, mode: "insensitive" } },
    ] } : {}),
  };
  const messages = await prisma.contactMessage.findMany({ where, orderBy: { createdAt: "desc" }, take: 100 }).catch(() => []);

  return (
    <>
      <div className="admin-heading"><div><span>General enquiries</span><h1>Messages</h1><p>Unread enquiries, contact details and follow-ups in one place.</p></div></div>
      <form className="admin-filter-bar admin-message-filters" method="get">
        <div><label htmlFor="message-search">Search</label><input id="message-search" name="q" defaultValue={q} placeholder="Name, email, subject or text" /></div>
        <div><label htmlFor="message-status">View</label><select id="message-status" name="status" defaultValue={status}><option value="all">All messages</option><option value="unread">Unread only</option><option value="open">Open</option><option value="resolved">Resolved</option></select></div>
        <button className="button button-dark" type="submit">Apply filters</button>
        <Link href="/admin/messages">Clear</Link>
      </form>
      <p className="admin-result-count">Showing {messages.length} message{messages.length === 1 ? "" : "s"}</p>
      <div className="admin-list">{messages.map((message) => <article className={`${message.resolved ? "resolved" : ""} ${message.readAt ? "" : "unread"}`} key={message.id}>
        <div><span>{message.readAt ? "Read" : "Unread"} · {message.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}</span><h2>{message.subject || "General enquiry"}</h2><p>{message.message}</p></div>
        <aside><strong>{message.name}</strong><div className="admin-contact-actions"><a href={`mailto:${message.email}`}>Send email</a>{message.phone ? <a href={`tel:${message.phone}`}>Call customer</a> : null}</div><small>{message.email}</small>{message.phone ? <small>{message.phone}</small> : null}<div className="admin-inline-actions">{!message.readAt ? <form action={markMessageRead}><input type="hidden" name="id" value={message.id} /><button type="submit">Mark as read</button></form> : null}{!message.resolved ? <form action={resolveMessage}><input type="hidden" name="id" value={message.id} /><button type="submit">Resolve</button></form> : <form action={reopenMessage}><input type="hidden" name="id" value={message.id} /><button type="submit">Reopen</button></form>}</div></aside>
      </article>)}</div>
      {!messages.length ? <div className="admin-empty">No messages match these filters.</div> : null}
    </>
  );
}
