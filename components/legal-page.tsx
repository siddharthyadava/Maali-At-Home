import { Eyebrow } from "@/components/eyebrow";

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: { title: string; copy: string }[] }) {
  return (
    <section className="legal-page"><div className="shell legal-shell"><Eyebrow>Maali At Home</Eyebrow><h1>{title}</h1><p className="legal-intro">{intro}</p><p className="legal-date">Draft for business review before launch</p>{sections.map((section) => <article key={section.title}><h2>{section.title}</h2><p>{section.copy}</p></article>)}</div></section>
  );
}
