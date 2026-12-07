import Link from "next/link";
import { getSiteSettings } from "@/lib/site-settings";
export default async function Footer() {
  const s = await getSiteSettings();
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><div className="brand" style={{color:"white"}}><span className="brand-mark">SK</span>{s.businessName}</div><p style={{maxWidth:390,lineHeight:1.8,color:"#c6d0df"}}>{s.tagline} {s.aboutText}</p></div>
      <div><strong>Explore</strong><p><Link href="/about">About us</Link></p><p><Link href="/services">Services</Link></p><p><Link href="/booking">Book a service</Link></p></div>
      <div><strong>Contact</strong><p><a href={`tel:${s.primaryPhone}`}>{s.primaryPhone}</a></p><p><a href={`tel:${s.secondaryPhone}`}>{s.secondaryPhone}</a></p><p>{s.address}</p>{s.email&&<p><a href={`mailto:${s.email}`}>{s.email}</a></p>}</div>
    </div><hr style={{borderColor:"#ffffff20",margin:"30px 0 18px"}}/><small>© {new Date().getFullYear()} {s.businessName}. All rights reserved.</small>
  </div></footer>;
}
