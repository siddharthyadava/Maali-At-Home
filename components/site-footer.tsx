import Image from "next/image";
import Link from "next/link";
import { Camera, Flower2, Leaf, Mail, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import { Brand } from "@/components/brand";
import { getSiteSettings } from "@/lib/site-settings";

export async function SiteFooter() {
  const settings = await getSiteSettings();
  const whatsappUrl = `https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`;
  const phoneUrl = `tel:${settings.phone.replace(/\s/g, "")}`;

  return (
    <footer className="site-footer site-footer-redesign">
      <section className="footer-consultation">
        <div className="footer-consultation-inner shell">
          <div className="footer-consultation-copy">
            <span className="footer-consultation-kicker"><Leaf size={17} strokeWidth={1.5} aria-hidden="true" /> Your green chapter starts here</span>
            <h2>Ready to grow your own <em>little world?</em></h2>
            <p>Tell us about your balcony, terrace or garden. We’ll help you find a practical place to begin.</p>
            <Link className="button button-dark" href="/book">Book a consultation</Link>
          </div>
          <div className="footer-consultation-visual">
            <div className="footer-botanical-seal" aria-hidden="true"><Flower2 size={45} strokeWidth={1.05} /></div>
            <div className="footer-photo-arch">
              <Image src="/images/services/balcony-gardens.webp" alt="A warm balcony garden filled with layered plants" fill sizes="(max-width: 760px) 100vw, 52vw" />
            </div>
          </div>
        </div>
      </section>

      <div className="footer-dark">
        <div className="footer-botanical-corner" aria-hidden="true"><Leaf /><Leaf /><Leaf /></div>
        <div className="footer-grid shell">
          <div className="footer-brand-block">
            <Brand inverse />
            <p>A little closer to nature.</p>
            <span>Thoughtful gardens, made around real homes.</span>
          </div>

          <nav className="footer-link-column" aria-label="Footer navigation">
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/our-work">Our work</Link>
            <Link href="/testimonials">Stories</Link>
            <Link href="/about">About us</Link>
          </nav>

          <nav className="footer-link-column" aria-label="Footer services">
            <h3>Services</h3>
            <Link href="/services/balcony-gardens">Balcony gardens</Link>
            <Link href="/services/terrace-makeovers">Terrace makeovers</Link>
            <Link href="/services/garden-care-maintenance">Garden care</Link>
            <Link href="/services">View all services</Link>
          </nav>

          <div className="footer-contact-column">
            <h3>Contact</h3>
            <a href={`mailto:${settings.email}`}><Mail size={19} strokeWidth={1.5} aria-hidden="true" /><span>{settings.email}</span></a>
            <a href={phoneUrl}><Phone size={19} strokeWidth={1.5} aria-hidden="true" /><span>{settings.phone}</span></a>
            <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19} strokeWidth={1.5} aria-hidden="true" /><span>WhatsApp</span></a>
            {settings.instagramUrl ? <a href={settings.instagramUrl} target="_blank" rel="noreferrer"><Camera size={19} strokeWidth={1.5} aria-hidden="true" /><span>Instagram</span></a> : null}
            {settings.facebookUrl ? <a href={settings.facebookUrl} target="_blank" rel="noreferrer"><Users size={19} strokeWidth={1.5} aria-hidden="true" /><span>Facebook</span></a> : null}
            {settings.address ? <p><MapPin size={19} strokeWidth={1.5} aria-hidden="true" /><span>{settings.address}</span></p> : null}
          </div>
        </div>

        <div className="footer-base shell">
          <span>© {new Date().getFullYear()} Maali At Home</span>
          <nav aria-label="Legal links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/admin/login">Admin</Link>
          </nav>
        </div>
        <span className="footer-giant-word" aria-hidden="true">maali</span>
      </div>
    </footer>
  );
}
