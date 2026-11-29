import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/eyebrow";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Get in touch with Maali At Home." };

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;
  return (
    <section className="contact-page">
      <div className="contact-intro">
        <Eyebrow>Every good thing starts somewhere</Eyebrow>
        <h1>Tell us about your little <em>outside.</em></h1>
        <p>For a new project, the consultation form is the most useful place to begin. For everything else, write or call us.</p>
        <div className="contact-methods">
          <a href={`mailto:${siteConfig.email}`}><Mail size={21} /><span><small>Email</small>{siteConfig.email}</span></a>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}><Phone size={21} /><span><small>Phone</small>{siteConfig.phone}</span></a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={21} /><span><small>WhatsApp</small>Start a conversation</span></a>
          <div><MapPin size={21} /><span><small>Service area</small>Confirm your location with our team</span></div>
        </div>
      </div>
      <div className="contact-form-panel">
        <h2>Write us a note</h2>
        <p>For general questions, partnerships or follow-ups.</p>
        <ContactForm />
      </div>
    </section>
  );
}
