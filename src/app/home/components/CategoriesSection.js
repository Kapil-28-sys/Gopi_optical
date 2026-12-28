"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

const categories = [
  { id: "eyeglasses", image: "/images/eyeglasses-category.jpg", alt: "Black eyeglasses and sunglasses in a bright studio", title: "Eyeglasses", line: "Your everyday point of view", label: "EVERYDAY", position: "center 84%" },
  { id: "sunglasses", image: "/images/sunglasses-category.jpg", alt: "Modern eyewear photographed against a blue studio backdrop", title: "Sunglasses", line: "Made for brighter days", label: "OUTDOORS", position: "center 76%" },
  { id: "contact-lenses", image: "/images/contact-lenses-category.jpg", alt: "Contact lens case, tweezers, and solution on a blue studio background", title: "Contact lenses", line: "Clear vision, easy days", label: "IN FOCUS", position: "center 50%" },
  { id: "special-power", image: "/images/special-power-category.jpg", alt: "A close view of refined optical frames", title: "Special power", line: "Precision for your prescription", label: "YOUR VISION", position: "center 58%" },
];

export default function CategoriesSection() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeCategory = categories[activeIndex];

  useGSAP(() => {
    if (reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);
  }, { scope: sectionRef, dependencies: [reduceMotion], revertOnUpdate: true });

  const showNext = () => setActiveIndex((current) => (current + 1) % categories.length);

  return (
    <section className="category-section category-experience" id="featured" ref={sectionRef}>
      <motion.header
        className="category-experience-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <div><p className="eyebrow">CATEGORIES / GOPI OPTICALS</p><h2>We See You<span>.</span></h2></div>
        <p className="category-experience-copy">A point of view for every day.<br />Choose a category to see what feels like you.</p>
      </motion.header>

      <div className="category-experience-layout">
        <nav className="category-selector" aria-label="Shop eyewear categories">
          <p className="category-selector-label">EXPLORE THE COLLECTION <span>0{activeIndex + 1} / 04</span></p>
          <div className="category-selector-list">
            {categories.map((category, index) => {
              const selected = activeIndex === index;
              return (
                <motion.button
                  type="button"
                  id={`category-${category.id}`}
                  className={`category-selector-item${selected ? " selected" : ""}`}
                  key={category.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  whileHover={reduceMotion ? undefined : { x: 5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  aria-pressed={selected}
                >
                  <span className="selector-count">0{index + 1}</span>
                  <span className="selector-copy"><strong>{category.title}</strong><small>{category.line}</small></span>
                  <span className="selector-arrow" aria-hidden="true">↗</span>
                  {selected && <motion.span className="selector-active-line" layoutId="category-active-line" transition={{ type: "spring", stiffness: 350, damping: 35 }} />}
                </motion.button>
              );
            })}
          </div>
          <a className="category-selector-link" href="#collections">Browse all eyewear <span aria-hidden="true">↗</span></a>
        </nav>

        <div className="category-stage" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="category-stage-image"
              key={activeCategory.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 1.075, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.975, filter: "blur(4px)" }}
              transition={{ duration: reduceMotion ? 0 : 0.68, ease: [0.2, 0.72, 0.22, 1] }}
            >
              <Image src={activeCategory.image} alt={activeCategory.alt} fill sizes="(max-width: 760px) 100vw, 68vw" style={{ objectPosition: activeCategory.position }} priority={activeIndex === 0} />
            </motion.div>
          </AnimatePresence>
          <div className="category-stage-shade" aria-hidden="true" />
          <div className="category-stage-top"><span>GOPI OPTICALS / 2026</span><span>{activeCategory.label}</span></div>
          <div className="category-stage-bottom">
            <div className="category-stage-title"><span>0{activeIndex + 1} / 04</span><h3>{activeCategory.title}</h3><p>{activeCategory.line}</p></div>
            <button type="button" className="category-next" onClick={showNext} aria-label="Show next category"><span>Next view</span><b aria-hidden="true">↗</b></button>
          </div>
          <div className="category-stage-progress" aria-hidden="true"><motion.span animate={{ scaleX: (activeIndex + 1) / categories.length }} transition={{ type: "spring", stiffness: 120, damping: 22 }} /></div>
        </div>
      </div>
    </section>
  );
}
