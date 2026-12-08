import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db } from "@/lib/db";
import { enquirySchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const parsed = enquirySchema.safeParse(await request.json());
    if (!parsed.success)
      return NextResponse.json(
        { error: "Please check the required fields and try again." },
        { status: 400 },
      );
    const data = parsed.data;
    const enquiry = await db.enquiry.create({
      data: {
        customerName: data.customerName,
        phone: data.phone,
        email: data.email || null,
        serviceType: data.serviceType,
        travelType: data.travelType || null,
        pickupLocation: data.pickupLocation,
        dropLocation: data.dropLocation || null,
        startDate: data.startDate,
        pickupTime: data.pickupTime,
        endDate: data.endDate || null,
        carBrand: data.carBrand || null,
        carModel: data.carModel || null,
        transmission: data.transmission || null,
        remarks: data.remarks || null,
      },
    });

    const settings = await db.siteSettings.upsert({
      where: { id: 1 },
      create: {},
      update: {},
    });

    const to = settings.notificationTo || process.env.ADMIN_EMAIL;

    if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const details = [
        `Booking Enquiry #${enquiry.id}`,
        `Name: ${enquiry.customerName}`,
        `Phone: ${enquiry.phone}`,
        `Email: ${enquiry.email || "-"}`,
        `Service: ${enquiry.serviceType}`,
        `Trip: ${enquiry.travelType || "-"}`,
        `Pickup: ${enquiry.pickupLocation}`,
        `Drop: ${enquiry.dropLocation || "-"}`,
        `Start: ${enquiry.startDate} ${enquiry.pickupTime}`,
        `End date: ${enquiry.endDate || "-"}`,
        `Car: ${enquiry.carBrand || ""} ${enquiry.carModel || ""}`,
        `Transmission: ${enquiry.transmission || "-"}`,
        `Remarks: ${enquiry.remarks || "-"}`,
      ].join("\n");

      const emails = [];

      // Notify the business owner.
      if (to) {
        emails.push(
          transporter.sendMail({
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to,
            subject: `New website enquiry #${enquiry.id}`,
            text: details,
          }),
        );
      }
      console.log("to", to);
      console.log("enquiry.email", enquiry.email);
      // Send confirmation receipt to the customer.
      if (enquiry.email) {
        emails.push(
          transporter.sendMail({
            from: process.env.SMTP_FROM || process.env.SMTP_USER,
            to: enquiry.email,
            subject: `Enquiry Received - SK Acting Driver Service #${enquiry.id}`,
            text: `Dear ${enquiry.customerName},

Thank you for contacting SK Acting Driver Service!

We have successfully received your booking enquiry.

Your enquiry details:
${details}

Our team will review your enquiry and contact you using the phone number or email provided.

Please note: This is an enquiry acknowledgement, not a confirmed booking. Your booking will be confirmed separately after we contact you.

For assistance, contact us:
Phone: 8531844300 / 6383045206
WhatsApp: https://wa.me/918531844300

Thank you,
SK Acting Driver Service
Safe Ride. Always On Time.`,
          }),
        );
      }

      await Promise.all(emails);
    }

    return NextResponse.json({ id: enquiry.id }, { status: 201 });
  } catch (error) {
    console.error("Enquiry submission error:", error);

    return NextResponse.json(
      {
        error:
          "Unable to submit your enquiry right now. Please call or WhatsApp us.",
      },
      { status: 500 },
    );
  }
}
