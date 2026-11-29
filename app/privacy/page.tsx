import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return <LegalPage title="Privacy policy" intro="How enquiry, booking and media information is handled on Maali At Home." sections={[
    { title: "Information we collect", copy: "We may collect contact details, service preferences, location information, messages and photographs that you intentionally submit through our forms." },
    { title: "How information is used", copy: "Submitted information is used to review enquiries, plan consultations, prepare service estimates, communicate about projects and improve service delivery." },
    { title: "Photographs and testimonials", copy: "Space photographs submitted for an enquiry are not public by default. Customer reviews, names, photographs or videos are published only after explicit consent is recorded." },
    { title: "Storage and security", copy: "Information is stored on controlled infrastructure with access limited to authorised administrators. Operational backups may retain data for a limited period." },
    { title: "Your choices", copy: "You may ask us to correct or delete personal information, subject to records we must retain for legitimate business or legal purposes." },
  ]} />;
}
