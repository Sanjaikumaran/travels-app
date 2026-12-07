import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import BookingForm from "@/components/BookingForm";
export const metadata: Metadata = { title: "Book an Acting Driver or Travels Service", description: "Submit your acting driver or travels booking enquiry with pickup, destination, date, time and vehicle preferences." };
export default function Booking(){return <SiteLayout><section className="section" style={{background:"#f6f8fb"}}><div className="container" style={{maxWidth:850}}><div className="section-heading"><span className="eyebrow">Booking enquiry</span><h1 style={{fontSize:"clamp(2.2rem,5vw,3.5rem)"}}>Share your travel requirements</h1><p className="muted">Submitting this form sends an enquiry, not an automatically confirmed booking. We will contact you to confirm availability and pricing.</p></div><BookingForm/></div></section></SiteLayout>}
