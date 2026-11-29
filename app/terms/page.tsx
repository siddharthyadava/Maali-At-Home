import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return <LegalPage title="Terms & conditions" intro="The basic terms for using this website and requesting Maali At Home services." sections={[
    { title: "Website information", copy: "Website content is general information. Final project scope, materials, timing and pricing are confirmed only in a written quotation or service agreement." },
    { title: "Bookings and consultations", copy: "Submitting a form is a request, not a confirmed appointment. A booking is confirmed after our team accepts the request and communicates the date and applicable charges." },
    { title: "Project estimates", copy: "Estimates are based on the information and site conditions available at the time. Changes in scope, access, materials or site conditions may require a revised estimate." },
    { title: "Plants and natural variation", copy: "Plants are living materials and naturally vary in form, colour and seasonal availability. Care guidance and maintenance responsibilities will be explained for each project." },
    { title: "Cancellations", copy: "Consultation and project cancellation terms, including any non-refundable procurement costs, will be stated in the applicable quotation or confirmation." },
  ]} />;
}
