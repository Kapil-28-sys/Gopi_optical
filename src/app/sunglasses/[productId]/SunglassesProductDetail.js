"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { sunglassesProducts, sunglassesImage } from "../products";
import BulkOrderButton from "../../components/BulkOrderButton";

const price = (value) => `₹${value.toLocaleString("en-IN")}`;
const lensOptions = [
  { name: "Classic tint", note: "Everyday sun protection" },
  { name: "Polarized", note: "Reduced glare, sharper contrast" },
  { name: "Gradient", note: "A softer fade with a modern look" },
];

export default function SunglassesProductDetail({ product }) {
  const router = useRouter();
  const [saved, setSaved] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedLens, setSelectedLens] = useState("Polarized");
  const [openSection, setOpenSection] = useState("Frame details");
  const [activeImage, setActiveImage] = useState(0);
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const rail = useRef(null);
  const otherProducts = useMemo(() => sunglassesProducts.filter((item) => item.id !== product.id).sort((a, b) => Number(b.shape === product.shape) - Number(a.shape === product.shape)).slice(0, 6), [product]);
  const styleOptions = useMemo(() => sunglassesProducts.filter((item) => item.id !== product.id).slice(0, 4), [product]);
  const galleryImages = useMemo(() => {
    const sameShape = sunglassesProducts.filter((item) => item.id !== product.id && item.shape === product.shape);
    const rest = sunglassesProducts.filter((item) => item.id !== product.id && item.shape !== product.shape);
    return [product, ...sameShape, ...rest].slice(0, 6);
  }, [product]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveImage(0);
      try {
        const stored = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]");
        setSaved(Array.isArray(stored) && stored.includes(product.id));
      } catch { setSaved(false); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [product.id]);

  const detailSections = [
    { title: "Frame details", content: <><p>{product.description}</p><dl>{[["Product code", product.id], ["Frame shape", product.shape], ["Designed for", product.audience], ["Frame color", product.color], ["Lens style", selectedLens], ["Collection", "Sun Study 2026"]].map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></> },
    { title: "Delivery & returns", content: <><p>Check delivery availability and service options for your area.</p><form onSubmit={(event) => { event.preventDefault(); setDeliveryMessage(/^\d{6}$/.test(pincode) ? `Delivery options available for ${pincode}.` : "Enter a valid 6-digit pincode."); }}><label className="sr-only" htmlFor="sun-delivery-pincode">Delivery pincode</label><input id="sun-delivery-pincode" inputMode="numeric" maxLength={6} placeholder="Enter pincode" value={pincode} onChange={(event) => { setPincode(event.target.value.replace(/\D/g, "")); setDeliveryMessage(""); }} /><button type="submit">Check delivery</button></form>{deliveryMessage && <p role="status">{deliveryMessage}</p>}<p>Complimentary shipping · 14-day easy exchange · Demo collection</p></> },
    { title: "Rating & reviews", content: <div className="sun-review-panel"><strong>4.8 <span>★★★★★</span></strong><p>“Light on the face, easy to wear, and a great shape for everyday sun.”</p><small>Gopi Opticals customer · Demo review</small></div> },
    { title: "FAQs", content: <div className="sun-faq-panel"><details><summary>Are these sunglasses prescription ready?</summary><p>Visit a Gopi Opticals store to ask about prescription lens options for this frame.</p></details><details><summary>Can I exchange my sunglasses?</summary><p>This demo collection shows a 14-day exchange policy.</p></details><details><summary>How do I care for my lenses?</summary><p>Use a clean microfiber cloth and keep the frame in its case when you are not wearing it.</p></details></div> },
  ];

  const flyToHeader = (selector, className, text, sourceSelector = ".sun-detail-action-source") => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const source = document.querySelector(sourceSelector);
    const target = document.querySelector(selector);
    if (!source || !target) return;
    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const flyer = document.createElement("span");
    flyer.className = className;
    flyer.textContent = text;
    flyer.style.left = `${from.left + from.width / 2}px`;
    flyer.style.top = `${from.top + from.height / 2}px`;
    document.body.appendChild(flyer);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    target.classList.add(className === "sun-cart-flight" ? "cart-arrival" : "wishlist-arrival");
    const animation = flyer.animate([
      { transform: "translate(-50%, -50%) scale(.7)", opacity: 0, offset: 0 },
      { transform: "translate(-50%, -72%) scale(1.1)", opacity: 1, offset: .18 },
      { transform: `translate(calc(-50% + ${dx * .42}px), calc(-50% + ${dy * .42 - 44}px)) scale(1)`, opacity: 1, offset: .6 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.3)`, opacity: .1, offset: 1 },
    ], { duration: 820, easing: "cubic-bezier(.2,.72,.18,1)", fill: "forwards" });
    animation.onfinish = () => flyer.remove();
    window.setTimeout(() => target.classList.remove(className === "sun-cart-flight" ? "cart-arrival" : "wishlist-arrival"), 850);
  };

  const toggleSaved = () => {
    const next = !saved;
    setSaved(next);
    window.dispatchEvent(new CustomEvent("gopi:wishlist-change", { detail: { saved: next, productId: product.id } }));
    if (next) flyToHeader(window.matchMedia("(max-width: 767px)").matches ? ".mobile-wishlist-tab" : '.header-actions a[aria-label="Wishlist"]', "sun-heart-flight", "♥", ".sun-save-button");
  };

  const addToBag = () => {
    try {
      const cart = JSON.parse(window.localStorage.getItem("gopi-cart") || "{}");
      const lensDetails = JSON.parse(window.localStorage.getItem("gopi-cart-lens-details") || "{}");
      cart[product.id] = (Number(cart[product.id]) || 0) + 1;
      lensDetails[product.id] = { lensName: selectedLens, lensPrice: 0, powerType: "Sunglasses" };
      window.localStorage.setItem("gopi-cart", JSON.stringify(cart));
      window.localStorage.setItem("gopi-cart-lens-details", JSON.stringify(lensDetails));
    } catch { /* Keep the flow usable if browser storage is unavailable. */ }
    setAdded(true);
    window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: { count: 1, productId: product.id } }));
    flyToHeader(window.matchMedia("(max-width: 767px)").matches ? ".mobile-cart-tab" : '.header-actions a[aria-label="Cart"]', "sun-cart-flight", "+1");
    window.setTimeout(() => router.push("/cart"), 180);
  };

  return (
    <main className="sun-detail-page">
      <div className="sun-detail-topline"><Link href="/sunglasses">← SUNGLASSES / ALL FRAMES</Link><span>{product.id} · {product.badge}</span></div>
      <section className="sun-detail-hero">
        <div className="sun-detail-gallery" aria-label={`${product.name} sunglasses gallery`}><figure className="sun-detail-image"><Image src={sunglassesImage(galleryImages[activeImage], 1600)} alt={`${galleryImages[activeImage].name} sunglasses`} fill priority sizes="(max-width: 760px) 100vw, 62vw" /><span className="sun-image-caption">SUN STUDY / LOOK 0{activeImage + 1}</span><span className="sun-image-orbit" aria-hidden="true">☼</span><span className="sun-image-index">0{activeImage + 1} / 0{galleryImages.length}</span></figure><div className="sun-gallery-thumbnails" role="group" aria-label="Choose sunglasses image">{galleryImages.map((imageProduct, index) => <button className={`sun-gallery-thumb${activeImage === index ? " active" : ""}`} type="button" key={imageProduct.id} aria-label={`Show sunglasses image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)}><Image src={sunglassesImage(imageProduct, 320)} alt="" fill sizes="(max-width: 760px) 20vw, 100px" /></button>)}</div></div>
        <aside className="sun-detail-buy sun-detail-sticky">
          <p className="sun-eyebrow">{product.audience} / {product.shape}</p>
          <h1>{product.name}<em>Made for the bright side.</em></h1>
          <p className="sun-detail-description">{product.description}</p>
          <div className="sun-detail-price"><strong>{price(product.price)}</strong>{product.oldPrice && <del>{price(product.oldPrice)}</del>}<span>Tax included</span></div>
          <div className="sun-detail-color"><span>FRAME COLOR</span><b>{product.color}</b><i style={{ "--sun-tone": product.color.toLowerCase().includes("rose") ? "#cd7f87" : product.color.toLowerCase().includes("blue") || product.color.toLowerCase().includes("ocean") ? "#357fa2" : product.color.toLowerCase().includes("amber") ? "#bd8750" : "#242528" }} /></div>
          <div className="sun-style-options"><span>MORE FROM THE SUN EDIT</span><div>{styleOptions.map((item) => <Link href={`/sunglasses/${item.id}`} key={item.id} aria-label={`${item.name}, ${item.color}`} title={`${item.name} · ${item.color}`}><Image src={sunglassesImage(item, 220)} alt="" fill sizes="72px" /></Link>)}</div></div>
          <div className="sun-lens-picker"><div className="sun-lens-heading"><p>CHOOSE YOUR LENS</p><span>PERSONALIZE YOUR PAIR</span></div><div className="sun-lens-options">{lensOptions.map(({ name, note }, index) => <button type="button" key={name} className={selectedLens === name ? "selected" : ""} aria-pressed={selectedLens === name} onClick={() => setSelectedLens(name)}><span className="sun-lens-copy"><strong>{name}</strong><small>{note}</small></span><b aria-hidden="true">{selectedLens === name ? "✓" : `0${index + 1}`}</b></button>)}</div></div>
          <div className="sun-detail-buttons"><button className="sun-bag-button sun-detail-action-source" type="button" onClick={addToBag}>{added ? "ADDED TO YOUR SUN KIT ✓" : "ADD TO SUN KIT"}<span>↗</span></button><button className={`sun-save-button${saved ? " saved" : ""}`} type="button" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved} onClick={toggleSaved}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z" /></svg></button></div>
          <BulkOrderButton product={product} kind="sunglasses" image={sunglassesImage(product, 700)} />
          <p className="sun-shipping-line">☼ &nbsp; Free delivery · 14-day easy exchange</p>
        </aside>
      </section>

      <section className="sun-detail-info" aria-label="Sunglasses information"><div className="sun-detail-info-heading"><p>THE DETAILS, IN THE SUN</p><h2>A little more<br /><em>to know.</em></h2></div><div className="sun-detail-accordion-list">{detailSections.map(({ title, content }) => <section className={`sun-info-accordion${openSection === title ? " open" : ""}`} key={title}><button type="button" aria-expanded={openSection === title} onClick={() => setOpenSection(openSection === title ? "" : title)}><span>{title}</span><b>{openSection === title ? "−" : "+"}</b></button>{openSection === title && <div className="sun-info-content">{content}</div>}</section>)}</div></section>

      <section className="sun-detail-story"><p>THE FEEL OF SUMMER</p><h2>Good shade.<br /><em>Great stories.</em></h2><span>Light on your face, easy on your eyes. Find the frame that goes everywhere with you.</span><div className="sun-story-image"><Image src="/images/sunglasses-category.jpg" alt="Sunglasses staged in bright blue summer light" fill sizes="100vw" /></div><b>BUILT FOR THE HOURS OUTSIDE</b></section>

      <section className="sun-related"><div className="sun-related-head"><div><p>KEEP THE DAY GOING</p><h2>More under the sun.</h2></div><div><button type="button" aria-label="Scroll similar products left" onClick={() => rail.current?.scrollBy({ left: -360, behavior: "smooth" })}>←</button><button type="button" aria-label="Scroll similar products right" onClick={() => rail.current?.scrollBy({ left: 360, behavior: "smooth" })}>→</button></div></div><div className="sun-related-rail" ref={rail}>{otherProducts.map((item) => <Link href={`/sunglasses/${item.id}`} className="sun-related-card" key={item.id}><span><Image src={sunglassesImage(item, 700)} alt={`${item.name} sunglasses`} fill sizes="(max-width: 760px) 78vw, 25vw" /></span><small>{item.shape} / {item.audience}</small><strong>{item.name}</strong><b>{price(item.price)}</b></Link>)}</div></section>
    </main>
  );
}
