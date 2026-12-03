import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { getPublishedService } from "@/lib/public-data";
import { services } from "@/lib/site-content";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedService(slug);
  if (!service) return {};
  return { title: service.title, description: service.excerpt };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getPublishedService(slug);
  if (!service) notFound();
  const Icon = service.icon;

  return (
    <>
      <section className="detail-hero">
        <div className="detail-hero-copy">
          <Link className="back-link" href="/services">All services</Link>
          <Eyebrow>{service.eyebrow}</Eyebrow>
          <Icon size={34} strokeWidth={1.25} />
          <h1>{service.title}</h1>
          <p>{service.description}</p>
          <Link className="button button-dark" href={`/book?service=${service.slug}`}>Discuss this service</Link>
        </div>
        <div className="detail-hero-image">
          <Image src={service.image} alt={`${service.title} inspiration`} fill loading="eager" sizes="(max-width: 860px) 100vw, 52vw" />
        </div>
      </section>
      <section className="section">
        <div className="shell service-detail-grid">
          <div>
            <Eyebrow>What this can include</Eyebrow>
            <h2>A considered plan, <em>not a fixed template.</em></h2>
          </div>
          <div>
            <p className="ideal-for"><strong>Ideal for</strong>{service.idealFor}</p>
            <ul className="feature-list">
              {service.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell">
          <div className="section-heading"><div><Eyebrow>How it comes together</Eyebrow><h2>Clear from the <em>first step.</em></h2></div></div>
          <div className="three-step-grid">
            {service.process.map((step) => <article key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></article>)}
          </div>
        </div>
      </section>
      <CtaSection title={`Ready to explore ${service.shortTitle.toLowerCase()}?`} />
    </>
  );
}
