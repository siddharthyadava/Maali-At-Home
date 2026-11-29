import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

export function CtaSection({
  eyebrow = "Your little green chapter",
  title = "Shall we make something grow?",
  copy = "Tell us about your space. We’ll help you find a practical place to begin.",
}: {
  eyebrow?: string;
  title?: string;
  copy?: string;
}) {
  return (
    <section className="cta-section">
      <div className="cta-flower" aria-hidden="true">✳</div>
      <Eyebrow light>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      <p>{copy}</p>
      <Link className="button button-light" href="/book">Book a consultation</Link>
      <span className="cta-footnote">No pressure. Just a good place to start.</span>
    </section>
  );
}
