"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Suspense, useState } from "react";
import { useEffect } from "react";
import gsap from "gsap";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const stories = [
  {
    number: "01",
    image: "/images/eyeglasses-category.jpg",
    alt: "Eyeglass frames from the Gopi Opticals collection",
    category: "STYLE NOTES",
    title: "A frame for every kind of day",
    excerpt: "Start with what feels like you. The rest follows naturally.",
    position: "center 87%",
  },
  {
    number: "02",
    image: "/images/special-power-category.jpg",
    alt: "Optical eyewear details photographed in a bright studio",
    category: "BEHIND THE DETAILS",
    title: "The little things you notice",
    excerpt: "A closer look at the details that make a frame feel right.",
    position: "center 82%",
  },
  {
    number: "03",
    image: "/images/sunglasses-category.jpg",
    alt: "Sunglasses from the Gopi Opticals collection",
    category: "OUT OF OFFICE",
    title: "A sunnier point of view",
    excerpt: "Take your everyday style somewhere a little brighter.",
    position: "center 78%",
  },
  {
    number: "04",
    image: "/images/contact-lenses-category.jpg",
    alt: "Contact lens essentials arranged on a bright studio surface",
    category: "THE EVERYDAY EDIT",
    title: "Clear vision, simpler days",
    excerpt: "Small routines can make a big difference to how your day feels.",
    position: "center 48%",
  },
  {
    number: "05",
    image: "/images/sunglasses-category.jpg",
    alt: "Sunglasses styled for a bright day",
    category: "SUN REPORT",
    title: "A little more daylight",
    excerpt: "The right pair brings comfort and character to brighter days.",
    position: "center 62%",
  },
  {
    number: "06",
    image: "/images/special-power-category.jpg",
    alt: "Optical frames photographed close up",
    category: "FRAME NOTES",
    title: "Details worth a second look",
    excerpt: "Shape, finish and fit all come together in the small details.",
    position: "center 70%",
  },
  {
    number: "07",
    image: "/images/eyeglasses-category.jpg",
    alt: "A selection of everyday eyeglass frames",
    category: "STYLE FILE",
    title: "Finding your everyday pair",
    excerpt: "A frame that feels right quickly becomes part of your routine.",
    position: "center 72%",
  },
  {
    number: "08",
    image: "/images/contact-lenses-category.jpg",
    alt: "Contact lens accessories in a clean studio setting",
    category: "VISION NOTES",
    title: "A closer look at comfort",
    excerpt: "A few thoughtful choices can help your day feel effortless.",
    position: "center 62%",
  },
  {
    number: "09",
    image: "/images/sunglasses-category.jpg",
    alt: "Eyewear selected for a sunny afternoon",
    category: "WEEKEND PAPER",
    title: "Take the scenic route",
    excerpt: "Step outside, look around and see where the day takes you.",
    position: "center 76%",
  },
];

function FromBlogFallback() {
  return <div className="from-blog-grid from-blog-prerender" aria-hidden="true">{stories.slice(0, 3).map((story) => <article className={`blog-story blog-story-${story.number}`} key={story.number}><div className="blog-story-image"><Image src={story.image} alt="" fill sizes="30vw" style={{ objectPosition: story.position }} /><span className="blog-story-number">JOURNAL / {story.number}</span></div><div className="blog-story-copy"><p>{story.category}</p><h3>{story.title}</h3><span>{story.excerpt}</span></div></article>)}</div>;
}

export default function FromTheBlogSection() {
  const reduceMotion = useReducedMotion();
  const [swiper, setSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!swiper || reduceMotion || !swiper.slides?.length) return undefined;
    const activeStory = swiper.slides[swiper.activeIndex]?.querySelector(".blog-story");
    if (!activeStory) return undefined;

    gsap.fromTo(activeStory,
      { clipPath: "inset(0 0 0 100%)" },
      { clipPath: "inset(0 0 0 0)", duration: 0.82, ease: "power3.out", overwrite: true },
    );
    return () => gsap.killTweensOf(activeStory);
  }, [activeIndex, reduceMotion, swiper]);

  return (
    <section className="from-blog" id="from-the-blog" aria-labelledby="from-blog-title">
      <motion.header
        className="from-blog-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.62, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <div>
          <p>THE WEEKLY STYLE PAPER</p>
          <h2 id="from-blog-title">From the <em>Blog</em></h2>
        </div>
        <span className="from-blog-heading-note">Good stories for a clearer point of view.</span>
      </motion.header>

      <Suspense fallback={<FromBlogFallback />}>
      <Swiper
        className="from-blog-slider"
        modules={[A11y, Autoplay, Keyboard]}
        loop
        slidesPerView={1}
        spaceBetween={0}
        breakpoints={{ 650: { slidesPerView: 2 }, 1080: { slidesPerView: 3 } }}
        speed={reduceMotion ? 0 : 1050}
        autoplay={reduceMotion ? false : { delay: 4400, disableOnInteraction: false, pauseOnMouseEnter: true }}
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        a11y={{ prevSlideMessage: "Previous newspaper story", nextSlideMessage: "Next newspaper story" }}
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveIndex(instance.realIndex)}
      >
        {stories.map((story, index) => (
          <SwiperSlide key={story.number}>
            <motion.article
              className={`blog-story blog-story-${story.number}`}
              initial={reduceMotion ? false : { opacity: 0, y: 24, rotate: index % 2 ? 1.2 : -1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, delay: reduceMotion ? 0 : (index % 3) * 0.08, ease: [0.2, 0.72, 0.22, 1] }}
            >
              <div className="blog-story-image">
                <Image src={story.image} alt={story.alt} fill sizes="(max-width: 650px) 90vw, (max-width: 1080px) 46vw, 30vw" style={{ objectPosition: story.position }} />
                <span className="blog-story-number">JOURNAL / {story.number}</span>
                <span className="blog-story-index">{story.number}<i /> G/O JOURNAL</span>
              </div>
              <div className="blog-story-copy">
                <p>{story.category}</p>
                <h3>{story.title}</h3>
                <span>{story.excerpt}</span>
                <div className="blog-story-byline"><b>G/O STYLE DESK</b><i /><span>FEATURE {story.number}</span></div>
              </div>
            </motion.article>
          </SwiperSlide>
        ))}
      </Swiper>
      </Suspense>
      <div className="from-blog-controls">
        <span className="from-blog-count">{String(activeIndex + 1).padStart(2, "0")} <i /> {String(stories.length).padStart(2, "0")}</span>
        <div className="from-blog-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(activeIndex + 1) / stories.length})` }} /></div>
        <div className="from-blog-arrows">
          <button type="button" aria-label="Previous newspaper story" onClick={() => swiper?.slidePrev()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg></button>
          <button type="button" aria-label="Next newspaper story" onClick={() => swiper?.slideNext()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
        </div>
      </div>
      <div className="from-blog-footer"><span>GOPI OPTICALS JOURNAL</span><i /><span>THOUGHTS FOR A CLEARER VIEW</span></div>
    </section>
  );
}
