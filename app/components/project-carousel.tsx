"use client";

import Image from "@/app/components/site-image";
import { useEffect, useId, useRef, useState } from "react";

type Project = { title: string; category: string; image: string; href?: string; download?: string };

function DownloadIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>;
}

function StatementDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const copyId = useId();
  useEffect(() => {
    const returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    dialog.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      returnFocus?.focus({ preventScroll: true });
    };
  }, []);
  return <dialog ref={dialog} className="statement-dialog" aria-labelledby={titleId} aria-describedby={copyId} onClose={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
    <button type="button" className="statement-dialog__close" onClick={onClose} aria-label="Close statement options">×</button>
    <h2 id={titleId}>{project.title}</h2>
    <p id={copyId}>Would you like to view or download this statement?</p>
    <div className="statement-dialog__actions">
      <a className="gmfb-button" href={project.download} target="_blank" rel="noopener noreferrer">View statement</a>
      <a className="gmfb-button statement-dialog__download" href={project.download} download={project.download?.split("/").pop()}><DownloadIcon />Download PDF</a>
    </div>
  </dialog>;
}

export function ProjectCarousel({ projects, name, documents = false }: { projects: Project[]; name: string; documents?: boolean }) {
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(documents ? 2 : 3);
  const [running, setRunning] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [selected, setSelected] = useState<Project | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const step = useRef(0);
  const reducedMotion = useRef(false);
  const maxIndex = Math.max(0, projects.length - visibleCount);
  const autoPlaying = running && !hovered && !focused && !selected && inView && tabVisible && maxIndex > 0;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => {
      reducedMotion.current = media.matches;
      setRunning(!media.matches);
    };
    const updateVisibility = () => setTabVisible(!document.hidden);
    updateMotion();
    updateVisibility();
    media.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(entries => setInView(entries[0]?.isIntersecting ?? false), { threshold: .2 });
    if (region.current) observer.observe(region.current);
    return () => {
      media.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateVisibility);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const measure = () => {
      const first = element.querySelector("figure");
      if (!first) return;
      const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
      step.current = first.getBoundingClientRect().width + gap;
      const count = Math.max(1, Math.round((element.clientWidth + gap) / step.current));
      setVisibleCount(count);
      setActive(Math.min(Math.max(0, projects.length - count), Math.round(element.scrollLeft / step.current)));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    measure();
    return () => observer.disconnect();
  }, [projects.length]);

  useEffect(() => {
    if (!autoPlaying) return;
    const timer = window.setInterval(() => {
      track.current?.scrollTo({ left: (active >= maxIndex ? 0 : active + 1) * step.current, behavior: reducedMotion.current ? "instant" : "smooth" });
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoPlaying, active, maxIndex]);

  const goTo = (index: number) => {
    const next = index < 0 ? maxIndex : index > maxIndex ? 0 : index;
    track.current?.scrollTo({ left: next * step.current, behavior: reducedMotion.current ? "instant" : "smooth" });
  };

  return <div ref={region} className={`project-carousel project-carousel--${documents ? "documents" : "websites"}`} role="region" aria-roledescription="carousel" aria-label={name}
    onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }} onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div ref={track} className="project-carousel__track" aria-live={autoPlaying ? "off" : "polite"} onScroll={event => {
      if (step.current) setActive(Math.min(maxIndex, Math.max(0, Math.round(event.currentTarget.scrollLeft / step.current))));
    }}>
      {projects.map(project => <figure key={project.title}>
        <div className="project-carousel__image">
          {documents ? <button type="button" className="project-carousel__statement" aria-label={`View or download ${project.title} statement`} onClick={event => { event.currentTarget.focus({ preventScroll: true }); setSelected(project); }}>
            <Image src={project.image} alt={project.title} fill sizes="50vw" className="object-contain" />
          </button> : project.href ? <a className="project-carousel__website" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title} website`}>
            <Image src={project.image} alt={project.title} fill sizes="(max-width: 620px) calc(100vw - 48px), 33vw" className="object-contain" />
          </a> : <Image src={project.image} alt={project.title} fill sizes="(max-width: 620px) calc(100vw - 48px), 33vw" className="object-contain" />}
          {documents && <span className="project-carousel__document-label">{project.category}</span>}
          {project.download && <button type="button" className="project-carousel__download" onClick={event => { event.currentTarget.focus({ preventScroll: true }); setSelected(project); }} aria-label={`Options for ${project.title} statement`}><DownloadIcon /></button>}
        </div>
        <figcaption className={documents ? "sr-only" : undefined}><h3>{project.title}</h3>{!documents && <span>{project.category}</span>}</figcaption>
      </figure>)}
    </div>
    <div className="project-carousel__controls">
      <div className="project-carousel__dots">{projects.slice(0, maxIndex + 1).map((project, index) => <button key={project.title} type="button" aria-label={`Show ${project.title} first`} aria-pressed={active === index} onClick={() => goTo(index)} />)}</div>
      <button type="button" className="project-carousel__autoplay" aria-label={`${running ? "Pause" : "Resume"} automatic ${name} scrolling`} aria-pressed={!running} onClick={() => { setRunning(value => !value); if (!running) { setFocused(false); setHovered(false); } }}>{running ? "Pause" : "Resume"}</button>
      <div className="project-carousel__arrows"><button type="button" aria-label={`Previous ${name}`} onClick={() => goTo(active - 1)}>‹</button><button type="button" aria-label={`Next ${name}`} onClick={() => goTo(active + 1)}>›</button></div>
    </div>
    {selected && <StatementDialog project={selected} onClose={() => setSelected(null)} />}
  </div>;
}
