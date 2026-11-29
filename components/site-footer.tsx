import Link from "next/link";
import { Brand } from "@/components/brand";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main shell">
        <div>
          <Brand />
          <p className="footer-tagline">A little closer to nature.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <Link href="/services">Services</Link>
          <Link href="/our-work">Our work</Link>
          <Link href="/testimonials">Customer stories</Link>
          <Link href="/about">Our story</Link>
        </div>
        <div className="footer-column">
          <strong>Start here</strong>
          <Link href="/book">Book a consultation</Link>
          <Link href="/contact">Contact us</Link>
          <Link href="/faqs">FAQs</Link>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
        <div className="footer-note">
          <p>Thoughtful balcony, terrace and home-gardening services made around real homes.</p>
          <Link className="text-link" href="/book">Tell us about your space</Link>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© {new Date().getFullYear()} Maali At Home</span>
        <span className="legal-links">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/admin/login">Admin</Link>
        </span>
      </div>
    </footer>
  );
}
