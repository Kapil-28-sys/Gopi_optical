"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  { src: "/vedio/Shunya-Home-page-video.mp4", label: "Shunya collection" },
  { src: "/vedio/s-n-mainfilm-website-final.mp4", label: "Signature collection" },
];

export default function HeroExperience() {
  const videoRef = useRef(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.play().catch(() => setPlaying(false));
    else video.pause();
  }, [active, playing]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const moveSlide = (step) => {
    setActive((current) => (current + step + slides.length) % slides.length);
    setPlaying(true);
  };

  return (
    <section className="hero hero-fullscreen" id="collections" aria-label="Featured collections">
      <video
        key={slides[active].src}
        ref={videoRef}
        className="hero-video"
        autoPlay
        muted={muted}
        loop
        playsInline
        aria-label={slides[active].label}
      >
        <source src={slides[active].src} type="video/mp4" />
      </video>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-controls" aria-label="Video controls">
        <div className="hero-control-buttons">
          <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause video" : "Play video"}>
            {playing ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 12 7-12 7z" /></svg>}
          </button>
          <button type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? "Unmute video" : "Mute video"}>
            {muted ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Zm13-1 5 6m0-6-5 6" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4Zm13-2a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14" /></svg>}
          </button>
        </div>
        <div className="hero-slide-controls">
          <div className="slide-switcher">
            <button type="button" onClick={() => moveSlide(-1)} aria-label="Previous video">←</button>
            {slides.map((slide, index) => <button key={slide.src} type="button" className={`slide-dot${active === index ? " active" : ""}`} onClick={() => { setActive(index); setPlaying(true); }} aria-label={`Show ${slide.label}`} />)}
            <button type="button" onClick={() => moveSlide(1)} aria-label="Next video">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
