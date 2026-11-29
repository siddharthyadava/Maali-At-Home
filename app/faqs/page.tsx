import type { Metadata } from "next";
import { CtaSection } from "@/components/cta-section";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/site-content";

export const metadata: Metadata = { title: "Frequently Asked Questions", description: "Answers about Maali At Home services, consultations and garden care." };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="A useful place to begin" title="Questions, answered" accent="simply." copy="A few practical answers before we talk about your space." />
      <section className="section"><div className="shell faq-list faq-list-wide">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></section>
      <CtaSection eyebrow="Still wondering?" title="Let’s talk it through." />
    </>
  );
}
