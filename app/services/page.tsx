import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { PageHero } from "@/components/page-hero";
import { getPublishedServices } from "@/lib/public-data";
import { faqs } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Home Gardening Services",
  description: "Explore balcony, terrace, indoor plant, vertical garden, kitchen garden and maintenance services.",
};

export default async function ServicesPage() {
  const services = await getPublishedServices();
  return (
    <>
      <PageHero
        eyebrow="A space to call your own"
        title="Outside is your"
        accent="new favourite room."
        copy="From a balcony that needs a little love to a terrace ready for a full rethink, we make outdoor living feel more like you."
        image="/images/services/services-overview.webp"
      />
      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <div><Eyebrow>Thoughtful by nature</Eyebrow><h2>Made for your space. <em>And the way you live.</em></h2></div>
            <p>Choose a service to understand what is included. We will shape the final scope only after seeing your space.</p>
          </div>
          <div className="service-card-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.slug}>
                  <Link className="service-card-image" href={`/services/${service.slug}`}>
                    <Image src={service.image} alt="" fill sizes="(max-width: 800px) 100vw, 50vw" />
                  </Link>
                  <div className="service-card-copy">
                    <Icon size={28} strokeWidth={1.35} />
                    <h2>{service.title}</h2>
                    <p>{service.excerpt}</p>
                    <span>{service.idealFor}</span>
                    <Link className="text-link" href={`/services/${service.slug}`}>View service details</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section section-muted faq-preview">
        <div className="shell">
          <div className="section-heading">
            <div><Eyebrow>A few things you might be wondering</Eyebrow><h2>Good to <em>know.</em></h2></div>
            <Link className="text-link" href="/faqs">Read all FAQs</Link>
          </div>
          <div className="faq-list">
            {faqs.slice(0, 3).map((faq) => (
              <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>
            ))}
          </div>
        </div>
      </section>
      <CtaSection eyebrow="Good design grows with you" title="Let’s begin with your space." />
    </>
  );
}
