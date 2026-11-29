import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email(),
  phone: z.string().trim().max(20).optional(),
  subject: z.string().trim().max(150).optional(),
  message: z.string().trim().min(10).max(2500),
});

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!checkRateLimit(`contact:${forwarded}`)) return NextResponse.json({ message: "Too many requests. Please try again later." }, { status: 429 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ message: "Message storage is being configured. Please email us directly for now." }, { status: 503 });
  try {
    const payload = contactSchema.safeParse(await request.json());
    if (!payload.success) return NextResponse.json({ message: "Please check the form details and try again." }, { status: 400 });
    await prisma.contactMessage.create({ data: { ...payload.data, phone: payload.data.phone || null, subject: payload.data.subject || null } });
    return NextResponse.json({ message: "Thanks. Your message has been received." }, { status: 201 });
  } catch (error) {
    console.error("Contact form failed", error);
    return NextResponse.json({ message: "We could not save your message. Please email us directly." }, { status: 500 });
  }
}
