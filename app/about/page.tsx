import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Leaf, Lightbulb, Sprout } from "lucide-react";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "About Us", description: "The approach and values behind Maali At Home." };

export default function AboutPage() {
  const principles = [
    { icon: Leaf, title: "Closer to nature", copy: "Real plants, natural textures and a greener rhythm for everyday life." },
    { icon: Lightbulb, title: "Made personal", copy: "We begin by listening, then make choices around your light, routine and taste." },
    { icon: Sprout, title: "Easy to live with", copy: "A beautiful garden works best when the care it needs fits your actual week." },
  ];
  return (
    <>
      <PageHero eyebrow="A softer kind of outside" title="Rooted in" accent="the everyday." copy="Maali At Home is built around a simple idea: even a little green can change how home feels." image="/images/about/design-process.webp" />
      <section className="section about-story">
        <div className="shell about-story-grid">
          <div><Eyebrow>Why Maali At Home</Eyebrow><h2>Design that begins with <em>real life.</em></h2></div>
          <div><p>Home gardens are deeply personal. They depend on where the sun falls, how much time you have, what you enjoy and how the space is already used.</p><p>Our role is to bring those details together into a clear plan—then help plants, materials and everyday moments settle naturally into place.</p><Link className="text-link" href="/services">See how we can help</Link></div>
        </div>
      </section>
      <section className="section section-muted">
        <div className="shell"><div className="section-heading"><div><Eyebrow>The Maali way</Eyebrow><h2>Thoughtful in every <em>little detail.</em></h2></div></div>
          <div className="principle-grid">{principles.map(({ icon: Icon, title, copy }) => <article key={title}><Icon size={29} strokeWidth={1.3} /><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>
      <section className="about-image-band"><Image src="/images/about/everyday-balcony.webp" alt="A quiet, lived-in balcony garden seen from inside the home" fill sizes="100vw" /></section>
      <CtaSection eyebrow="It starts with your space" title="Tell us what home could feel like outside." />
    </>
  );
}
