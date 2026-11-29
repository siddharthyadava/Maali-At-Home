import { unlink } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { getUploadDirectory, saveUploadedImage } from "@/lib/uploads";

export const runtime = "nodejs";

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(8).max(20).regex(/^[0-9+() -]+$/),
  email: z.union([z.literal(""), z.email()]).optional(),
  city: z.string().trim().min(2).max(120),
  pincode: z.union([z.literal(""), z.string().regex(/^\d{6}$/)]).optional(),
  spaceType: z.string().trim().min(2).max(80),
  serviceSlug: z.string().trim().min(2).max(100),
  preferredDate: z.string().optional(),
  budget: z.string().trim().max(80).optional(),
  message: z.string().trim().max(2000).optional(),
  contactConsent: z.literal("yes"),
});

function createReference() {
  const date = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const suffix = crypto.randomUUID().slice(0, 6).toUpperCase();
  return `MAALI-${date}-${suffix}`;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`booking:${forwarded}`)) {
    return NextResponse.json({ message: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ message: "Booking storage is being configured. Please contact us by phone or email for now." }, { status: 503 });
  }

  const savedFiles: Awaited<ReturnType<typeof saveUploadedImage>>[] = [];
  try {
    const formData = await request.formData();
    const parsed = bookingSchema.safeParse({
      name: formData.get("name"), phone: formData.get("phone"), email: formData.get("email"), city: formData.get("city"), pincode: formData.get("pincode"),
      spaceType: formData.get("spaceType"), serviceSlug: formData.get("serviceSlug"), preferredDate: formData.get("preferredDate"), budget: formData.get("budget"), message: formData.get("message"), contactConsent: formData.get("contactConsent"),
    });
    if (!parsed.success) return NextResponse.json({ message: "Please check the required details and try again." }, { status: 400 });

    const photos = formData.getAll("photos").filter((item): item is File => item instanceof File && item.size > 0);
    if (photos.length > 5) return NextResponse.json({ message: "Please upload no more than 5 images." }, { status: 400 });
    for (const photo of photos) savedFiles.push(await saveUploadedImage(photo));

    const service = await prisma.service.findUnique({ where: { slug: parsed.data.serviceSlug }, select: { id: true } });
    const preferredDate = parsed.data.preferredDate ? new Date(`${parsed.data.preferredDate}T00:00:00`) : null;
    const booking = await prisma.booking.create({
      data: {
        reference: createReference(), name: parsed.data.name, phone: parsed.data.phone, email: parsed.data.email || null, city: parsed.data.city, pincode: parsed.data.pincode || null,
        spaceType: parsed.data.spaceType, serviceSlug: parsed.data.serviceSlug, preferredDate, budget: parsed.data.budget || null, message: parsed.data.message || null,
        photoUrls: savedFiles.map((file) => file.publicUrl), serviceId: service?.id,
      },
    });
    if (savedFiles.length) await prisma.mediaAsset.createMany({ data: savedFiles });
    return NextResponse.json({ message: "Thank you. Your consultation request has been received.", reference: booking.reference }, { status: 201 });
  } catch (error) {
    await Promise.all(savedFiles.map((file) => unlink(path.join(getUploadDirectory(), file.filename)).catch(() => undefined)));
    console.error("Booking submission failed", error);
    const message = error instanceof Error && error.message.includes("image") ? error.message : "We could not save your request. Please try again or contact us directly.";
    return NextResponse.json({ message }, { status: 500 });
  }
}
