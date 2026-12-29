"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Suspense } from "react";
import { useEffect, useRef, useState } from "react";
import { A11y, Keyboard } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const EyewearViewer = dynamic(() => import("../../components/EyewearViewer"), { ssr: false });

const bestSellers = [
  {
    number: "01",
    image: "/images/eyeglasses-category.jpg",
    alt: "Eyeglasses from the Gopi Opticals collection",
    name: "Everyday frames",
    type: "EYEGLASSES",
    detail: "Easy to wear. Made to feel like you.",
  },
  {
    number: "02",
    image: "/images/sunglasses-category.jpg",
    alt: "Sunglasses from the Gopi Opticals collection",
    name: "Sun essentials",
    type: "SUNGLASSES",
    detail: "A little shade for brighter days.",
  },
  {
    number: "03",
    image: "/images/special-power-category.jpg",
    alt: "Optical frames from the Gopi Opticals collection",
    name: "The considered edit",
    type: "OPTICAL",
    detail: "Thoughtful details, clear point of view.",
  },
  {
    number: "04",
    image: "/images/contact-lenses-category.jpg",
    alt: "Contact lenses from the Gopi Opticals collection",
    name: "Clear day essentials",
    type: "CONTACT LENSES",
    detail: "A simple, comfortable way to see clearly.",
  },
];

function BestSellersFallback() {
  return <div className="best-sellers-static-fallback" aria-hidden="true">{bestSellers.map((item) => <article className="best-seller-card" key={item.number}><div className="best-seller-image"><Image src={item.image} alt="" fill sizes="(max-width: 760px) 90vw, 34vw" /><span className="best-seller-badge">BEST SELLER</span></div><div className="best-seller-info"><div className="best-seller-info-copy"><p>{item.type}</p><h3>{item.name}</h3><span>{item.detail}</span></div></div></article>)}</div>;
}

