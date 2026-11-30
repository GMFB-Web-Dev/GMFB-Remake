"use client";

import Image from "@/app/components/site-image";
import { useState } from "react";

type Project = { title: string; category: string; image: string; documentCover?: boolean };

export function ProjectCarousel({ projects, name, documents = false }: { projects: Project[]; name: string; documents?: boolean }) {
  const [active, setActive] = useState(0);
  const ordered = projects.map((_, index) => projects[(active + index) % projects.length]);
  return (
    <div className={`project-carousel project-carousel--${documents ? "documents" : "websites"}`} role="region" aria-roledescription="carousel" aria-label={name}>
      <div className="project-carousel__track" aria-live="polite">{ordered.map((project) => (
        <figure key={project.title} className={project.documentCover ? "project-carousel__document" : undefined}>
          <div className="project-carousel__image">
            <Image src={project.image} alt={project.title} fill sizes={documents ? "(max-width: 620px) calc(100vw - 48px), 50vw" : "(max-width: 620px) calc(100vw - 80px), 30vw"} className="object-contain" />
            {project.documentCover && <span className="project-carousel__document-label">{project.category}</span>}
          </div>
          <figcaption><h3>{project.title}</h3>{!project.documentCover && <span>{project.category}</span>}</figcaption>
        </figure>
      ))}</div>
      <div className="project-carousel__controls"><div className="project-carousel__dots">{projects.map((project, index) => <button key={project.title} type="button" aria-label={`Show ${project.title} first`} aria-pressed={active === index} onClick={() => setActive(index)} />)}</div><div className="project-carousel__arrows"><button type="button" aria-label={`Previous ${name}`} onClick={() => setActive((current) => (current + projects.length - 1) % projects.length)}>‹</button><button type="button" aria-label={`Next ${name}`} onClick={() => setActive((current) => (current + 1) % projects.length)}>›</button></div></div>
    </div>
  );
}
