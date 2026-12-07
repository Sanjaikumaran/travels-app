import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createAdminSession } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();
    const validEmail =
      typeof email === "string" &&
      email.toLowerCase() === (process.env.ADMIN_EMAIL || "").toLowerCase();
    const hash = process.env.ADMIN_PASSWORD_HASH || "";
    const validPassword =
      typeof password === "string" &&
      hash.startsWith("$2") &&
      (await bcrypt.compare(password, hash));
    if (!validEmail || !validPassword)
      return NextResponse.json(
        { error: "Invalid login details." },
        { status: 401 },
      );
    await createAdminSession();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 400 });
  }
}
