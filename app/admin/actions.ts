"use server";

import { unlink } from "node:fs/promises";
import path from "node:path";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { clearAdminSession, getAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { services } from "@/lib/site-content";
import { getUploadDirectory, saveUploadedImage } from "@/lib/uploads";
import { BookingStatus, ProjectStatus } from "@/generated/prisma/enums";

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

const bookingStatuses = z.enum(["NEW", "CONTACTED", "SITE_VISIT_SCHEDULED", "QUOTED", "CONFIRMED", "IN_PROGRESS", "COMPLETED", "CANCELLED"]);

export async function updateBookingStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const parsed = bookingStatuses.safeParse(formData.get("status"));
  if (!id || !parsed.success) return;
  await prisma.booking.update({ where: { id }, data: { status: parsed.data as BookingStatus } });
  revalidatePath("/admin/bookings");
  revalidatePath("/admin");
}

export async function resolveMessage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.contactMessage.update({ where: { id }, data: { resolved: true } });
  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}

export async function seedServices() {
  await requireAdmin();
  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: { slug: service.slug, title: service.title, eyebrow: service.eyebrow, excerpt: service.excerpt, description: service.description, imageUrl: service.image, features: service.features, process: service.process, sortOrder: Number(service.number) },
      update: { title: service.title, eyebrow: service.eyebrow, excerpt: service.excerpt, description: service.description, imageUrl: service.image, features: service.features, process: service.process, sortOrder: Number(service.number) },
    });
  }
  revalidatePath("/admin/services");
}

export async function createTestimonial(formData: FormData) {
  await requireAdmin();
  const customerName = String(formData.get("customerName") ?? "").trim();
  const quote = String(formData.get("quote") ?? "").trim();
  if (customerName.length < 2 || quote.length < 10) return;
  const photo = formData.get("photo");
  let uploaded: Awaited<ReturnType<typeof saveUploadedImage>> | null = null;
  try {
    if (photo instanceof File && photo.size > 0) uploaded = await saveUploadedImage(photo);
    await prisma.$transaction(async (tx) => {
      await tx.testimonial.create({
        data: {
          customerName,
          quote,
          location: String(formData.get("location") ?? "").trim() || null,
          serviceName: String(formData.get("serviceName") ?? "").trim() || null,
          rating: Math.min(5, Math.max(1, Number(formData.get("rating") ?? 5))),
          photoUrl: uploaded?.publicUrl,
          videoUrl: String(formData.get("videoUrl") ?? "").trim() || null,
          consented: formData.get("consented") === "yes",
          published: formData.get("published") === "yes",
          featured: formData.get("featured") === "yes",
        },
      });
      if (uploaded) await tx.mediaAsset.create({ data: uploaded });
    });
    revalidatePath("/admin/testimonials");
    revalidatePath("/testimonials");
  } catch (error) {
    if (uploaded) await unlink(path.join(getUploadDirectory(), uploaded.filename)).catch(() => undefined);
    throw error;
  }
}

export async function toggleTestimonial(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const published = formData.get("published") === "true";
  if (!id) return;
  await prisma.testimonial.update({ where: { id }, data: { published } });
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonials");
}

export async function createProject(formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim().toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");
  const summary = String(formData.get("summary") ?? "").trim();
  const image = formData.get("heroImage");
  if (title.length < 2 || slug.length < 2 || summary.length < 10 || !(image instanceof File) || image.size === 0) return;
  const uploaded = await saveUploadedImage(image);
  try {
    await prisma.$transaction(async (tx) => {
      await tx.project.create({
        data: {
          title, slug, summary,
          story: String(formData.get("story") ?? "").trim() || null,
          location: String(formData.get("location") ?? "").trim() || null,
          serviceType: String(formData.get("serviceType") ?? "Garden project").trim(),
          heroImage: uploaded.publicUrl,
          galleryUrls: [],
          status: (String(formData.get("status") ?? "COMPLETED") as ProjectStatus),
          published: formData.get("published") === "yes",
          featured: formData.get("featured") === "yes",
        },
      });
      await tx.mediaAsset.create({ data: uploaded });
    });
    revalidatePath("/admin/projects");
    revalidatePath("/our-work");
  } catch (error) {
    await unlink(path.join(getUploadDirectory(), uploaded.filename)).catch(() => undefined);
    throw error;
  }
}

export async function toggleProject(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await prisma.project.update({ where: { id }, data: { published: formData.get("published") === "true" } });
  revalidatePath("/admin/projects");
  revalidatePath("/our-work");
}
