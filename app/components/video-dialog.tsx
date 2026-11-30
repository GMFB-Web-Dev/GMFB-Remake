"use client";

import { useEffect, useId, useRef } from "react";
import { optimizedImageSource } from "../lib/image-assets";

export function VideoDialog({ title, src, poster, portrait = false, onClose }: {
  title: string;
  src: string;
  poster: string;
  portrait?: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    if (!dialog?.open) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    const previousOverflow = document.body.style.overflow;
    dialog?.showModal();
    document.body.style.overflow = "hidden";
    // If a browser blocks automatic playback, the native play control stays available.
    void video?.play().catch(() => {});

    return () => {
      video?.pause();
      document.body.style.overflow = previousOverflow;
      returnFocusRef.current?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={`showreel-dialog${portrait ? " showreel-dialog--portrait" : ""}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <h2 id={titleId} className="sr-only">{title}</h2>
      <button type="button" className="media-dialog__close" onClick={onClose} aria-label="Close video">×</button>
      <video ref={videoRef} controls autoPlay playsInline preload="metadata" poster={optimizedImageSource(poster)} aria-label={title}>
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video. <a href={src}>Download the video</a>.
      </video>
    </dialog>
  );
}
