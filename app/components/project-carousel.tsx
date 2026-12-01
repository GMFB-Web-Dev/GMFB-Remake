"use client";

import Image from "@/app/components/site-image";
import { useState } from "react";

type Project = { title: string; category: string; image: string; download?: string };

export function ProjectCarousel({ projects, name, documents = false }: { projects: Project[]; name: string; documents?: boolean }) {
  const [active, setActive] = useState(0);
  const ordered = projects.map((_, index) => projects[(active + index) % projects.length]);
  return (
    <div className={`project-carousel project-carousel--${documents ? "documents" : "websites"}`} role="region" aria-roledescription="carousel" aria-label={name}>
      <div className="project-carousel__track" aria-live="polite">{ordered.map((project) => (
        <figure key={project.title}>
          <div className="project-carousel__image">
            <Image src={project.image} alt={project.title} fill sizes={documents ? "50vw" : "(max-width: 620px) calc(100vw - 80px), 30vw"} className="object-contain" />
            {documents && <span className="project-carousel__document-label">{project.category}</span>}
            {project.download && <a className="project-carousel__download" href={project.download} download={project.download.split("/").pop()} aria-label={`Download ${project.title} PDF`} title={`Download ${project.title} PDF`}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
            </a>}
          </div>
          <figcaption className={documents ? "sr-only" : undefined}><h3>{project.title}</h3>{!documents && <span>{project.category}</span>}</figcaption>
        </figure>
      ))}</div>
      <div className="project-carousel__controls"><div className="project-carousel__dots">{projects.map((project, index) => <button key={project.title} type="button" aria-label={`Show ${project.title} first`} aria-pressed={active === index} onClick={() => setActive(index)} />)}</div><div className="project-carousel__arrows"><button type="button" aria-label={`Previous ${name}`} onClick={() => setActive((current) => (current + projects.length - 1) % projects.length)}>‹</button><button type="button" aria-label={`Next ${name}`} onClick={() => setActive((current) => (current + 1) % projects.length)}>›</button></div></div>
    </div>
  );
}
