import { prisma } from "@/lib/prisma";
import { services as defaultServices, type ProjectContent, type ServiceContent } from "@/lib/site-content";

export type PublicService = ServiceContent & { featured: boolean };

function fallbackServices(): PublicService[] {
  return defaultServices.map((service, index) => ({ ...service, featured: index < 4 }));
}

function parseProcess(value: unknown, fallback: ServiceContent["process"]): ServiceContent["process"] {
  if (!Array.isArray(value)) return fallback;
  const steps = value.filter(
    (step): step is { title: string; copy: string } =>
      Boolean(step) && typeof step === "object" && typeof (step as { title?: unknown }).title === "string" && typeof (step as { copy?: unknown }).copy === "string",
  );
  return steps.length ? steps : fallback;
}

function mergeService(
  item: {
    slug: string;
    title: string;
    eyebrow: string | null;
    excerpt: string;
    description: string;
    imageUrl: string | null;
    features: string[];
    process: unknown;
    featured: boolean;
  },
  fallback: ServiceContent,
): PublicService {
  return {
    ...fallback,
    title: item.title,
    eyebrow: item.eyebrow || fallback.eyebrow,
    excerpt: item.excerpt,
    description: item.description,
    image: item.imageUrl || fallback.image,
    features: item.features.length ? item.features : fallback.features,
    process: parseProcess(item.process, fallback.process),
    featured: item.featured,
  };
}

export async function getPublishedServices(): Promise<PublicService[]> {
  if (!process.env.DATABASE_URL) return fallbackServices();

  try {
    const items = await prisma.service.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
    if (!items.length) return fallbackServices();

    return items.flatMap((item) => {
      const fallback = defaultServices.find((service) => service.slug === item.slug);
      return fallback ? [mergeService(item, fallback)] : [];
    });
  } catch {
    return fallbackServices();
  }
}

export async function getPublishedService(slug: string): Promise<PublicService | null> {
  const fallback = defaultServices.find((service) => service.slug === slug);
  if (!fallback) return null;
  if (!process.env.DATABASE_URL) return { ...fallback, featured: false };

  try {
    const item = await prisma.service.findUnique({ where: { slug } });
    if (!item) return { ...fallback, featured: false };
    return item.published ? mergeService(item, fallback) : null;
  } catch {
    return { ...fallback, featured: false };
  }
}

export async function getPublishedTestimonials() {
  if (!process.env.DATABASE_URL) return [];
  try {
    return await prisma.testimonial.findMany({
      where: { published: true, consented: true },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      include: { project: { select: { slug: true, title: true } } },
    });
  } catch (error) {
    console.error("Unable to load testimonials", error);
    return [];
  }
}

export async function getFeaturedTestimonials(limit = 3) {
  if (!process.env.DATABASE_URL) return [];
  try {
    return await prisma.testimonial.findMany({
      where: { published: true, consented: true, featured: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: limit,
    });
  } catch {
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
    const items = await prisma.project.findMany({ where: { published: true }, orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }] });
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
