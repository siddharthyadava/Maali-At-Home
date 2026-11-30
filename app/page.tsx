import Image from "next/image";
import Link from "next/link";
import { Play, Sprout } from "lucide-react";
import { Eyebrow } from "@/components/eyebrow";
import { CtaSection } from "@/components/cta-section";
import { getFeaturedProject } from "@/lib/public-data";
import { projects, services } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = (await getFeaturedProject()) ?? projects[0];

  return (
    <>
      <section className="mobile-home-hero" aria-label="Maali At Home garden design services">
        <Image
          className="mobile-home-hero-image"
          src="/images/terrace-hero.png"
          alt="A sunlit balcony with layered plants, warm wood seating and city views"
          fill
          loading="eager"
          sizes="(max-width: 640px) 100vw, 0px"
        />
        <div className="mobile-home-hero-overlay" aria-hidden="true" />

        <p className="mobile-hero-availability"><span aria-hidden="true" /> Now taking garden projects</p>

        <div className="mobile-hero-feature">
          <Sprout size={19} strokeWidth={1.6} aria-hidden="true" />
          <span><strong>Your space, made greener</strong><small>Design · Setup · Care</small></span>
        </div>

        <div className="mobile-hero-content">
          <p className="mobile-hero-kicker">Balconies · Terraces · Garden care</p>
          <h1>Your own little<br />world of <em>green.</em></h1>
          <p className="mobile-hero-copy">We design, build and care for beautiful gardens that feel completely at home.</p>
          <div className="mobile-hero-actions">
            <Link className="mobile-hero-primary" href="/book">
              <span>Plan my garden<small>Free home consultation</small></span>
              <Sprout size={20} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link className="mobile-hero-secondary" href="/our-work">
              <span aria-hidden="true"><Play size={12} fill="currentColor" /></span>
              See our transformations
            </Link>
          </div>
        </div>

        <div className="mobile-hero-services" aria-label="Our process">
          <span>Design</span><span>Setup</span><span>Care</span>
        </div>
      </section>

      <section className="home-hero desktop-home-hero">
        <div className="home-hero-copy">
          <Eyebrow>Your outdoor, reimagined</Eyebrow>
          <h1>
            A little <em>closer</em>
            <br />
            to nature.
          </h1>
          <p>We turn balconies and terraces into the kind of places you cannot wait to come home to.</p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/book">Make room to grow</Link>
            <Link className="text-link" href="/our-work">See what we do</Link>
          </div>
          <p className="hero-note"><span aria-hidden="true">✳</span> Made for your home. <strong>Made to feel like you.</strong></p>
        </div>
        <div className="home-hero-image">
          <Image
            src="/images/terrace-hero.png"
            alt="A sunlit balcony with layered plants, warm wood seating and city views"
            fill
            loading="eager"
            sizes="(max-width: 860px) 100vw, 51vw"
          />
          <div className="hero-stamp"><span>GROW</span><span>✤</span><span>AT HOME</span></div>
          <p className="image-caption">Room to slow down</p>
        </div>
      </section>

      <section className="section section-muted home-intro">
        <div className="shell">
          <Eyebrow>Outside, made personal</Eyebrow>
          <div className="intro-grid">
            <h2>Your favourite room might be <em>outside.</em></h2>
            <div className="intro-copy">
              <p>Your balcony or terrace can be more than a view. It can be your morning ritual, your after-work exhale, your own little patch of green.</p>
              <p>We bring together plants, thoughtful planning and the details that make a space feel unmistakably yours.</p>
              <Link className="text-link" href="/about">Discover the Maali way</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section home-services">
        <div className="shell">
          <div className="section-heading">
            <div>
              <Eyebrow>What we can grow together</Eyebrow>
              <h2>Small spaces. <em>Big feeling.</em></h2>
            </div>
            <p>From the first conversation to the final leaf, we make home gardening feel considered and manageable.</p>
          </div>
          <div className="service-preview-list">
            {services.slice(0, 4).map((service) => {
              const Icon = service.icon;
              return (
                <Link className="service-preview-row" href={`/services/${service.slug}`} key={service.slug}>
                  <span className="service-preview-icon"><Icon size={24} strokeWidth={1.4} /></span>
                  <span>
                    <strong>{service.title}</strong>
                    <small>{service.excerpt}</small>
                  </span>
                  <span className="service-preview-action">View service</span>
                </Link>
              );
            })}
          </div>
          <Link className="button button-ghost service-all-button" href="/services">Explore all services</Link>
        </div>
      </section>

      <section className="featured-project">
        <div className="featured-project-image">
          <Image src={featured.image} alt="A warm terrace garden concept with plants and seating" fill sizes="(max-width: 860px) 100vw, 54vw" />
        </div>
        <div className="featured-project-copy">
          <Eyebrow>A little inspiration</Eyebrow>
          <span className="concept-label">{featured.eyebrow}</span>
          <h2>More than a balcony. <em>Your own little somewhere.</em></h2>
          <p>{featured.summary}</p>
          <Link className="text-link" href={`/our-work/${featured.slug}`}>Explore the concept</Link>
        </div>
      </section>

      <section className="section home-process">
        <div className="shell">
          <Eyebrow>Simple from the start</Eyebrow>
          <div className="process-grid">
            <h2>Good things take <em>root.</em></h2>
            <div className="process-list">
              <article>
                <span>First</span>
                <div><h3>Tell us about your space</h3><p>Share your wish list, location, a few photos and what the light is like.</p></div>
              </article>
              <article>
                <span>Then</span>
                <div><h3>We shape the plan together</h3><p>A practical direction is prepared around your home, taste, routine and budget.</p></div>
              </article>
              <article>
                <span>Finally</span>
                <div><h3>Step into your new favourite place</h3><p>We coordinate the plants, details and installation so you can enjoy the outside.</p></div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted story-teaser">
        <div className="shell story-teaser-grid">
          <div>
            <Eyebrow>Customer stories</Eyebrow>
            <h2>Real spaces. <em>Real experiences.</em></h2>
          </div>
          <div>
            <p>Approved customer reviews, before-and-after photographs and video feedback will live in one dedicated place. We never publish a customer story without consent.</p>
            <Link className="button button-ghost" href="/testimonials">Visit customer stories</Link>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
