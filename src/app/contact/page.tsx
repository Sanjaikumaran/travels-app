import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import { getSiteSettings } from "@/lib/site-settings";
export const metadata: Metadata = { title: "Contact SK Acting Driver Service", description: "Contact SK Acting Driver Service by phone or WhatsApp for acting driver and travels enquiries." };
export default async function Contact(){
 const s=await getSiteSettings();
 return <SiteLayout><section className="section"><div className="container" style={{maxWidth:800}}><span className="eyebrow">Contact</span><h1 style={{fontSize:"3rem"}}>Let's discuss your trip</h1><p className="muted">Call or WhatsApp us with your pickup location, destination, travel date and service requirement.</p><div className="service-grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",marginTop:30}}><div className="card"><h3>Call us</h3><p><a href={`tel:${s.primaryPhone}`}>{s.primaryPhone}</a></p><p><a href={`tel:${s.secondaryPhone}`}>{s.secondaryPhone}</a></p></div><div className="card"><h3>WhatsApp</h3><a className="btn btn-primary" href={`https://wa.me/${s.whatsappNumber}`}>Message us</a></div><div className="card"><h3>Location</h3><p className="muted">{s.address}</p>{s.email&&<p><a href={`mailto:${s.email}`}>{s.email}</a></p>}</div></div></div></section></SiteLayout>;
}
