"use server";

import { unlink } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { clearAdminSession, getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";
import { services } from "@/lib/site-content";
import { getUploadDirectory, saveUploadedImage, saveUploadedVideo } from "@/lib/uploads";
import { BookingStatus, ProjectStatus } from "@/generated/prisma/enums";

type SavedUpload = Awaited<ReturnType<typeof saveUploadedImage>>;

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

async function removeUploads(items: Array<SavedUpload | null>) {
  await Promise.all(items.filter((item): item is SavedUpload => Boolean(item)).map((item) => unlink(path.join(getUploadDirectory(), item.filename)).catch(() => undefined)));
}

function revalidateEditorialPages() {
  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/our-work");
  revalidatePath("/our-work/[slug]", "page");
  revalidatePath("/testimonials");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

const bookingStatuses = z.enum(["NEW", "CONTACTED", "SITE_VISIT_SCHEDULED", "QUOTED", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]);

export async function updateBookingStatus(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  const parsed = bookingStatuses.safeParse(formData.get("status"));
  if (!id || !parsed.success) return;

  await prisma.booking.update({
    where: { id },
    data: {
      status: parsed.data as BookingStatus,
      adminNotes: field(formData, "adminNotes") || null,
    },
  });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function markMessageRead(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  if (!id) return;
  await prisma.contactMessage.update({ where: { id }, data: { readAt: new Date() } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin", "layout");
}

export async function resolveMessage(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  if (!id) return;
  await prisma.contactMessage.update({ where: { id }, data: { resolved: true, readAt: new Date() } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin", "layout");
}

export async function reopenMessage(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  if (!id) return;
  await prisma.contactMessage.update({ where: { id }, data: { resolved: false } });
  revalidatePath("/admin/messages");
}

export async function seedServices() {
  await requireAdmin();
  for (const [index, service] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: {
        slug: service.slug,
        title: service.title,
        eyebrow: service.eyebrow,
        excerpt: service.excerpt,
        description: service.description,
        imageUrl: service.image,
        features: service.features,
        process: service.process,
        published: true,
        featured: index < 4,
        sortOrder: Number(service.number),
      },
      update: {},
    });
  }
  revalidatePath("/admin/services");
  revalidateEditorialPages();
}

export async function updateService(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  const title = field(formData, "title");
  const excerpt = field(formData, "excerpt");
  const description = field(formData, "description");
  const features = field(formData, "features").split("\n").map((item) => item.trim()).filter(Boolean);
  if (!id || title.length < 2 || excerpt.length < 10 || description.length < 20) return;

  const image = formData.get("image");
  let uploaded: SavedUpload | null = null;
  try {
    if (image instanceof File && image.size > 0) uploaded = await saveUploadedImage(image);
    await prisma.$transaction(async (tx) => {
      await tx.service.update({
        where: { id },
        data: {
          title,
          eyebrow: field(formData, "eyebrow") || null,
          excerpt,
          description,
          features,
          published: formData.get("published") === "yes",
          featured: formData.get("featured") === "yes",
          ...(uploaded ? { imageUrl: uploaded.publicUrl } : {}),
        },
      });
      if (uploaded) await tx.mediaAsset.create({ data: uploaded });
    });
  } catch (error) {
    await removeUploads([uploaded]);
    throw error;
  }

  revalidatePath("/admin/services");
  revalidateEditorialPages();
}

export async function createTestimonial(formData: FormData) {
  await requireAdmin();
  const customerName = field(formData, "customerName");
  const quote = field(formData, "quote");
  if (customerName.length < 2 || quote.length < 10) return;

  const photo = formData.get("photo");
  const video = formData.get("video");
  let uploadedPhoto: SavedUpload | null = null;
  let uploadedVideo: SavedUpload | null = null;
  try {
    if (photo instanceof File && photo.size > 0) uploadedPhoto = await saveUploadedImage(photo);
    if (video instanceof File && video.size > 0) uploadedVideo = await saveUploadedVideo(video);
    const consented = formData.get("consented") === "yes";
    await prisma.$transaction(async (tx) => {
      const last = await tx.testimonial.aggregate({ _max: { sortOrder: true } });
      await tx.testimonial.create({
        data: {
          customerName,
          quote,
          location: field(formData, "location") || null,
          serviceName: field(formData, "serviceName") || null,
          rating: Math.min(5, Math.max(1, Number(formData.get("rating") ?? 5))),
          photoUrl: uploadedPhoto?.publicUrl,
          videoUrl: uploadedVideo?.publicUrl || field(formData, "videoUrl") || null,
          projectId: field(formData, "projectId") || null,
          consented,
          published: consented && formData.get("published") === "yes",
          featured: formData.get("featured") === "yes",
          sortOrder: (last._max.sortOrder ?? -1) + 1,
        },
      });
      if (uploadedPhoto) await tx.mediaAsset.create({ data: uploadedPhoto });
      if (uploadedVideo) await tx.mediaAsset.create({ data: uploadedVideo });
    });
  } catch (error) {
    await removeUploads([uploadedPhoto, uploadedVideo]);
    throw error;
  }

  revalidatePath("/admin/testimonials");
  revalidateEditorialPages();
}

export async function updateTestimonialFlag(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  const flag = z.enum(["published", "featured"]).safeParse(formData.get("flag"));
  const value = formData.get("value") === "true";
  if (!id || !flag.success) return;

  if (flag.data === "published") {
    const item = await prisma.testimonial.findUnique({ where: { id }, select: { consented: true } });
    await prisma.testimonial.update({ where: { id }, data: { published: Boolean(item?.consented) && value } });
  } else {
    await prisma.testimonial.update({ where: { id }, data: { featured: value } });
  }
  revalidatePath("/admin/testimonials");
  revalidateEditorialPages();
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  if (!id) return;
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/admin/testimonials");
  revalidateEditorialPages();
}

export async function createProject(formData: FormData) {
  await requireAdmin();
  const title = field(formData, "title");
  const slug = field(formData, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");
  const summary = field(formData, "summary");
  const image = formData.get("heroImage");
  if (title.length < 2 || slug.length < 2 || summary.length < 10 || !(image instanceof File) || image.size === 0) return;

  const uploaded = await saveUploadedImage(image);
  try {
    await prisma.$transaction(async (tx) => {
      const last = await tx.project.aggregate({ _max: { sortOrder: true } });
      await tx.project.create({
        data: {
          title,
          slug,
          summary,
          story: field(formData, "story") || null,
          location: field(formData, "location") || null,
          serviceType: field(formData, "serviceType") || "Garden project",
          heroImage: uploaded.publicUrl,
          galleryUrls: [],
          status: field(formData, "status") as ProjectStatus,
          published: formData.get("published") === "yes",
          featured: formData.get("featured") === "yes",
          sortOrder: (last._max.sortOrder ?? -1) + 1,
        },
      });
      await tx.mediaAsset.create({ data: uploaded });
    });
  } catch (error) {
    await removeUploads([uploaded]);
    throw error;
  }

  revalidatePath("/admin/projects");
  revalidateEditorialPages();
}

export async function updateProjectFlag(formData: FormData) {
  await requireAdmin();
  const id = field(formData, "id");
  const flag = z.enum(["published", "featured"]).safeParse(formData.get("flag"));
  const value = formData.get("value") === "true";
  if (!id || !flag.success) return;

  await prisma.project.update({ where: { id }, data: flag.data === "published" ? { published: value } : { featured: value } });
  revalidatePath("/admin/projects");
  revalidateEditorialPages();
}

export async function saveContentOrder(formData: FormData) {
  await requireAdmin();
  const kind = z.enum(["service", "project", "testimonial"]).safeParse(formData.get("kind"));
  let ids: unknown;
  try {
    ids = JSON.parse(field(formData, "ids"));
  } catch {
    return;
  }
  const parsedIds = z.array(z.string().min(1)).max(100).safeParse(ids);
  if (!kind.success || !parsedIds.success) return;

  await prisma.$transaction(parsedIds.data.map((id, sortOrder) => {
    if (kind.data === "service") return prisma.service.update({ where: { id }, data: { sortOrder } });
    if (kind.data === "project") return prisma.project.update({ where: { id }, data: { sortOrder } });
    return prisma.testimonial.update({ where: { id }, data: { sortOrder } });
  }));

  revalidatePath(`/admin/${kind.data === "testimonial" ? "testimonials" : `${kind.data}s`}`);
  revalidateEditorialPages();
}

const settingsSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  whatsapp: z.string().min(7).max(30),
  address: z.string().max(200),
  instagramUrl: z.union([z.string().url(), z.literal("")]),
  facebookUrl: z.union([z.string().url(), z.literal("")]),
});

export async function updateSiteSettings(formData: FormData) {
  await requireAdmin();
  const parsed = settingsSchema.safeParse({
    email: field(formData, "email"),
    phone: field(formData, "phone"),
    whatsapp: field(formData, "whatsapp"),
    address: field(formData, "address"),
    instagramUrl: field(formData, "instagramUrl"),
    facebookUrl: field(formData, "facebookUrl"),
  });
  if (!parsed.success) return;

  await prisma.siteSetting.upsert({
    where: { id: "main" },
    create: {
      id: "main",
      email: parsed.data.email || siteConfig.email,
      phone: parsed.data.phone || siteConfig.phone,
      whatsapp: parsed.data.whatsapp || siteConfig.whatsapp,
      address: parsed.data.address || null,
      instagramUrl: parsed.data.instagramUrl || null,
      facebookUrl: parsed.data.facebookUrl || null,
    },
    update: {
      email: parsed.data.email,
      phone: parsed.data.phone,
      whatsapp: parsed.data.whatsapp,
      address: parsed.data.address || null,
      instagramUrl: parsed.data.instagramUrl || null,
      facebookUrl: parsed.data.facebookUrl || null,
    },
  });

  revalidatePath("/admin/settings");
  revalidatePath("/contact");
  revalidatePath("/", "layout");
}
