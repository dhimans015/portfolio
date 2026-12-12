"use client";

import { useEffect, useRef, useState } from "react";
import s from "./portfolio.module.css";

type Props = {
  kind: "hero" | "work";
  title: string;
  description: string;
  index: string;
  autoStart?: boolean;
};

export function MotionPanel({ kind, title, description, index, autoStart = false }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const preference = useRef<"play" | "pause" | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const poster = `/portfolio-motion/${kind}-poster.webp`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const data = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    const update = () => {
      if (!visible || document.hidden) {
        video.pause();
      } else if (preference.current === "play" || (preference.current === null && autoStart && !reduced.matches && !data?.saveData)) {
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.28 });
    observer.observe(video);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [autoStart]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      preference.current = "play";
      void video.play().catch(() => setFailed(true));
    } else {
      preference.current = "pause";
      video.pause();
    }
  }

  return <figure className={`${s.motionPanel} ${kind === "work" ? s.workMotion : s.heroMotion}`}>
    <div className={s.motionCanvas}>
      <video ref={videoRef} id={`film-${kind}`} src={`/portfolio-motion/${kind}-reel.mp4`} poster={poster} muted loop playsInline preload="none"
        aria-label={description} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }} />
      <span className={s.motionFlag}><i/> MOTION STUDY / {index}</span>
      {!failed && <button className={s.motionButton} type="button" aria-label={`${playing ? "Pause" : "Play"} ${title}`}
        aria-controls={`film-${kind}`} onClick={toggle}>
        <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M8 5h3v14H8zm5 0h3v14h-3z" /> : <path d="m8 5 12 7-12 7z" />}
        </svg>
        <span>{playing ? "Pause" : "Play"}</span>
      </button>}
    </div>
    <figcaption><span>{title}</span><span>{failed ? "Still preview" : "Silent loop"}</span></figcaption>
  </figure>;
}
