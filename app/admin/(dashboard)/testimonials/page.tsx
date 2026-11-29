import { createTestimonial, deleteTestimonial, toggleTestimonial } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }).catch(() => []);
  return (
    <>
      <div className="admin-heading"><div><span>Customer stories</span><h1>Testimonials</h1><p>Add written reviews, approved photographs and video links. Consent is required before publication.</p></div></div>
      <section className="admin-panel"><h2>Add a testimonial</h2><form className="admin-form" action={createTestimonial} encType="multipart/form-data">
        <div className="form-grid">
          <div className="field"><label htmlFor="customerName">Customer name</label><input id="customerName" name="customerName" required /></div>
          <div className="field"><label htmlFor="testimonial-location">Location</label><input id="testimonial-location" name="location" /></div>
          <div className="field"><label htmlFor="serviceName">Service</label><input id="serviceName" name="serviceName" /></div>
          <div className="field"><label htmlFor="rating">Rating</label><select id="rating" name="rating" defaultValue="5"><option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option></select></div>
          <div className="field field-full"><label htmlFor="quote">Customer review</label><textarea id="quote" name="quote" required /></div>
          <div className="field"><label htmlFor="testimonial-photo">Approved photo</label><input id="testimonial-photo" name="photo" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></div>
          <div className="field"><label htmlFor="videoUrl">YouTube / Vimeo video URL</label><input id="videoUrl" name="videoUrl" type="url" /></div>
        </div>
        <div className="admin-checkboxes"><label><input type="checkbox" name="consented" value="yes" required /> Customer consent recorded</label><label><input type="checkbox" name="published" value="yes" /> Publish now</label><label><input type="checkbox" name="featured" value="yes" /> Feature on home</label></div>
        <button className="button button-dark" type="submit">Save testimonial</button>
      </form></section>
      <div className="admin-card-grid">{testimonials.map((testimonial) => <article key={testimonial.id}><span>{testimonial.published ? "Published" : "Draft"} · {testimonial.consented ? "Consent recorded" : "No consent"}</span><h2>{testimonial.customerName}</h2><p>“{testimonial.quote}”</p><div className="admin-inline-actions"><form action={toggleTestimonial}><input type="hidden" name="id" value={testimonial.id} /><input type="hidden" name="published" value={String(!testimonial.published)} /><button type="submit" disabled={!testimonial.consented && !testimonial.published}>{testimonial.published ? "Unpublish" : "Publish"}</button></form><form action={deleteTestimonial}><input type="hidden" name="id" value={testimonial.id} /><button className="danger" type="submit">Delete</button></form></div></article>)}</div>
      {!testimonials.length ? <div className="admin-empty">No testimonials yet. The public page will show a truthful empty state.</div> : null}
    </>
  );
}
