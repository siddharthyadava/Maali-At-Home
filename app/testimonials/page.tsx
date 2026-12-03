import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { PageHero } from "@/components/page-hero";
import { getPublishedTestimonials } from "@/lib/public-data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Customer Stories", description: "Approved customer reviews, photos and video stories from Maali At Home projects." };

export default async function TestimonialsPage() {
  const testimonials = await getPublishedTestimonials();
  return (
    <>
      <PageHero eyebrow="Homes, in their own words" title="Stories that" accent="grow with us." copy="Customer reviews, finished-space photographs and video feedback—published only with clear customer consent." />
      <section className="section">
        <div className="shell">
          {testimonials.length ? (
            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <article className="testimonial-card" key={item.id}>
                  {item.photoUrl ? <div className="testimonial-photo"><Image src={item.photoUrl} alt={`Garden shared by ${item.customerName}`} fill sizes="(max-width: 700px) 100vw, 33vw" /></div> : null}
                  <span className="testimonial-rating" aria-label={`${item.rating} out of 5 stars`}>{"★".repeat(item.rating)}</span>
                  <blockquote>“{item.quote}”</blockquote>
                  <p><strong>{item.customerName}</strong>{item.location ? <span>{item.location}</span> : null}{item.serviceName ? <span>{item.serviceName}</span> : null}</p>
                  {item.videoUrl?.startsWith("/uploads/") ? <video className="testimonial-video" controls preload="metadata" src={item.videoUrl} /> : null}
                  {item.videoUrl && !item.videoUrl.startsWith("/uploads/") ? <a className="text-link" href={item.videoUrl} target="_blank" rel="noreferrer">Watch customer video</a> : null}
                  {item.project ? <Link className="text-link" href={`/our-work/${item.project.slug}`}>View related project</Link> : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Eyebrow>Customer stories coming soon</Eyebrow>
              <h2>Real words only.</h2>
              <p>We have intentionally left this space free of sample reviews. Approved customer photographs, written reviews and video feedback can be published here from the admin dashboard.</p>
              <Link className="button button-dark" href="/our-work">Explore design concepts</Link>
            </div>
          )}
        </div>
      </section>
      <CtaSection title="Your green chapter can begin here." />
    </>
  );
}
