"use client";

import Link from "next/link";
import { Menu, Sprout, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { primaryNavigation } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const updateScrolledState = () => setScrolled(window.scrollY > 20);

    updateScrolledState();
    window.addEventListener("scroll", updateScrolledState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolledState);
  }, []);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const closeOnDesktop = () => {
      if (window.innerWidth > 860) setOpen(false);
    };

    document.body.classList.add("mobile-menu-open");
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnDesktop);

    return () => {
      document.body.classList.remove("mobile-menu-open");
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnDesktop);
    };
  }, [open]);

  return (
    <>
      <div className={`announcement ${isHome ? "home-announcement" : ""}`}>
        <span>A little more outside, every day.</span>
        <span>Thoughtful outdoor spaces, made for you.</span>
      </div>
      <header className={`site-header ${isHome ? "home-site-header" : ""} ${scrolled ? "site-header-scrolled" : ""} ${open ? "site-header-menu-open" : ""}`}>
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
          <p className="mobile-nav-kicker"><Sprout size={16} strokeWidth={1.5} aria-hidden="true" /> Explore Maali At Home</p>
          {primaryNavigation.map((item) => (
            <Link className={pathname === item.href ? "active" : ""} href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/book" onClick={() => setOpen(false)}>
            Book a consultation
          </Link>
          <div className="mobile-nav-footer">
            <span>Not sure where to begin?</span>
            <Link href="/contact" onClick={() => setOpen(false)}>Talk to our team</Link>
          </div>
        </nav>
      </header>
    </>
  );
}
