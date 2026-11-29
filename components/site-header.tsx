"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { primaryNavigation } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="announcement">
        <span>A little more outside, every day.</span>
        <span>Thoughtful outdoor spaces, made for you.</span>
      </div>
      <header className="site-header">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="main-navigation" className={`main-nav ${open ? "main-nav-open" : ""}`} aria-label="Main navigation">
          {primaryNavigation.map((item) => (
            <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/book">
            Book a consultation
          </Link>
        </nav>
      </header>
    </>
  );
}
