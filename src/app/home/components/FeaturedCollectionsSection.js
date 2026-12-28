"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const collections = [
  { title: "Everyday frames", type: "EYEGLASSES", image: "/images/eyeglasses-category.jpg", alt: "Gopi Opticals everyday eyeglass frames", copy: "A frame for the way you see every day.", position: "center 82%" },
  { title: "Sun essentials", type: "SUNGLASSES", image: "/images/sunglasses-category.jpg", alt: "Gopi Opticals sunglasses collection", copy: "Find your own light in the sun.", position: "center 82%" },
  { title: "Clear day", type: "CONTACT LENSES", image: "/images/contact-lenses-category.jpg", alt: "Gopi Opticals contact lens collection", copy: "Comfort and clarity, made simple.", position: "center 80%" },
  { title: "The optical edit", type: "SPECIAL POWER", image: "/images/special-power-category.jpg", alt: "Gopi Opticals optical frames", copy: "Thoughtful details, made to fit you.", position: "center 82%" },
  { title: "New perspectives", type: "FRESH PICKS", image: "/images/eyeglasses-category.jpg", alt: "Fresh picks from the Gopi Opticals eyewear collection", copy: "A fresh point of view for every day.", position: "center 94%" },
  { title: "Weekend edit", type: "SUN AND STYLE", image: "/images/sunglasses-category.jpg", alt: "Weekend sunglasses edit from Gopi Opticals", copy: "A little more character for brighter days.", position: "center 68%" },
];

const previewSlots = [
  { name: "collection-preview-top-left", offset: -1, rotate: -18 },
  { name: "collection-preview-top-right", offset: 1, rotate: 15 },
  { name: "collection-preview-bottom-left", offset: -2, rotate: -10 },
  { name: "collection-preview-bottom-right", offset: 2, rotate: 12 },
];

export default function FeaturedCollectionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isClosed, setIsClosed] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = collections[activeIndex];
  const move = (step) => setActiveIndex((index) => (index + step + collections.length) % collections.length);
  const exploreCollection = () => setIsNavigating(true);
  const finishNavigation = () => {
    if (!isNavigating) return;
    const categoryId = {
      "EYEGLASSES": "eyeglasses",
      "SUNGLASSES": "sunglasses",
      "CONTACT LENSES": "contact-lenses",
      "SPECIAL POWER": "special-power",
      "FRESH PICKS": "eyeglasses",
      "SUN AND STYLE": "sunglasses",
    }[active.type];
    document.getElementById(`category-${categoryId}`)?.click();
    setIsClosed(true);
    window.setTimeout(() => {
      document.getElementById("featured")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }, 60);
  };

  return (
    <section className="featured-collections" id="collections" aria-labelledby="featured-collections-title">
      <motion.header
        className="featured-collections-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <p>THE GOPI OPTICALS EDIT</p>
        <h2 id="featured-collections-title">Featured <em>collections</em></h2>
      </motion.header>

      {!isClosed && <motion.div
        className="featured-collections-stage"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        animate={isNavigating ? { opacity: 0, scale: 0.96, y: 18 } : undefined}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: reduceMotion ? 0 : 0.42, ease: [0.2, 0.72, 0.22, 1] }}
        onAnimationComplete={finishNavigation}
      >
        <span className="collection-stage-mark collection-stage-mark-left" aria-hidden="true">G / O</span>
        <span className="collection-stage-mark collection-stage-mark-right" aria-hidden="true">SEE THINGS DIFFERENTLY</span>

        {previewSlots.map((slot) => {
          const index = (activeIndex + slot.offset + collections.length) % collections.length;
          const item = collections[index];
          return (
            <motion.button
              key={slot.name}
              type="button"
              className={`collection-preview ${slot.name}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Feature ${item.title} collection`}
              style={{ rotate: slot.rotate }}
              whileHover={reduceMotion ? undefined : { y: -7, scale: 1.035, rotate: 0 }}
              transition={{ type: "spring", stiffness: 230, damping: 24 }}
            >
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 34vw, 19vw" style={{ objectPosition: item.position }} />
              <span className="collection-preview-shade" />
              <span className="collection-preview-copy"><small>0{index + 1} / GOPI</small><b>{item.title}</b></span>
              <span className="collection-preview-arrow" aria-hidden="true">↗</span>
            </motion.button>
          );
        })}

        <button className="collection-nav collection-nav-prev" type="button" onClick={() => move(-1)} aria-label="Previous collection">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
        </button>
        <button className="collection-nav collection-nav-next" type="button" onClick={() => move(1)} aria-label="Next collection">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
        </button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            className="collection-feature-card"
            key={active.type}
            initial={reduceMotion ? false : { opacity: 0, y: 20, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: activeIndex % 2 === 0 ? -2 : 2.5 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -14, rotate: -1 }}
            transition={{ duration: reduceMotion ? 0 : 0.48, ease: [0.2, 0.72, 0.22, 1] }}
          >
            <Image src={active.image} alt={active.alt} fill sizes="(max-width: 760px) 70vw, 30vw" priority style={{ objectPosition: active.position }} />
            <span className="collection-feature-shade" />
            <div className="collection-feature-top"><span>GO / 0{activeIndex + 1}</span><span>GOPI OPTICALS</span></div>
            <div className="collection-feature-copy">
              <p>{active.type}</p>
              <h3>{active.title}</h3>
              <span>{active.copy}</span>
              <button type="button" className="collection-feature-link" onClick={exploreCollection}>Explore collection <b aria-hidden="true">↗</b></button>
            </div>
          </motion.article>
        </AnimatePresence>

        <div className="collection-pagination" aria-label={`Collection ${activeIndex + 1} of ${collections.length}`}>
          {collections.map((collection, index) => (
            <button key={collection.type} type="button" onClick={() => setActiveIndex(index)} className={index === activeIndex ? "active" : ""} aria-label={`Show ${collection.title}`} aria-current={index === activeIndex ? "true" : undefined} />
          ))}
          <span>0{activeIndex + 1}<i />0{collections.length}</span>
        </div>
      </motion.div>}
    </section>
  );
}
