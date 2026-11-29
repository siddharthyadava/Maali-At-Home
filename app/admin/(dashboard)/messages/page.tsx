import { resolveMessage } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 100 }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>General enquiries</span><h1>Messages</h1><p>Contact-form messages and follow-ups in one place.</p></div></div>
      <div className="admin-list">{messages.map((message) => <article className={message.resolved ? "resolved" : ""} key={message.id}>
        <div><span>{message.createdAt.toLocaleDateString("en-IN", { dateStyle: "medium" })}</span><h2>{message.subject || "General enquiry"}</h2><p>{message.message}</p></div>
        <aside><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a>{message.phone ? <a href={`tel:${message.phone}`}>{message.phone}</a> : null}{!message.resolved ? <form action={resolveMessage}><input type="hidden" name="id" value={message.id} /><button type="submit">Mark resolved</button></form> : <span>Resolved</span>}</aside>
      </article>)}</div>
      {!messages.length ? <div className="admin-empty">No contact messages yet.</div> : null}
    </>
  );
}
