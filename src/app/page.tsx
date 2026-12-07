import Link from "next/link";
import SiteLayout from "@/components/SiteLayout";

const services = [
  ["🚘","Acting Driver Service","Book a driver to drive your own car for local trips, outstation journeys and planned travel."],
  ["🚖","Travels with Driver","Enquire about a car or suitable vehicle with a driver for your travel requirements."],
  ["🛫","Airport & Railway Transfers","Plan a pickup or drop-off with your preferred date, time and location."],
  ["🧳","Outstation Trips","Share your destination, travel dates and return plan to request a suitable quote."],
  ["⏱️","Hourly & Full-day Booking","Ask for a driver or vehicle for a few hours or a full day."],
  ["👨‍👩‍👧","Family & Group Travel","Tell us your passenger and luggage requirements so we can discuss suitable options."]
];

export default function Home() {
  return <SiteLayout>
    <section className="hero"><div className="container hero-inner">
      <div><span className="eyebrow" style={{color:"#f4c75e"}}>SK ACTING DRIVER SERVICE</span><h1>Your journey.<br/>Your comfort.<br/><span style={{color:"#f4b72d"}}>Our priority.</span></h1>
        <p>Looking for an acting driver or a travels service? Share your trip details and requirements. We will contact you to discuss availability and pricing.</p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:25}}><Link className="btn btn-primary" href="/booking">Book / Send Enquiry →</Link><a className="btn" style={{border:"1px solid #ffffff55",color:"white"}} href="https://wa.me/918531844300">WhatsApp Us</a></div>
        <div className="stats"><div className="stat"><strong>Acting Driver</strong><span>Your own car</span></div><div className="stat"><strong>Travels</strong><span>Vehicle enquiries</span></div><div className="stat"><strong>Local & Outstation</strong><span>Flexible trip plans</span></div></div>
      </div><div className="hero-art"><div style={{textAlign:"center"}}><div className="hero-car">🚘</div><div style={{fontWeight:800,fontSize:"1.2rem"}}>Safe Ride. Always On Time.</div><div style={{color:"#d7dfeb",marginTop:8}}>Your trip starts with an enquiry</div></div></div>
    </div></section>
    <section className="section"><div className="container"><div className="section-heading"><span className="eyebrow">What we offer</span><h2>Driver and travel services for your plans</h2><p className="muted">Choose the service you need, share your journey details and send an enquiry. Availability and final pricing are confirmed directly with you.</p></div>
      <div className="service-grid">{services.map(([icon,title,desc])=><article className="card" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p className="muted">{desc}</p><Link href="/booking" style={{fontWeight:800,color:"#9b6900"}}>Enquire now →</Link></article>)}</div>
    </div></section>
    <section style={{background:"#f6f8fb"}} className="section"><div className="container" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:35,alignItems:"center"}}><div><span className="eyebrow">Simple booking process</span><h2 style={{fontSize:"2.5rem"}}>Tell us what your journey needs</h2><p className="muted">Send your pickup and destination, travel date and time, service type and any special instructions. We will contact you to confirm the details.</p><Link className="btn btn-dark" href="/booking">Start an enquiry</Link></div><div className="card"><h3>Booking details to keep ready</h3><ul className="muted" style={{lineHeight:2.1,paddingLeft:20}}><li>Pickup and drop locations</li><li>Start date, end date and pickup time</li><li>Acting driver or travels service</li><li>Car make, model and transmission (for acting driver)</li><li>Passenger needs and additional remarks</li></ul></div></div></section>
    <section className="section"><div className="container" style={{textAlign:"center"}}><span className="eyebrow">Ready to plan?</span><h2 style={{fontSize:"2.5rem"}}>Send your booking enquiry today</h2><p className="muted">Call us or share your requirements through the booking form.</p><p style={{fontSize:"1.3rem",fontWeight:800}}>8531844300 · 6383045206</p><Link href="/booking" className="btn btn-primary">Book / Enquire</Link></div></section>
  </SiteLayout>;
}
