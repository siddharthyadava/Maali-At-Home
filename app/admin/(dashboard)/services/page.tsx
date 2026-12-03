import { seedServices, updateService } from "@/app/admin/actions";
import { AdminMediaField } from "@/components/admin-media-field";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { prisma } from "@/lib/prisma";
import { services as defaultServices } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  let databaseReady = true;
  const savedServices = await prisma.service.findMany({ orderBy: { sortOrder: "asc" } }).catch(() => {
    databaseReady = false;
    return [];
  });

  return (
    <>
      <div className="admin-heading"><div><span>Website catalogue</span><h1>Services</h1><p>Edit service text and photographs, choose homepage highlights, and control the public order.</p></div><form action={seedServices}><button className="button button-dark" type="submit">Add missing defaults</button></form></div>
      {!databaseReady ? <div className="admin-alert"><strong>Database connection required</strong><p>Services can be previewed from built-in content, but editing requires PostgreSQL.</p></div> : null}
      {!savedServices.length ? (
        <>
          <div className="admin-card-grid">{defaultServices.map((service) => <article key={service.slug}><span>Built-in content</span><h2>{service.title}</h2><p>{service.excerpt}</p><code>/{service.slug}</code></article>)}</div>
          <div className="admin-alert"><strong>Ready to edit?</strong><p>Use “Add missing defaults” once. It creates editable records without overwriting future changes.</p></div>
        </>
      ) : (
        <>
          <AdminSortableList kind="service" initialItems={savedServices.map((service) => ({ id: service.id, title: service.title, meta: service.published ? "Published" : "Draft" }))} />
          <div className="admin-editor-list">
            {savedServices.map((service) => (
              <details className="admin-editor-card" key={service.id}>
                <summary><span><strong>{service.title}</strong><small>{service.published ? "Published" : "Draft"}{service.featured ? " · Homepage" : ""}</small></span><span>Edit service</span></summary>
                <form className="admin-form" action={updateService}>
                  <input type="hidden" name="id" value={service.id} />
                  <div className="form-grid">
                    <div className="field"><label htmlFor={`service-title-${service.id}`}>Service title</label><input id={`service-title-${service.id}`} name="title" defaultValue={service.title} required /></div>
                    <div className="field"><label htmlFor={`service-eyebrow-${service.id}`}>Short eyebrow</label><input id={`service-eyebrow-${service.id}`} name="eyebrow" defaultValue={service.eyebrow ?? ""} /></div>
                    <div className="field field-full"><label htmlFor={`service-excerpt-${service.id}`}>Card description</label><textarea id={`service-excerpt-${service.id}`} name="excerpt" defaultValue={service.excerpt} required /></div>
                    <div className="field field-full"><label htmlFor={`service-description-${service.id}`}>Detail-page description</label><textarea id={`service-description-${service.id}`} name="description" defaultValue={service.description} required /></div>
                    <div className="field field-full"><label htmlFor={`service-features-${service.id}`}>Included items</label><textarea id={`service-features-${service.id}`} name="features" defaultValue={service.features.join("\n")} /><small>One item per line.</small></div>
                    <AdminMediaField id={`service-image-${service.id}`} name="image" label="Replace photograph" accept="image/jpeg,image/png,image/webp,image/avif" kind="image" currentUrl={service.imageUrl} helper="Optional. JPG, PNG, WebP or AVIF up to 8 MB." />
                  </div>
                  <div className="admin-checkboxes"><label><input type="checkbox" name="published" value="yes" defaultChecked={service.published} /> Published</label><label><input type="checkbox" name="featured" value="yes" defaultChecked={service.featured} /> Show on homepage</label></div>
                  <button className="button button-dark" type="submit">Save service</button>
                </form>
              </details>
            ))}
          </div>
        </>
      )}
    </>
  );
}
