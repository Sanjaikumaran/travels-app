import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
export async function GET() {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const settings = await db.siteSettings.upsert({ where: { id: 1 }, create: {}, update: {} });
  return NextResponse.json(settings);
}
export async function PUT(request: NextRequest) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json();
  const fields = ["businessName","ownerName","primaryPhone","secondaryPhone","whatsappNumber","email","notificationTo","address","tagline","aboutText"] as const;
  const data: Record<string,string> = {};
  for (const field of fields) if (typeof body[field] === "string") data[field] = body[field].trim().slice(0, 2000);
  const settings = await db.siteSettings.upsert({ where: { id: 1 }, create: data, update: data });
  return NextResponse.json(settings);
}
