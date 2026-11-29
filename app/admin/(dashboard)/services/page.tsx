import { seedServices } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { services as defaultServices } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  const savedServices = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>Website catalogue</span><h1>Services</h1><p>The public website starts with six curated services. Seed them into PostgreSQL before accepting bookings.</p></div><form action={seedServices}><button className="button button-dark" type="submit">Sync default services</button></form></div>
      <div className="admin-card-grid">{(savedServices.length ? savedServices : defaultServices).map((service) => <article key={service.slug}><span>{"published" in service ? (service.published ? "Published" : "Draft") : "Default content"}</span><h2>{service.title}</h2><p>{service.excerpt}</p><code>/{service.slug}</code></article>)}</div>
      <div className="admin-alert"><strong>Why sync?</strong><p>Bookings can link to a database service record after the defaults are synced. The public pages still have safe built-in content if the database is temporarily unavailable.</p></div>
    </>
  );
}
