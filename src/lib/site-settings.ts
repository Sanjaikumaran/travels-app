import { db } from "@/lib/db";

export async function getSiteSettings() {
  return db.siteSettings.upsert({ where: { id: 1 }, create: {}, update: {} });
}
