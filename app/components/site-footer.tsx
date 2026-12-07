import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { services } from "../lib/services";

const footerNavigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact-us" },
];

export function SiteFooter() {
  return (
    <footer className="home-footer" data-node-id="2021:344">
      <div className="home-footer__top">
        <Link className="home-footer__brand" href="/" aria-label="GMFB home"><BrandMark large /></Link>
        <div className="home-footer__links">
          <div className="home-footer__services"><h3>Services</h3><nav aria-label="Footer services">{services.map((service) => <Link key={service.id} href={`/services#${service.id}`}>{service.id === "service-leads" ? "Lead generations" : service.title}</Link>)}</nav></div>
          <div><h3>Explore</h3><nav aria-label="Footer navigation">{footerNavigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav></div>
          <div className="home-footer__contact"><h3>Get in touch</h3><a href="mailto:info@gmfb.co.nz">info@gmfb.co.nz</a><a href="tel:+64212492619">021 249 2619</a><p>Auckland, New Zealand</p></div>
        </div>
      </div>
      <div className="home-footer__bottom"><p>© 2026 GMFB. Built for better business.</p><nav className="home-footer__meta" aria-label="Footer policies and social links"><Link href="/privacy-policy">Privacy</Link><span aria-hidden="true">·</span><span>Terms</span><span aria-hidden="true">·</span><a href="https://www.facebook.com/GMFB.ltd/" target="_blank" rel="noopener noreferrer">Facebook</a><span aria-hidden="true">·</span><a href="https://www.instagram.com/gmfb.ltd/" target="_blank" rel="noopener noreferrer">Instagram</a><span aria-hidden="true">·</span><a href="https://www.linkedin.com/company/gmfb/home/" target="_blank" rel="noopener noreferrer">LinkedIn</a></nav></div>
    </footer>
  );
}
