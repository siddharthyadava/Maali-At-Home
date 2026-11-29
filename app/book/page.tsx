import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/booking-form";
import { Eyebrow } from "@/components/eyebrow";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Share your gardening space and request a consultation with Maali At Home.",
};

export default function BookPage() {
  return (
    <section className="booking-page">
      <div className="booking-intro">
        <Eyebrow>Your little green chapter</Eyebrow>
        <h1>Tell us about your <em>space.</em></h1>
        <p>Share a few practical details and photographs. We will review them before calling, so the first conversation can be useful from the start.</p>
        <div className="booking-expectation">
          <strong>What happens next</strong>
          <ol><li>We review your space and service request.</li><li>Our team contacts you to understand the scope.</li><li>If suitable, we schedule a consultation or site visit.</li></ol>
        </div>
      </div>
      <div className="booking-form-wrap">
        <Suspense fallback={<p>Loading consultation form…</p>}><BookingForm /></Suspense>
      </div>
    </section>
  );
}
