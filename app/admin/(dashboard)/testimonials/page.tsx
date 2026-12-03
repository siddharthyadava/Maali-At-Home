import Image from "next/image";
import { createTestimonial, deleteTestimonial, updateTestimonialFlag } from "@/app/admin/actions";
import { AdminMediaField } from "@/components/admin-media-field";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const [testimonials, projects] = await Promise.all([
    prisma.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], include: { project: { select: { title: true } } } }).catch(() => []),
    prisma.project.findMany({ orderBy: { title: "asc" }, select: { id: true, title: true } }).catch(() => []),
  ]);
  return (
    <>
      <div className="admin-heading"><div><span>Customer stories</span><h1>Testimonials</h1><p>Add approved reviews, photos or videos, then choose what appears on the homepage.</p></div></div>
      <section className="admin-panel"><h2>Add a testimonial</h2><form className="admin-form" action={createTestimonial}>
        <div className="form-grid">
          <div className="field"><label htmlFor="customerName">Customer name</label><input id="customerName" name="customerName" required /></div>
          <div className="field"><label htmlFor="testimonial-location">Location</label><input id="testimonial-location" name="location" /></div>
          <div className="field"><label htmlFor="serviceName">Service</label><input id="serviceName" name="serviceName" placeholder="Balcony garden" /></div>
          <div className="field"><label htmlFor="testimonial-project">Related project</label><select id="testimonial-project" name="projectId" defaultValue=""><option value="">No linked project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.title}</option>)}</select></div>
          <div className="field"><label htmlFor="rating">Rating</label><select id="rating" name="rating" defaultValue="5"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></div>
          <div className="field field-full"><label htmlFor="quote">Customer review</label><textarea id="quote" name="quote" required /></div>
          <AdminMediaField id="testimonial-photo" name="photo" label="Approved photo" accept="image/jpeg,image/png,image/webp,image/avif" kind="image" helper="Optional image up to 8 MB." />
          <AdminMediaField id="testimonial-video" name="video" label="Approved video file" accept="video/mp4,video/webm,video/quicktime" kind="video" helper="Optional MP4, WebM or MOV up to 15 MB." />
          <div className="field field-full"><label htmlFor="videoUrl">Or YouTube / Vimeo URL</label><input id="videoUrl" name="videoUrl" type="url" placeholder="https://..." /><small>A selected video file takes priority over this link.</small></div>
        </div>
        <div className="admin-checkboxes"><label><input type="checkbox" name="consented" value="yes" required /> Customer consent recorded</label><label><input type="checkbox" name="published" value="yes" /> Publish now</label><label><input type="checkbox" name="featured" value="yes" /> Show on homepage</label></div>
        <button className="button button-dark" type="submit">Save testimonial</button>
      </form></section>
      <AdminSortableList kind="testimonial" initialItems={testimonials.map((item) => ({ id: item.id, title: item.customerName, meta: item.published ? "Published" : "Draft" }))} />
      <div className="admin-card-grid admin-content-grid">{testimonials.map((testimonial) => <article key={testimonial.id}>
        {testimonial.photoUrl ? <div className="admin-card-media"><Image src={testimonial.photoUrl} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div> : null}
        {testimonial.videoUrl?.startsWith("/uploads/") ? <video className="admin-card-video" src={testimonial.videoUrl} controls preload="metadata" /> : null}
        <span>{testimonial.published ? "Published" : "Draft"} · {testimonial.consented ? "Consent recorded" : "No consent"}{testimonial.featured ? " · Homepage" : ""}</span><h2>{testimonial.customerName}</h2><p>“{testimonial.quote}”</p>{testimonial.location ? <small>{testimonial.location}</small> : null}{testimonial.project ? <small>Project: {testimonial.project.title}</small> : null}{testimonial.videoUrl && !testimonial.videoUrl.startsWith("/uploads/") ? <a className="text-link" href={testimonial.videoUrl} target="_blank" rel="noreferrer">Open video link</a> : null}
        <div className="admin-inline-actions"><form action={updateTestimonialFlag}><input type="hidden" name="id" value={testimonial.id} /><input type="hidden" name="flag" value="published" /><input type="hidden" name="value" value={String(!testimonial.published)} /><button type="submit" disabled={!testimonial.consented && !testimonial.published}>{testimonial.published ? "Unpublish" : "Publish"}</button></form><form action={updateTestimonialFlag}><input type="hidden" name="id" value={testimonial.id} /><input type="hidden" name="flag" value="featured" /><input type="hidden" name="value" value={String(!testimonial.featured)} /><button type="submit">{testimonial.featured ? "Remove from home" : "Show on home"}</button></form><form action={deleteTestimonial}><input type="hidden" name="id" value={testimonial.id} /><button className="danger" type="submit">Delete</button></form></div>
      </article>)}</div>
      {!testimonials.length ? <div className="admin-empty">No testimonials yet. Add the first approved customer story above.</div> : null}
    </>
  );
}
