"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { services } from "@/lib/site-content";

type SubmissionState = { type: "idle" | "loading" | "success" | "error"; message?: string; reference?: string };

export function BookingForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";
  const [state, setState] = useState<SubmissionState>({ type: "idle" });

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState({ type: "loading" });
    const form = event.currentTarget;
    const body = new FormData(form);

    try {
      const response = await fetch("/api/bookings", { method: "POST", body });
      const payload = (await response.json()) as { message?: string; reference?: string };
      if (!response.ok) throw new Error(payload.message ?? "We could not submit your request.");
      form.reset();
      setState({ type: "success", message: payload.message, reference: payload.reference });
    } catch (error) {
      setState({ type: "error", message: error instanceof Error ? error.message : "Something went wrong." });
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} encType="multipart/form-data">
      <div className="form-grid">
        <div className="field"><label htmlFor="name">Your name *</label><input id="name" name="name" autoComplete="name" required minLength={2} /></div>
        <div className="field"><label htmlFor="phone">Phone number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" required pattern="[0-9+() -]{8,20}" /></div>
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" /></div>
        <div className="field"><label htmlFor="city">City / Area *</label><input id="city" name="city" autoComplete="address-level2" required /></div>
        <div className="field"><label htmlFor="pincode">Pincode</label><input id="pincode" name="pincode" inputMode="numeric" pattern="[0-9]{6}" /></div>
        <div className="field">
          <label htmlFor="spaceType">Your space *</label>
          <select id="spaceType" name="spaceType" required defaultValue="">
            <option value="" disabled>Select a space</option>
            <option>Balcony</option><option>Terrace / rooftop</option><option>Indoor area</option><option>Garden</option><option>Office / commercial</option><option>Other</option>
          </select>
        </div>
        <div className="field field-full">
          <label htmlFor="serviceSlug">Service you are considering *</label>
          <select id="serviceSlug" name="serviceSlug" required defaultValue={services.some((service) => service.slug === requestedService) ? requestedService : ""}>
            <option value="" disabled>Select a service</option>
            {services.map((service) => <option key={service.slug} value={service.slug}>{service.title}</option>)}
          </select>
        </div>
        <div className="field"><label htmlFor="preferredDate">Preferred consultation date</label><input id="preferredDate" name="preferredDate" type="date" /></div>
        <div className="field">
          <label htmlFor="budget">Approximate budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="">Prefer to discuss</option><option value="Under ₹25,000">Under ₹25,000</option><option value="₹25,000–₹75,000">₹25,000–₹75,000</option><option value="₹75,000–₹1,50,000">₹75,000–₹1,50,000</option><option value="Above ₹1,50,000">Above ₹1,50,000</option>
          </select>
        </div>
        <div className="field field-full"><label htmlFor="message">What would you like the space to become?</label><textarea id="message" name="message" placeholder="Tell us about the size, light, current condition and what you have in mind." /></div>
        <div className="field field-full">
          <label htmlFor="photos">Photos of your space</label>
          <input id="photos" name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple />
          <small>Up to 5 images. JPG, PNG, WebP or AVIF; maximum 8 MB each.</small>
        </div>
      </div>
      <label className="consent-field"><input name="contactConsent" type="checkbox" value="yes" required /><span>I agree to be contacted about this enquiry and accept the privacy policy.</span></label>
      <button className="button button-dark" type="submit" disabled={state.type === "loading"}>{state.type === "loading" ? "Sending request…" : "Request a consultation"}</button>
      {state.type === "success" ? <p className="form-status" role="status">{state.message} {state.reference ? <strong>Reference: {state.reference}</strong> : null}</p> : null}
      {state.type === "error" ? <p className="form-status form-status-error" role="alert">{state.message}</p> : null}
    </form>
  );
}
