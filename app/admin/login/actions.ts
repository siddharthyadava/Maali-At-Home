"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createAdminSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export type LoginState = { error?: string };

export async function loginAdmin(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!process.env.DATABASE_URL) return { error: "Database is not configured yet." };
  if (!email || !password) return { error: "Enter your email and password." };

  const admin = await prisma.adminUser.findUnique({ where: { email } }).catch(() => null);
  if (!admin || !admin.active || !(await bcrypt.compare(password, admin.passwordHash))) {
    return { error: "Email or password is incorrect." };
  }

  await createAdminSession({ sub: admin.id, email: admin.email, name: admin.name });
  redirect("/admin");
}
