import "server-only";

import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site";

export type PublicSiteSettings = {
  email: string;
  phone: string;
  whatsapp: string;
  address: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
};

const fallbackSettings: PublicSiteSettings = {
  email: siteConfig.email,
  phone: siteConfig.phone,
  whatsapp: siteConfig.whatsapp,
  address: null,
  instagramUrl: null,
  facebookUrl: null,
};

export async function getSiteSettings(): Promise<PublicSiteSettings> {
  if (!process.env.DATABASE_URL) return fallbackSettings;

  try {
    const settings = await prisma.siteSetting.findUnique({ where: { id: "main" } });
    if (!settings) return fallbackSettings;

    return {
      email: settings.email,
      phone: settings.phone,
      whatsapp: settings.whatsapp,
      address: settings.address,
      instagramUrl: settings.instagramUrl,
      facebookUrl: settings.facebookUrl,
    };
  } catch {
    return fallbackSettings;
  }
}
