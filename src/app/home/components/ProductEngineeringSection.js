"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Image from "next/image";
import ProductEngineeringIllustration from "./ProductEngineeringIllustration";

export default function ProductEngineeringSection() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useGSAP(() => {
    if (reduceMotion) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const assembly = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 78%",
        end: "bottom 24%",
        scrub: 0.9,
      },
    });

    assembly
      .to(".engineering-lens-left", { x: -32, y: -26, rotation: -4, transformOrigin: "center", ease: "none" }, 0)
      .to(".engineering-lens-right", { x: 32, y: -26, rotation: 4, transformOrigin: "center", ease: "none" }, 0)
      .to(".engineering-temple-left", { x: -38, y: 15, rotation: -3, transformOrigin: "right center", ease: "none" }, 0)
      .to(".engineering-temple-right", { x: 38, y: 15, rotation: 3, transformOrigin: "left center", ease: "none" }, 0)
      .to(".engineering-nosepad-left", { x: -10, y: 20, ease: "none" }, 0)
      .to(".engineering-nosepad-right", { x: 10, y: 20, ease: "none" }, 0)
      .to(".engineering-bridge", { y: -13, ease: "none" }, 0)
      .to(".engineering-hinge-left", { x: -20, y: 8, ease: "none" }, 0)
      .to(".engineering-hinge-right", { x: 20, y: 8, ease: "none" }, 0);
  }, { scope: sectionRef, dependencies: [reduceMotion], revertOnUpdate: true });

  return (
    <section className="product-engineering" id="engineering" ref={sectionRef} aria-labelledby="product-engineering-title">
      <motion.header
        className="product-engineering-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.68, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <div>
          <p className="product-engineering-eyebrow">01 / PRODUCT ENGINEERING</p>
          <h2 id="product-engineering-title">Precision in <span>every detail.</span></h2>
        </div>
        <p className="product-engineering-intro">Thoughtful components, brought together for a clear and comfortable point of view.</p>
      </motion.header>

      <motion.div
        className="product-engineering-stage"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.8, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <figure className="engineering-photo-board">
          <Image
            src="/images/special-power-category.jpg"
            alt="Original Gopi Opticals frame photographed from the front"
            fill
            sizes="(max-width: 760px) 100vw, 38vw"
            priority={false}
          />
          <figcaption><span>FRAME / 01</span><i /> FRONT VIEW</figcaption>
        </figure>
        <ProductEngineeringIllustration />
        <span className="product-engineering-stage-index">EXPLODED VIEW <i /> 01—04</span>
        <span className="product-engineering-stage-note">SCROLL TO EXPLORE THE DETAILS</span>
      </motion.div>
      <div className="product-engineering-footer" aria-label="Engineering principles">
        <span><b>01</b> Precision optics</span>
        <span><b>02</b> Balanced construction</span>
        <span><b>03</b> Everyday comfort</span>
      </div>
    </section>
  );
}
