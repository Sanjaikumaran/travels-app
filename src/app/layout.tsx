import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  title: { default: "SK Acting Driver Service | Acting Driver & Travels in Tamil Nadu", template: "%s | SK Acting Driver Service" },
  description: "Book an acting driver or travels service for local and outstation journeys. Share your trip requirements and receive a booking confirmation from SK Acting Driver Service.",
  keywords: ["acting driver service", "driver booking Tamil Nadu", "outstation driver", "travels booking", "local driver service"],
  openGraph: { type: "website", title: "SK Acting Driver Service", description: "Safe Ride. Always On Time." },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
