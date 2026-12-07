import type { Metadata } from "next";
import SiteLayout from "@/components/SiteLayout";
import Link from "next/link";
export const metadata: Metadata = { title: "Acting Driver & Travels Services", description: "Explore acting driver, local, outstation, airport transfer and travels enquiries with SK Acting Driver Service." };
const items = [
 ["Acting Driver – Local","A driver to operate your own car for local travel. Mention your pickup, destination, date and required hours."],
 ["Acting Driver – Outstation","For trips outside your local area. Include destination, return date and expected schedule."],
 ["Hourly / Full-day Driver","Share the number of hours or full-day requirement, pickup location and preferred start time."],
 ["Travels – Local","Enquire about a vehicle with a driver for local journeys, appointments and family travel."],
 ["Travels – Outstation","Share your route, dates, passenger count and preferred vehicle category for a quote."],
 ["Airport / Railway Transfer","Provide pickup or drop details, terminal or station information and arrival/departure time."]
];
export default function Services(){return <SiteLayout><section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">Our services</span><h1 style={{fontSize:"clamp(2.4rem,5vw,4rem)"}}>Choose the service you need</h1><p className="muted">Service availability and pricing depend on your route, date, duration and requirements. Submit an enquiry for confirmation.</p></div><div className="service-grid">{items.map(([name,desc])=><article className="card" key={name}><div className="service-icon">✓</div><h3>{name}</h3><p className="muted">{desc}</p><Link href="/booking" style={{fontWeight:800,color:"#9b6900"}}>Request details →</Link></article>)}</div></div></section></SiteLayout>}
