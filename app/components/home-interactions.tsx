"use client";

import Image from "@/app/components/site-image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { services } from "../lib/services";
import { testimonials } from "../lib/testimonials";
import { VideoDialog } from "./video-dialog";

export function ScrollReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6%" });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}

export function ServiceList() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div id="services-list" className="service-list" data-reveal>
      {services.map((service, index) => (
        <Link
          key={service.number}
          id={service.id}
          href={`/services#${service.id}`}
          className={`service-row ${active === index ? "service-row--active" : ""}`}
          onMouseEnter={() => setActive(index)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(index)}
          onBlur={() => setActive(null)}
        >
          <span className="service-row__number">{service.number}</span>
          <span className="service-row__body"><strong>{service.title}</strong><span>{service.copy}</span></span>
          <span className="service-row__arrow" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}

function PlayIcon() {
  return <span className="media-play" aria-hidden="true"><Image src="/figma/play.svg" alt="" width={24} height={24} /></span>;
}

export function StoryGrid({ featured = false }: { featured?: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const activeStory = testimonials.find((story) => story.id === selected);
  const stories = featured
    ? [...testimonials.filter((story) => story.id === "visionary-outdoor-solutions"), ...testimonials.filter((story) => story.id !== "visionary-outdoor-solutions")]
    : testimonials;
  return (
    <>
      <div className={`story-grid${featured ? " story-grid--featured" : ""}`} data-reveal>
        {stories.map((story, index) => (
          <article key={story.id} className={`story-card${featured && index === 0 ? " story-card--lead" : ""}`}>
            <button type="button" className="story-card__image" onClick={() => setSelected(story.id)} aria-label={`Watch ${story.company} — ${story.kind.toLowerCase()}`}>
              <Image src={story.poster} alt={`${story.company} video preview`} fill sizes={featured ? "(max-width: 620px) calc(100vw - 48px), 45vw" : "(max-width: 900px) 100vw, 33vw"} className="object-cover" />
              <span className="absolute inset-0 bg-black/15" />
              <PlayIcon />
              <span className="story-card__duration">{story.duration}</span>
            </button>
            <div className="story-card__copy">
              {featured ? <>
                <span className="story-card__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div className="story-card__quote"><span className="story-card__quote-mark story-card__quote-mark--open" aria-hidden="true">“</span><p className="story-card__summary">{story.summary}</p><span className="story-card__quote-mark story-card__quote-mark--close" aria-hidden="true">”</span></div>
                <div className="story-card__attribution">
                  <h3>{story.speaker || story.company}</h3>
                  <p className="story-card__details">{story.speaker ? story.company : story.sector}</p>
                </div>
              </> : <>
              <span className="story-card__kind">{story.kind}</span>
              <h3>{story.company}</h3>
              <p className="story-card__details">{story.speaker ? `${story.speaker} · ` : ""}{story.sector}</p>
              <p className="story-card__summary">{story.summary}</p>
              </>}
              <a href={story.sourceUrl} target="_blank" rel="noopener noreferrer" className="story-card__source" aria-label={`View ${story.company} original reel on Instagram`}>View original reel</a>
            </div>
          </article>
        ))}
      </div>
      {activeStory && <VideoDialog title={`${activeStory.company} — ${activeStory.kind}`} src={activeStory.video} poster={activeStory.poster} portrait={activeStory.portrait} onClose={() => setSelected(null)} />}
    </>
  );
}
