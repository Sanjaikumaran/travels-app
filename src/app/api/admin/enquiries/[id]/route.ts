import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  const { status } = await request.json();
  if (!["NEW","CONTACTED","CONFIRMED","CLOSED","SPAM"].includes(status)) return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  const item = await db.enquiry.update({ where: { id }, data: { status } });
  return NextResponse.json(item);
}
