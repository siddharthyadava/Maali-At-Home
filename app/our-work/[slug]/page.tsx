import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/cta-section";
import { Eyebrow } from "@/components/eyebrow";
import { getPublishedProject } from "@/lib/public-data";
import { getProject, projects } from "@/lib/site-content";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const project = getProject(slug) ?? await getPublishedProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const project = getProject(slug) ?? await getPublishedProject(slug);
  if (!project) notFound();

  return (
    <>
      <section className="project-detail-hero">
        <div className="shell">
          <Link className="back-link" href="/our-work">All work</Link>
          <Eyebrow>{project.eyebrow}</Eyebrow>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
        </div>
      </section>
      <div className="project-detail-image">
        <Image src={project.image} alt={`${project.title} design concept`} fill loading="eager" sizes="100vw" />
      </div>
      <section className="section">
        <div className="shell project-story-grid">
          <div><Eyebrow>The idea</Eyebrow><h2>A place for the <em>everyday.</em></h2></div>
          <div><p>{project.description}</p><dl>{project.details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{detail.value}</dd></div>)}</dl></div>
        </div>
      </section>
      <section className="project-secondary-image">
        <Image src={project.secondaryImage} alt="A second garden design direction" fill sizes="100vw" />
      </section>
      <CtaSection eyebrow="Made around your home" title="Let’s shape your own version." />
    </>
  );
}
