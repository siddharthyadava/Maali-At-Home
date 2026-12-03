"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { services } from "@/lib/site-content";

const mobileServices = services.slice(0, 4);

export function MobileServiceCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  function updateActiveCard() {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".mobile-service-card"));
    const nextIndex = cards.reduce((closestIndex, card, index) => {
      const currentDistance = Math.abs(cards[closestIndex].offsetLeft - track.scrollLeft);
      const nextDistance = Math.abs(card.offsetLeft - track.scrollLeft);
      return nextDistance < currentDistance ? index : closestIndex;
    }, 0);

    setActiveIndex(nextIndex);
  }

  function showCard(index: number) {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>(".mobile-service-card")[index];
    if (!track || !card) return;

    track.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
    setActiveIndex(index);
  }

  return (
    <div className="mobile-service-carousel-wrap">
      <div
        className="mobile-service-carousel"
        ref={trackRef}
        onScroll={updateActiveCard}
        aria-label="Home gardening services"
        role="region"
        tabIndex={0}
      >
        {mobileServices.map((service) => {
          const Icon = service.icon;

          return (
            <article className="mobile-service-card" key={service.slug}>
              <div className="mobile-service-card-media">
                <Image src={service.image} alt="" fill sizes="(max-width: 640px) 78vw, 0px" />
                <span className="mobile-service-card-icon" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.45} />
                </span>
              </div>
              <div className="mobile-service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.excerpt}</p>
                <div className="mobile-service-card-actions">
                  <Link className="mobile-service-quote" href="/book" aria-label={`Request a quote for ${service.title}`}>
                    Request a quote
                  </Link>
                  <Link className="mobile-service-details" href={`/services/${service.slug}`}>
                    View details
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mobile-service-carousel-controls">
        <span>Swipe to explore</span>
        <div className="mobile-service-carousel-dots" aria-label="Choose a service card">
          {mobileServices.map((service, index) => (
            <button
              type="button"
              key={service.slug}
              aria-label={`Show ${service.title}`}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => showCard(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
