"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Suspense } from "react";
import { useEffect, useRef, useState } from "react";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const looks = [
  { number: "01", image: "/images/eyeglasses-category.jpg", video: "/vedio/s-n-mainfilm-website-final.mp4", startAt: 1, alt: "Gopi Opticals frame edit in a bright studio", title: "Everyday, re-framed", type: "THE DAILY EDIT", position: "center 82%" },
  { number: "02", image: "/images/sunglasses-category.jpg", video: "/vedio/Shunya-Home-page-video.mp4", startAt: 4, alt: "Gopi Opticals sunglasses collection", title: "A brighter point of view", type: "OUT IN THE SUN", position: "center 82%" },
  { number: "03", image: "/images/special-power-category.jpg", video: "/vedio/s-n-mainfilm-website-final.mp4", startAt: 7, alt: "Gopi Opticals optical frames", title: "Details make the look", type: "FRAME NOTES", position: "center 82%" },
  { number: "04", image: "/images/contact-lenses-category.jpg", video: "/vedio/Shunya-Home-page-video.mp4", startAt: 10, alt: "Gopi Opticals contact lens essentials", title: "Clear looks, easy days", type: "IN GOOD FOCUS", position: "center 80%" },
  { number: "05", image: "/images/eyeglasses-category.jpg", video: "/vedio/s-n-mainfilm-website-final.mp4", startAt: 14, alt: "Gopi Opticals eyewear styling edit", title: "Made to move with you", type: "ON THE MOVE", position: "center 68%" },
  { number: "06", image: "/images/sunglasses-category.jpg", video: "/vedio/Shunya-Home-page-video.mp4", startAt: 18, alt: "Gopi Opticals sunny day eyewear edit", title: "Your look, your rules", type: "OWN YOUR VIEW", position: "center 70%" },
];

function JoinHypeFallback() {
  return <div className="join-hype-static-fallback" aria-hidden="true">{looks.slice(0, 4).map((look) => <article className={`hype-card hype-card-${look.number}`} key={look.number}><div className="hype-card-image"><Image src={look.image} alt="" fill sizes="320px" /><span className="hype-card-image-shade" /><span className="hype-card-brand"><i>GO</i><b>gopiopticals</b><small>STYLE / {look.number}</small></span><span className="hype-card-caption"><small>{look.type}</small><strong>{look.title}</strong></span></div><div className="hype-card-footer"><span>GOPI / {look.number}</span><span>SEE IT YOUR WAY</span></div></article>)}</div>;
}

function HypeReel({ look, reduceMotion }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.2 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <video
      ref={videoRef}
      className="hype-reel-video"
      src={look.video}
      poster={look.image}
      style={{ objectPosition: look.position }}
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      onLoadedMetadata={(event) => {
        const video = event.currentTarget;
        if (Number.isFinite(video.duration) && video.duration > look.startAt) video.currentTime = look.startAt;
      }}
    />
  );
}

export default function JoinTheHypeSection() {
  const reduceMotion = useReducedMotion();
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="join-hype" id="join-the-hype" aria-labelledby="join-hype-title">
      <motion.header
        className="join-hype-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <p>GOPI OPTICALS / STYLE JOURNAL</p>
        <h2 id="join-hype-title">Join the <em>Hype</em></h2>
        <span>Good frames. Good days. Your point of view.</span>
      </motion.header>

      <div className="join-hype-slider-wrap">
        <Suspense fallback={<JoinHypeFallback />}>
        <Swiper
          className="join-hype-swiper"
          modules={[A11y, Keyboard]}
          slidesPerView={1}
          spaceBetween={14}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 16 },
            1000: { slidesPerView: 3, spaceBetween: 18 },
            1260: { slidesPerView: 4, spaceBetween: 16 },
          }}
          speed={reduceMotion ? 0 : 620}
          grabCursor
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{ prevSlideMessage: "Previous style story", nextSlideMessage: "Next style story" }}
          onSwiper={setSwiper}
          onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
        >
          {looks.map((look, index) => (
            <SwiperSlide key={look.number}>
              <motion.article
                className={`hype-card hype-card-${look.number}`}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.07, ease: [0.2, 0.72, 0.22, 1] }}
                onPointerMove={(event) => {
                  if (reduceMotion || event.pointerType === "touch") return;
                  const bounds = event.currentTarget.getBoundingClientRect();
                  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
                  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
                  event.currentTarget.style.setProperty("--hype-tilt-x", `${(x * 7).toFixed(2)}deg`);
                  event.currentTarget.style.setProperty("--hype-tilt-y", `${(y * -7).toFixed(2)}deg`);
                }}
                onPointerLeave={(event) => {
                  event.currentTarget.style.setProperty("--hype-tilt-x", "0deg");
                  event.currentTarget.style.setProperty("--hype-tilt-y", "0deg");
                }}
              >
                <a className="hype-card-image" href="#best-sellers" aria-label={`See ${look.title} in Best Sellers`}>
                  <HypeReel look={look} reduceMotion={reduceMotion} />
                  <span className="hype-card-image-shade" />
                  <span className="hype-card-brand"><i>GO</i><b>gopiopticals</b><small>STYLE / {look.number}</small></span>
                  <span className="hype-card-rotate" aria-hidden="true">↗</span>
                  <span className="hype-card-caption"><small>{look.type}</small><strong>{look.title}</strong></span>
                </a>
                <div className="hype-card-footer"><span>GOPI / {look.number}</span><span>SEE IT YOUR WAY</span></div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
        </Suspense>
      </div>

      <div className="join-hype-controls">
        <span className="join-hype-count">0{activeIndex + 1}<i />0{looks.length}</span>
        <div className="join-hype-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(activeIndex + 1) / looks.length})` }} /></div>
        <div className="join-hype-arrows">
          <button type="button" aria-label="Previous style story" onClick={() => swiper?.slidePrev()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg></button>
          <button type="button" aria-label="Next style story" onClick={() => swiper?.slideNext()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
        </div>
      </div>
    </section>
  );
}
