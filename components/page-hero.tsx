import Image from "next/image";
import { Eyebrow } from "@/components/eyebrow";

export function PageHero({
  eyebrow,
  title,
  accent,
  copy,
  image,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  copy: string;
  image?: string;
}) {
  return (
    <section className={`page-hero ${image ? "page-hero-with-image" : ""}`}>
      <div className="page-hero-copy shell">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>
          {title} {accent ? <em>{accent}</em> : null}
        </h1>
        <p>{copy}</p>
      </div>
      {image ? (
        <div className="page-hero-image">
          <Image src={image} alt="A warm, plant-filled home garden" fill loading="eager" sizes="(max-width: 800px) 100vw, 50vw" />
        </div>
      ) : null}
    </section>
  );
}
