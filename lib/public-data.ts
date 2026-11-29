import { prisma } from "@/lib/prisma";
import type { ProjectContent } from "@/lib/site-content";

export async function getPublishedTestimonials() {
  if (!process.env.DATABASE_URL) return [];
  try {
    return await prisma.testimonial.findMany({
      where: { published: true, consented: true },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      include: { project: { select: { slug: true, title: true } } },
    });
  } catch (error) {
    console.error("Unable to load testimonials", error);
    return [];
  }
}

function projectStatusLabel(status: string) {
  return status.toLowerCase().replaceAll("_", " ").replace(/\b\w/g, (character) => character.toUpperCase());
}

function toPublicProject(project: {
  slug: string;
  title: string;
  summary: string;
  story: string | null;
  location: string | null;
  serviceType: string;
  heroImage: string;
  afterImage: string | null;
  status: string;
}): ProjectContent {
  return {
    slug: project.slug,
    title: project.title,
    eyebrow: `${project.serviceType}${project.location ? ` · ${project.location}` : ""}`,
    type: project.serviceType,
    summary: project.summary,
    description: project.story || project.summary,
    image: project.heroImage,
    secondaryImage: project.afterImage || project.heroImage,
    details: [
      { label: "Status", value: projectStatusLabel(project.status) },
      { label: "Location", value: project.location || "Shared privately" },
      { label: "Service", value: project.serviceType },
    ],
  };
}

export async function getPublishedProjects() {
  if (!process.env.DATABASE_URL) return [];
  try {
    const items = await prisma.project.findMany({ where: { published: true }, orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });
    return items.map(toPublicProject);
  } catch (error) {
    console.error("Unable to load projects", error);
    return [];
  }
}

export async function getPublishedProject(slug: string) {
  if (!process.env.DATABASE_URL) return null;
  try {
    const project = await prisma.project.findFirst({ where: { slug, published: true } });
    return project ? toPublicProject(project) : null;
  } catch (error) {
    console.error("Unable to load project", error);
    return null;
  }
}

export async function getFeaturedProject() {
  if (!process.env.DATABASE_URL) return null;
  try {
    const project = await prisma.project.findFirst({ where: { published: true, featured: true }, orderBy: { updatedAt: "desc" } });
    return project ? toPublicProject(project) : null;
  } catch (error) {
    console.error("Unable to load featured project", error);
    return null;
  }
}
