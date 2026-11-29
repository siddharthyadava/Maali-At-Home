import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { PageHero } from "@/components/page-hero";
import { getPublishedProjects } from "@/lib/public-data";
import { projects as conceptProjects } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Our Work",
  description: "Explore Maali At Home garden design directions and future completed projects.",
};

export const dynamic = "force-dynamic";

export default async function OurWorkPage() {
  const clientProjects = await getPublishedProjects();
  const projects = [...clientProjects, ...conceptProjects];
  return (
    <>
      <PageHero eyebrow="Places to pause" title="Little worlds," accent="grown at home." copy="Explore approved completed work alongside clearly labelled design directions created to spark ideas." />
      <section className="section work-section">
        <div className="shell work-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <Link className="project-card-image" href={`/our-work/${project.slug}`}>
                <Image src={project.image} alt={`${project.title} garden design concept`} fill sizes="(max-width: 800px) 100vw, 50vw" />
              </Link>
              <span>{project.eyebrow}</span>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <Link className="text-link" href={`/our-work/${project.slug}`}>View design concept</Link>
            </article>
          ))}
        </div>
        <div className="shell work-disclosure">
          <Eyebrow>Transparency matters</Eyebrow>
          <p>Illustrative items are clearly labelled as design concepts. Customer project locations, photography and outcomes are published only after completion and customer approval.</p>
        </div>
      </section>
      <CtaSection eyebrow="Your space could be next" title="Let’s make a little room for more." />
    </>
  );
}
