"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const revealSelectors = [
  ".page-hero-copy > *",
  ".page-hero-image",
  ".intro-grid > *",
  ".section-heading > *",
  ".service-preview-row",
  ".featured-project > *",
  ".process-grid > *",
  ".process-list article",
  ".story-teaser-grid > *",
  ".service-card",
  ".project-card",
  ".testimonial-card",
  ".three-step-grid > *",
  ".principle-grid > *",
  ".detail-hero-copy > *",
  ".detail-hero-image",
  ".service-detail-grid > *",
  ".project-story-grid > *",
  ".about-story-grid > *",
  ".about-image-band",
  ".faq-list details",
  ".booking-intro > *",
  ".booking-form-wrap",
  ".contact-intro > *",
  ".contact-form-panel",
  ".cta-section > *",
].join(",");

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;

    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    elements.forEach((element) => {
      element.classList.add("scroll-reveal");

      const siblings = element.parentElement
        ? Array.from(element.parentElement.children).filter((sibling) => elements.includes(sibling as HTMLElement))
        : [];
      const siblingIndex = siblings.indexOf(element);
      element.style.setProperty("--reveal-delay", `${Math.min(Math.max(siblingIndex, 0) * 70, 210)}ms`);

      if (reducedMotion || element.getBoundingClientRect().top < window.innerHeight * 0.9) {
        element.classList.add("is-visible");
      }
    });

    root.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    if (!reducedMotion) {
      elements.filter((element) => !element.classList.contains("is-visible")).forEach((element) => observer.observe(element));
    }

    return () => {
      observer.disconnect();
      root.classList.remove("reveal-ready");
      elements.forEach((element) => {
        element.classList.remove("scroll-reveal", "is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, [pathname]);

  return null;
}