export default function BestSellersSection() {
  const reduceMotion = useReducedMotion();
  const swiperRef = useRef(null);
  const assemblyRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeDetail, setActiveDetail] = useState(0);
  const [added, setAdded] = useState(false);
  const [show3D, setShow3D] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const openTryOn = () => {
      setSelectedProduct(bestSellers[0]);
      setActiveDetail(0);
      setAdded(false);
      setShow3D(true);
      document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("gopi:open-try-on", openTryOn);
    if (window.location.hash === "#try-on") openTryOn();
    return () => window.removeEventListener("gopi:open-try-on", openTryOn);
  }, []);

  useEffect(() => {
    if (!selectedProduct) return undefined;
    const closeOnEscape = (event) => event.key === "Escape" && setSelectedProduct(null);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProduct]);

  const openProduct = (product) => {
    setSelectedProduct(product);
    setActiveDetail(0);
    setAdded(false);
    setShow3D(product.type !== "CONTACT LENSES");
  };

  return (
    <section className="best-sellers" id="best-sellers" aria-labelledby="best-sellers-title">
      <motion.header
        className="best-sellers-heading"
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.65, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <div>
          <p className="best-sellers-eyebrow">GOPI OPTICALS / THE FRAME EDIT</p>
          <h2 id="best-sellers-title">Best sellers<span>.</span></h2>
        </div>
        <div className="best-sellers-heading-actions">
          <p className="best-sellers-intro">A considered edit of eyewear and essentials.<br />Find a new favourite of your own.</p>
          <div className="best-sellers-controls" aria-label="Best sellers carousel controls">
            <button type="button" aria-label="Previous best sellers" onClick={() => swiperRef.current?.slidePrev()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m7 7-7-7 7-7" /></svg></button>
            <button type="button" aria-label="Next best sellers" onClick={() => swiperRef.current?.slideNext()}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg></button>
          </div>
        </div>
      </motion.header>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.2, 0.72, 0.22, 1] }}
      >
        <Suspense fallback={<BestSellersFallback />}>
        <Swiper
          className="best-sellers-swiper"
          modules={[A11y, Keyboard]}
          loop
          loopAdditionalSlides={4}
          speed={reduceMotion ? 0 : 650}
          keyboard={{ enabled: true, onlyInViewport: true }}
          a11y={{ prevSlideMessage: "Previous best seller", nextSlideMessage: "Next best seller" }}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
          spaceBetween={22}
          slidesPerView={1.08}
          breakpoints={{ 560: { slidesPerView: 1.7, spaceBetween: 18 }, 760: { slidesPerView: 2.25, spaceBetween: 20 }, 1100: { slidesPerView: 3, spaceBetween: 26 } }}
        >
          {bestSellers.map((item, index) => (
            <SwiperSlide key={item.number}>
              <motion.article
                className="best-seller-card"
                initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: reduceMotion ? 0 : index * 0.07, ease: [0.2, 0.72, 0.22, 1] }}
              >
                <button className="best-seller-image" type="button" onClick={() => openProduct(item)} aria-label={`View ${item.name} details`}>
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 90vw, (max-width: 1100px) 48vw, 34vw" />
                  <span className="best-seller-index">GO / {item.number}</span>
                  <span className="best-seller-badge">BEST SELLER</span>
                  <span className="best-seller-cta" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 18 18 6M7 6h11v11" /></svg></span>
                </button>
                <div className="best-seller-info">
                  <div className="best-seller-info-copy"><p><span>0{item.number}</span>{item.type}</p><h3>{item.name}</h3><span>{item.detail}</span></div>
                  <button className="best-seller-details-link" type="button" onClick={() => openProduct(item)} aria-label={`View details for ${item.name}`}>
                    <span>View details</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                  </button>
                </div>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
        </Suspense>
        <div className="best-sellers-progress">
          <span>0{activeSlide + 1}</span><div><i style={{ transform: `scaleX(${(activeSlide + 1) / bestSellers.length})` }} /></div><span>0{bestSellers.length}</span>
        </div>
      </motion.div>

      <AnimatePresence>
      {selectedProduct && (
        <motion.div
          className="product-detail-screen"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          onClick={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null); }}
        >
          <motion.div
            className="product-detail-panel"
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.99 }}
            transition={{ duration: 0.42, ease: [0.2, 0.72, 0.22, 1] }}
          >
        <div className="product-detail-visual" ref={assemblyRef}>
              {!show3D && <Image src={selectedProduct.image} alt={selectedProduct.alt} fill sizes="(max-width: 760px) 100vw, 60vw" priority style={{ objectPosition: activeDetail === 0 ? "center" : activeDetail === 1 ? "35% center" : "70% 58%", transform: activeDetail === 0 ? "scale(1)" : "scale(1.32)" }} />}
              {show3D && <EyewearViewer assemblyRef={assemblyRef} tinted={selectedProduct.type === "SUNGLASSES"} />}
              <span className="product-detail-visual-label">GOPI OPTICALS&nbsp; / &nbsp;{selectedProduct.type}</span>
              {!show3D && <div className="product-detail-thumbnails" aria-label="Product gallery">
                {[0, 1, 2].map((detailIndex) => (
                  <button
                    key={detailIndex}
                    type="button"
                    className={activeDetail === detailIndex ? "active" : ""}
                    onClick={() => setActiveDetail(detailIndex)}
                    aria-label={`View product detail ${detailIndex + 1}`}
                    aria-pressed={activeDetail === detailIndex}
                  >
                    <Image src={selectedProduct.image} alt="" fill sizes="70px" style={{ objectPosition: detailIndex === 0 ? "center" : detailIndex === 1 ? "35% center" : "70% 58%", transform: detailIndex === 0 ? "scale(1)" : "scale(1.32)" }} />
                    <span>{detailIndex === 0 ? "01" : detailIndex === 1 ? "02" : "03"}</span>
                  </button>
                ))}
              </div>}
              {show3D ? <span className="product-detail-angle">DRAG TO EXPLORE&nbsp; / &nbsp;360°</span> : <span className="product-detail-angle">{activeDetail === 0 ? "VIEW 01 / FULL FRAME" : activeDetail === 1 ? "VIEW 02 / FRAME DETAIL" : "VIEW 03 / MATERIAL DETAIL"}</span>}
              {selectedProduct.type !== "CONTACT LENSES" && <button className="product-view-toggle" type="button" onClick={() => setShow3D((value) => !value)}>{show3D ? "View photo" : "Explore in 3D"}</button>}
            </div>
            <div className="product-detail-copy">
              <div className="product-detail-topline"><span>PRODUCT DETAILS&nbsp; / &nbsp;{selectedProduct.number}</span><button type="button" onClick={() => setSelectedProduct(null)}>Cancel <b aria-hidden="true">×</b></button></div>
              <div className="product-detail-main">
                <p className="product-detail-type">{selectedProduct.type} / GOPI EDIT</p>
                <h2 id="product-detail-title">{selectedProduct.name}</h2>
                <p className="product-detail-description">{selectedProduct.detail}</p>
                <div className="product-detail-tags">
                  {(selectedProduct.type === "CONTACT LENSES"
                    ? ["Lens options", "Care guidance", "In-store support"]
                    : ["Everyday fit", "Lens options", "In-store fitting"]
                  ).map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <div className="product-detail-actions">
                  <button type="button" className="product-add-button" onClick={() => setAdded(true)}>{added ? "Added to bag" : "Add to bag"}</button>
                  <button type="button" className="product-save-button" aria-label="Save this frame" onClick={(event) => event.currentTarget.classList.toggle("is-saved")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z" /></svg></button>
                </div>
                <p className="product-detail-footnote">Visit Gopi Opticals for product availability and pricing.</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
}
