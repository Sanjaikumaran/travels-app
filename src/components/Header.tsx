import Link from "next/link";
import { getSiteSettings } from "@/lib/site-settings";
export default async function Header() {
  const settings = await getSiteSettings();
  return <header className="container site-header">
    <Link href="/" className="brand"><span className="brand-mark">SK</span><span>{settings.businessName}<br/><small style={{fontWeight:500,color:"#667085"}}>Service & Travels</small></span></Link>
    <nav className="nav"><Link href="/">Home</Link><Link href="/about">About</Link><Link href="/services">Services</Link><Link href="/booking">Book Now</Link><Link href="/contact">Contact</Link></nav>
    <a className="btn btn-primary" href="/booking">Enquire Now</a>
  </header>;
}
