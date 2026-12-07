import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db } from "@/lib/db";
import { enquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });

    const data = parsed.data;
    const enquiry = await db.enquiry.create({ data: {
      customerName: data.customerName, phone: data.phone, email: data.email || null,
      serviceType: data.serviceType, travelType: data.travelType || null,
      pickupLocation: data.pickupLocation, dropLocation: data.dropLocation || null,
      startDate: data.startDate, pickupTime: data.pickupTime, endDate: data.endDate || null,
      carBrand: data.carBrand || null, carModel: data.carModel || null,
      transmission: data.transmission || null, remarks: data.remarks || null
    }});

    const settings = await db.siteSettings.upsert({ where: { id: 1 }, create: {}, update: {} });
    const to = settings.notificationTo || process.env.ADMIN_EMAIL;
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && to) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER, to,
        subject: `New website enquiry #${enquiry.id}`,
        text: [
          `Name: ${enquiry.customerName}`, `Phone: ${enquiry.phone}`, `Email: ${enquiry.email || "-"}`,
          `Service: ${enquiry.serviceType}`, `Trip: ${enquiry.travelType || "-"}`,
          `Pickup: ${enquiry.pickupLocation}`, `Drop: ${enquiry.dropLocation || "-"}`,
          `Start: ${enquiry.startDate} ${enquiry.pickupTime}`, `End date: ${enquiry.endDate || "-"}`,
          `Car: ${enquiry.carBrand || ""} ${enquiry.carModel || ""}`, `Transmission: ${enquiry.transmission || "-"}`,
          `Remarks: ${enquiry.remarks || "-"}`
        ].join("\n")
      });
    }
    return NextResponse.json({ id: enquiry.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to submit your enquiry right now. Please call or WhatsApp us." }, { status: 500 });
  }
}
