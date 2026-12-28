"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const words = [
  {
    line: "See the world in your own way.",
    note: "A point of view is personal. Your eyewear should be, too.",
    mark: "PERSPECTIVE",
    image: "/images/eyeglasses-category.jpg",
    imageAlt: "Everyday eyeglass frames arranged on a studio surface",
    photoLabel: "MADE FOR YOUR EVERYDAY",
  },
  {
    line: "Good style starts with feeling like yourself.",
    note: "Choose what feels right, then make it yours.",
    mark: "SELF EXPRESSION",
    image: "/images/sunglasses-category.jpg",
    imageAlt: "Sunglasses styled for a bright day",
    photoLabel: "A LOOK THAT FEELS LIKE YOU",
  },
  {
    line: "There is always more to see.",
    note: "Stay curious. Keep looking a little closer.",
    mark: "CURIOSITY",
    image: "/images/special-power-category.jpg",
    imageAlt: "Optical frames photographed close up",
    photoLabel: "CLOSER TO THE DETAILS",
  },
];

export default function WordsWeLiveBySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = words[activeIndex];
  const move = (step) => setActiveIndex((index) => (index + step + words.length) % words.length);

  return (
    <section className="words-we-live-by" aria-labelledby="words-we-live-by-title">
      <div className="words-live-topline"><span>G / O</span><span>OUR POINT OF VIEW&nbsp; / &nbsp;0{activeIndex + 1}</span></div>
      <div className="words-live-layout">
        <motion.header
          className="words-live-heading"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.2, 0.72, 0.22, 1] }}
        >
          <p>THE GOPI MANIFESTO</p>
          <h2 id="words-we-live-by-title">Words we<br /><em>live by</em></h2>
          <a href="#collections">Find your point of view <b aria-hidden="true">↗</b></a>
        </motion.header>

        <div className="words-live-quote-area">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={`photo-${activeIndex}`}
              className="words-live-photo"
              initial={reduceMotion ? false : { opacity: 0, scale: 1.035, rotate: -1.2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.2, 0.72, 0.22, 1] }}
            >
              <Image src={active.image} alt={active.imageAlt} fill sizes="(max-width: 760px) 90vw, 20vw" />
              <span className="words-live-photo-index">OBJECT / 0{activeIndex + 1}</span>
              <figcaption>{active.photoLabel}</figcaption>
            </motion.figure>
          </AnimatePresence>

          <div className="words-live-copy">
            <span className="words-live-rule" aria-hidden="true" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.blockquote
                key={active.line}
                className="words-live-quote"
                initial={reduceMotion ? false : { opacity: 0, y: 22, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -14, filter: "blur(5px)" }}
                transition={{ duration: reduceMotion ? 0 : 0.52, ease: [0.2, 0.72, 0.22, 1] }}
                drag={reduceMotion ? false : "x"}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.12}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -55) move(1);
                  if (info.offset.x > 55) move(-1);
                }}
              >
                <span className="words-live-mark" aria-hidden="true">“</span>
                <p>{active.line}</p>
                <footer>{active.note}</footer>
                <cite>{active.mark}</cite>
              </motion.blockquote>
            </AnimatePresence>
            <div className="words-live-controls">
              <span>0{activeIndex + 1}<i />0{words.length}</span>
              <div className="words-live-dots" aria-label="Choose a quote">
                {words.map((word, index) => (
                  <button key={word.mark} type="button" onClick={() => setActiveIndex(index)} className={activeIndex === index ? "active" : ""} aria-label={`Show quote about ${word.mark.toLowerCase()}`} aria-current={activeIndex === index ? "true" : undefined} />
                ))}
              </div>
              <div className="words-live-arrows">
                <button type="button" onClick={() => move(-1)} aria-label="Previous quote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg></button>
                <button type="button" onClick={() => move(1)} aria-label="Next quote"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
              </div>
            </div>
            <motion.span
              key={`progress-${activeIndex}`}
              className="words-live-progress"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.65, ease: [0.2, 0.72, 0.22, 1] }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
      <div className="words-live-bottomline"><span>SEE CLEARLY</span><i /><span>LIVE FULLY</span></div>
    </section>
  );
}
