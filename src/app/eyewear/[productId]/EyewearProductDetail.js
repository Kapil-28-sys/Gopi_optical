"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { eyewearProducts } from "../../eyewear/products";
import LensSelectionModal from "./LensSelectionModal";
import BulkOrderButton from "../../components/BulkOrderButton";

const lensOptions = [
  { name: "Clear lenses", price: 0, note: "Everyday single vision" },
  { name: "Blue light filter", price: 499, note: "For screen-heavy days" },
  { name: "Progressive lenses", price: 1499, note: "Near and far in one lens" },
];
const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;

export default function EyewearProductDetail({ product }) {
  const router = useRouter();
  const [selectedLens, setSelectedLens] = useState(lensOptions[0]);
  const [selectedSize, setSelectedSize] = useState(product.size);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [openDetail, setOpenDetail] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [pincode, setPincode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [lensModalOpen, setLensModalOpen] = useState(false);
  const similarRailRef = useRef(null);
  const saveButtonRef = useRef(null);
  const colorOptions = useMemo(() => eyewearProducts.filter((item, index, all) => all.findIndex((entry) => entry.color === item.color) === index).slice(0, 6), []);
  const galleryImages = useMemo(() => [product, ...eyewearProducts.filter((item) => item.id !== product.id).slice(0, 3)], [product]);
  const totalPrice = product.price + selectedLens.price;
  const similarProducts = useMemo(() => eyewearProducts.filter((item) => item.id !== product.id).sort((a, b) => Number(b.shape === product.shape) - Number(a.shape === product.shape)).slice(0, 8), [product]);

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

  const toggleWishlist = () => {
    const nextSaved = !saved;
    setSaved(nextSaved);
    window.dispatchEvent(new CustomEvent("gopi:wishlist-change", { detail: { saved: nextSaved, productId: product.id } }));
    if (!nextSaved || !saveButtonRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = document.querySelector(window.matchMedia("(max-width: 767px)").matches ? ".mobile-wishlist-tab" : '.header-actions a[aria-label="Wishlist"]');
    if (!target) return;
    const from = saveButtonRef.current.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    const flyer = document.createElement("span");
    flyer.className = "wishlist-fly-heart";
    flyer.textContent = "♥";
    flyer.style.left = `${from.left + from.width / 2 - 13}px`;
    flyer.style.top = `${from.top + from.height / 2 - 13}px`;
    document.body.appendChild(flyer);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    target.classList.add("wishlist-arrival");
    const animation = flyer.animate([
      { transform: "translate3d(0, 0, 0) scale(.72) rotate(-14deg)", opacity: 0, offset: 0 },
      { transform: "translate3d(0, -18px, 0) scale(1.18) rotate(8deg)", opacity: 1, offset: 0.16 },
      { transform: `translate3d(${dx * 0.38}px, ${dy * 0.36 - 54}px, 0) scale(1.08) rotate(-4deg)`, opacity: 1, offset: 0.58 },
      { transform: `translate3d(${dx}px, ${dy}px, 0) scale(.32) rotate(0deg)`, opacity: 0.2, offset: 1 },
    ], { duration: 860, easing: "cubic-bezier(.2,.72,.18,1)", fill: "forwards" });
    animation.onfinish = () => flyer.remove();
    window.setTimeout(() => target.classList.remove("wishlist-arrival"), 900);
  };

  const addToBag = (lensSelection) => {
    const selection = lensSelection || { powerType: "Zero power", lensName: selectedLens.name, lensPrice: selectedLens.price, rightPower: "", leftPower: "" };
    try {
      const cart = JSON.parse(window.localStorage.getItem("gopi-cart") || "{}");
      cart[product.id] = (cart[product.id] || 0) + 1;
      window.localStorage.setItem("gopi-cart", JSON.stringify(cart));
      const lensDetails = JSON.parse(window.localStorage.getItem("gopi-cart-lens-details") || "{}");
      lensDetails[product.id] = { ...selection, frameSize: selectedSize };
      window.localStorage.setItem("gopi-cart-lens-details", JSON.stringify(lensDetails));
    } catch { /* Keep the flow usable if browser storage is unavailable. */ }
    setAdded(true);
    setSelectedLens({ name: selection.lensName, price: selection.lensPrice, note: selection.powerType });
    setLensModalOpen(false);
    window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: { count: 1, productId: product.id } }));
    window.setTimeout(() => router.push("/cart"), 180);
  };

  const accordionRows = [
    {
      title: "Delivery & Services",
      content: <><p>Enter your pincode to check delivery options.</p><form onSubmit={(event) => { event.preventDefault(); setDeliveryMessage(/^\d{6}$/.test(pincode) ? `Delivery options available for ${pincode}.` : "Enter a valid 6-digit pincode."); }}><label className="sr-only" htmlFor="delivery-pincode">Pincode</label><input id="delivery-pincode" inputMode="numeric" maxLength={6} placeholder="Enter pincode" value={pincode} onChange={(event) => { setPincode(event.target.value.replace(/\D/g, "")); setDeliveryMessage(""); }} /><button type="submit">Check</button></form>{deliveryMessage && <p role="status">{deliveryMessage}</p>}<div className="eyewear-info-perks"><span>14 days exchange</span><span>Easy returns</span><span>365 days warranty</span></div></>,
    },
    {
      title: "Product Details",
      content: <><p>{product.description}</p><dl>{[["Product ID", product.id], ["Brand", product.brand], ["Frame shape", product.shape], ["Frame color", product.color], ["Frame type", product.frameType], ["Material", product.material], ["Frame size", product.size], ["Weight", product.weight], ["Fit", product.audience]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>,
    },
    {
      title: "Rating & Reviews",
      content: <div className="eyewear-review-content"><strong>★ 4.8 / 5</strong><p>“Comfortable fit and a clean everyday look.”</p><small>Verified Gopi Opticals customer · Demo review</small></div>,
    },
    {
      title: "FAQs",
      content: <div className="eyewear-faq-content"><details><summary>Can I exchange my frame?</summary><p>Yes. This demo product includes a 14-day exchange window.</p></details><details><summary>Can I add prescription lenses?</summary><p>Yes. Select a lens option above or visit a Gopi Opticals store.</p></details><details><summary>How do I choose my frame size?</summary><p>Use the size buttons above as a guide, then visit a store for a fitting.</p></details></div>,
    },
  ];

  return (
    <main className="eyewear-detail-page">
      <div className="eyewear-detail-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/eyewear">Eyeglasses</Link><span>/</span><strong>{product.name}</strong></div>
      <section className="eyewear-detail-layout">
        <div className="eyewear-detail-visual" aria-label={`${product.name} image gallery`}>
          <div className="eyewear-desktop-image-scroll" aria-label="Product images">
            {galleryImages.map((imageProduct, index) => <figure className="eyewear-desktop-image" key={imageProduct.id}><Image src={`https://images.pexels.com/photos/${imageProduct.image}/pexels-photo-${imageProduct.image}.jpeg?auto=compress&cs=tinysrgb&w=1600`} alt={`${imageProduct.name} product image`} fill priority={index === 0} sizes="(max-width: 1100px) 55vw, 60vw" /><span className="eyewear-gallery-count">0{index + 1} / 0{galleryImages.length}</span></figure>)}
          </div>
          <div className="eyewear-mobile-image-gallery">
            <figure className="eyewear-detail-main-photo"><Image src={`https://images.pexels.com/photos/${galleryImages[activeImage].image}/pexels-photo-${galleryImages[activeImage].image}.jpeg?auto=compress&cs=tinysrgb&w=1600`} alt={`${galleryImages[activeImage].name} product image`} fill priority sizes="(max-width: 760px) 100vw, 60vw" /><span className="eyewear-gallery-count">0{activeImage + 1} / 0{galleryImages.length}</span></figure>
            <div className="eyewear-gallery-thumbnails" role="group" aria-label="Choose product image">{galleryImages.map((imageProduct, index) => <button className={`eyewear-gallery-thumb${activeImage === index ? " active" : ""}`} type="button" key={imageProduct.id} aria-label={`Show product image ${index + 1}`} aria-pressed={activeImage === index} onClick={() => setActiveImage(index)}><Image src={`https://images.pexels.com/photos/${imageProduct.image}/pexels-photo-${imageProduct.image}.jpeg?auto=compress&cs=tinysrgb&w=320`} alt="" fill sizes="(max-width: 760px) 20vw, 100px" /></button>)}</div>
          </div>
        </div>
        <aside className="eyewear-detail-panel eyewear-sticky-panel">
          <p className="eyewear-detail-kicker">{product.brand} <span>/</span> {product.badge}</p>
          <h1>{product.name}</h1>
          <p className="eyewear-detail-subtitle">{product.color} · {product.frameType} · {product.shape}</p>
          <div className="eyewear-detail-price">{formatPrice(totalPrice)}{product.oldPrice && <del>{formatPrice(product.oldPrice + selectedLens.price)}</del>}</div>
          <p className="eyewear-lens-promo">WITH {selectedLens.name.toUpperCase()}</p>
          <section className="eyewear-detail-choice"><div className="eyewear-choice-heading"><h2>Frame color <strong>{product.color}</strong></h2></div><div className="eyewear-color-swatches">{colorOptions.map((option) => <Link key={option.id} href={`/eyewear/${option.id}`} className={`eyewear-color-swatch${option.id === product.id ? " selected" : ""}`} aria-label={`${option.color} frame`} aria-current={option.id === product.id ? "page" : undefined}><Image src={`https://images.pexels.com/photos/${option.image}/pexels-photo-${option.image}.jpeg?auto=compress&cs=tinysrgb&w=320`} alt="" fill sizes="(max-width: 760px) 25vw, 110px" /><span>{option.color}</span></Link>)}</div></section>
          <section className="eyewear-detail-choice"><div className="eyewear-choice-heading"><h2>Frame size</h2><span>SIZE GUIDE →</span></div><div className="eyewear-size-options">{["Small", "Medium", "Large"].map((size) => <button type="button" key={size} className={selectedSize === size ? "selected" : ""} onClick={() => setSelectedSize(size)}>{size}</button>)}</div></section>
          <div className="eyewear-detail-perks"><p><b>↻</b> 14 days exchange</p><p><b>✓</b> Easy returns</p><p><b>◇</b> 365 days warranty</p></div>
          <div className="eyewear-detail-actions"><button className="eyewear-detail-select-lenses" type="button" onClick={() => setLensModalOpen(true)}><span>SELECT LENSES</span><b>{formatPrice(totalPrice)} →</b></button><button ref={saveButtonRef} className={`eyewear-detail-save${saved ? " saved" : ""}`} type="button" aria-label={saved ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved} onClick={toggleWishlist}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z" /></svg></button></div>
          <BulkOrderButton product={product} kind="eyewear" image={`https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.jpeg?auto=compress&cs=tinysrgb&w=700`} />
          {added && <p className="eyewear-detail-confirmation" role="status">{product.name} added to your demo bag.</p>}
        </aside>
      </section>
      <section className="eyewear-detail-accordions" aria-label="Product information">{accordionRows.map(({ title, content }) => <section className="eyewear-info-accordion" key={title}><button type="button" aria-expanded={openDetail === title} onClick={() => setOpenDetail(openDetail === title ? "" : title)}><span>{title}{title === "Rating & Reviews" && <small>★ 4.8</small>}</span><b aria-hidden="true">{openDetail === title ? "−" : "+"}</b></button>{openDetail === title && <div className="eyewear-info-content">{content}</div>}</section>)}</section>
      <section className="eyewear-collection-banner" aria-label="About the collection">
        <Image className="eyewear-collection-banner-image" src="/images/productdetails_banner.jpg" alt="Gopi Opticals collection campaign" fill sizes="(max-width: 760px) 100vw, 1440px" priority={false} />
        <div className="eyewear-collection-copy"><p>GOPI OPTICALS / THE COLLECTION</p><h2>Frames as<br />bold as you.</h2><span>Find the shape, color, and confidence that feel like you.</span></div>
      </section>
      <section className="eyewear-similar-section" aria-label="Similar eyewear products">
        <div className="eyewear-similar-heading"><div><p>THE GOPI OPTICALS EDIT</p><h2>Similar frames</h2></div><div className="eyewear-similar-controls"><button type="button" aria-label="Scroll products left" onClick={() => similarRailRef.current?.scrollBy({ left: -360, behavior: "smooth" })}>←</button><button type="button" aria-label="Scroll products right" onClick={() => similarRailRef.current?.scrollBy({ left: 360, behavior: "smooth" })}>→</button></div></div>
        <div className="eyewear-similar-rail" ref={similarRailRef}>{similarProducts.map((item) => <Link className="eyewear-similar-card" key={item.id} href={`/eyewear/${item.id}`}><span className="eyewear-similar-image"><Image src={`https://images.pexels.com/photos/${item.image}/pexels-photo-${item.image}.jpeg?auto=compress&cs=tinysrgb&w=800`} alt={`${item.name} ${item.category.toLowerCase()}`} fill sizes="(max-width: 760px) 78vw, 25vw" /></span><small>{item.brand} / {item.shape}</small><strong>{item.name}</strong><b>{formatPrice(item.price)}</b></Link>)}</div>
      </section>
      {lensModalOpen && <LensSelectionModal product={product} onClose={() => setLensModalOpen(false)} onAdd={addToBag} />}
    </main>
  );
}


