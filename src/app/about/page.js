"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const steps = [
  { title: "First, we listen.", text: "How you read, drive and work helps us understand what you need.", image: "/images/Full_Length_Models_No_BG/adult_man_brown_suit_clean.png", alt: "Gopi Opticals customer wearing glasses", side: "right" },
  { title: "Then, we find your fit.", text: "We explore shapes, colours and details until a frame feels like yours.", image: "/images/Full_Length_Models_No_BG/adult_woman_mint_orange_clean.png", alt: "Gopi Opticals customer trying a frame", side: "left" },
  { title: "Finally, you see.", text: "We help make the finishing touches, so your new glasses feel right from day one.", image: "/images/Full_Length_Models_No_BG/kid_boy_navy_clean.png", alt: "Young customer in eyeglasses", side: "right" },
];

export default function AboutPage() {
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let currentX = hero.clientWidth / 2;
    let currentY = hero.clientHeight * 0.43;
    let targetX = currentX;
    let targetY = currentY;
    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (Math.abs(targetX - currentX) < 0.15 && Math.abs(targetY - currentY) < 0.15) {
        currentX = targetX;
        currentY = targetY;
        frame = 0;
      } else {
        frame = window.requestAnimationFrame(animate);
      }
      hero.style.setProperty("--focus-x", `${currentX}px`);
      hero.style.setProperty("--focus-y", `${currentY}px`);
    };
    const move = (event) => {
      const rect = hero.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!frame) frame = window.requestAnimationFrame(animate);
    };
    hero.addEventListener("pointermove", move);
    return () => { hero.removeEventListener("pointermove", move); if (frame) window.cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(".about-story, .about-step, .about-manifesto, .about-promises article, .about-end");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="about-page about-reference">
      <section className="focus-hero" ref={heroRef}>
        <div className="focus-hero-copy">
          <span className="about-eyebrow">A clearer point of view</span>
          <h1><span>The world is beautiful.</span><br /><span>You should see all of it.</span></h1>
        </div>
        <div className="focus-reveal" aria-hidden="true"><span className="about-eyebrow">A clearer point of view</span><h2>The world is beautiful.<br /><em>You should see all of it.</em></h2></div>
        <div className="focus-lens" aria-hidden="true" />
        <span className="focus-scroll">SCROLL TO DISCOVER <i>↓</i></span>
      </section>

      <section className="about-story">
        <div className="story-copy"><span className="about-eyebrow">Our story</span><h2>Clear vision.<br /><em>Personal style.</em></h2><p>Buying glasses should feel easy and personal. At Gopi Opticals, we bring thoughtful guidance, a considered range and a little more joy to finding the pair that feels right.</p></div>
        <div className="story-glasses" aria-hidden="true"><span /><span /><i /></div>
      </section>

      <section className="about-steps" aria-label="The Gopi Opticals experience">
        {steps.map((step, index) => <article className={`about-step ${step.side}`} key={step.title}>
          <div className="step-copy"><span className="about-eyebrow">The Gopi experience · 0{index + 1}</span><h2>{step.title}</h2><p>{step.text}</p></div>
          <div className="step-portrait"><Image src={step.image} alt={step.alt} fill sizes="(max-width: 700px) 75vw, 34vw" /></div>
        </article>)}
      </section>

      <section className="about-manifesto"><span>GOPI OPTICALS</span><h2 aria-label="We help you see"><span className="manifesto-line">{"WE HELP".split("").map((letter, index) => <span className="manifesto-letter" aria-hidden="true" style={{ "--letter-i": index }} key={`help-${index}`}>{letter === " " ? "\u00a0" : letter}</span>)}</span><span className="manifesto-line manifesto-red">{"YOU SEE".split("").map((letter, index) => <span className="manifesto-letter" aria-hidden="true" style={{ "--letter-i": index + 7 }} key={`see-${index}`}>{letter === " " ? "\u00a0" : letter}</span>)}</span><svg className="manifesto-arrow" viewBox="0 0 700 270" fill="none" aria-hidden="true"><path className="manifesto-arrow-line" d="M590 28C650 67 667 137 620 186C558 251 407 247 255 232C127 220 65 181 71 122C77 69 126 40 197 34"/><path className="manifesto-arrow-head" d="M177 20L201 34L181 51"/></svg></h2><i /><p>AND LOOK GOOD DOING IT</p></section>

      <section className="about-promises">{[
        ["Honest advice", "We suggest what suits your eyes and budget."],
        ["Comfort first", "A good frame should feel right from morning to night."],
        ["Care that stays", "Visit us for a clean, a little adjustment or a friendly hello."],
      ].map(([title, text]) => <article key={title}><span className="about-eyebrow">The little things</span><h3>{title}</h3><p>{text}</p></article>)}</section>

      <section className="about-end"><span className="about-eyebrow">Your next pair is waiting</span><h2>Come see<br />for yourself.</h2><Link href="/eyewearglass">Explore eyeglasses <span>↗</span></Link><Link href="/sunglasses">Explore sunglasses <span>↗</span></Link></section>
    </main>
  );
}
