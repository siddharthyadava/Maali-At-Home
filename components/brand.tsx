import Link from "next/link";
import { Sprout } from "lucide-react";

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand ${inverse ? "brand-inverse" : ""}`} href="/" aria-label="Maali At Home, home">
      <span className="brand-mark" aria-hidden="true">
        <Sprout size={21} strokeWidth={1.45} />
      </span>
      <span className="brand-name">
        maali <em>at home</em>
      </span>
    </Link>
  );
}
