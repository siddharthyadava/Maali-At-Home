import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const name = process.env.ADMIN_NAME?.trim() || "Maali Admin";
const connectionString = process.env.DATABASE_URL;

if (!connectionString || !email || !password) {
  console.error("Set DATABASE_URL, ADMIN_EMAIL and ADMIN_PASSWORD before running npm run admin:create.");
  process.exit(1);
}
if (password.length < 12) {
  console.error("ADMIN_PASSWORD must contain at least 12 characters.");
  process.exit(1);
}

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
const passwordHash = await bcrypt.hash(password, 12);
await prisma.adminUser.upsert({ where: { email }, create: { email, name, passwordHash }, update: { name, passwordHash, active: true } });
await prisma.$disconnect();
console.log(`Admin account ready for ${email}.`);
