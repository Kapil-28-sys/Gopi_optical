"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { sunglassesProducts, sunglassesImage } from "./products";

const audiences = ["All shades", "Men", "Women", "Unisex", "Kids"];
const shapes = ["All shapes", "Aviator", "Square", "Round", "Cat eye", "Rectangle", "Geometric"];
const colors = ["All colors", ...new Set(sunglassesProducts.map((product) => product.color))];
const priceBands = ["Any price", "Under ₹2,500", "₹2,500–₹3,500", "₹3,500+"];
const price = (value) => `₹${value.toLocaleString("en-IN")}`;

export default function SunglassesCatalog() {
  const [audience, setAudience] = useState("All shades");
  const [shape, setShape] = useState("All shapes");
  const [color, setColor] = useState("All colors");
  const [priceBand, setPriceBand] = useState("Any price");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState("featured");
  const [saved, setSaved] = useState([]);
  const [addedIds, setAddedIds] = useState([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]");
        if (Array.isArray(stored)) setSaved(stored.filter((id) => sunglassesProducts.some((item) => item.id === id)));
      } catch { /* Keep the demo list empty when storage cannot be read. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!filtersOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setFiltersOpen(false);
    };
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [filtersOpen]);

  const visibleProducts = useMemo(() => {
    const list = sunglassesProducts.filter((product) => {
      const matchesPrice = priceBand === "Any price" || (priceBand === "Under ₹2,500" && product.price < 2500) || (priceBand === "₹2,500–₹3,500" && product.price >= 2500 && product.price <= 3500) || (priceBand === "₹3,500+" && product.price > 3500);
      return (audience === "All shades" || product.audience === audience) && (shape === "All shapes" || product.shape === shape) && (color === "All colors" || product.color === color) && matchesPrice;
    });
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [audience, color, priceBand, shape, sort]);

  const toggleSaved = (id) => setSaved((current) => {
    const isSaved = !current.includes(id);
    const next = isSaved ? [...current, id] : current.filter((item) => item !== id);
    window.dispatchEvent(new CustomEvent("gopi:wishlist-change", { detail: { saved: isSaved, productId: id } }));
    return next;
  });
  const addToBag = (product) => {
    window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: { count: 1, productId: product.id } }));
    setAddedIds((current) => [...new Set([...current, product.id])]);
  };

  return (
    <main className="sunglasses-page">
      <section className="sun-hero">
        <div className="sun-hero-copy"><p className="sun-eyebrow">GOPI OPTICALS / SUN STUDY 2026</p><h1>Chase the<br /><em>good light.</em></h1><p className="sun-hero-description">Frames for wherever the day takes you. A little color, a lot of character.</p><a className="sun-hero-cta" href="#sun-collection">Find your sun <span>↘</span></a><a className="sun-hero-scroll" href="#sun-collection"><i /> SCROLL TO THE EDIT</a><span className="sun-hero-stamp" aria-hidden="true">SUN<br />ON</span></div>
        <div className="sun-hero-image"><Image src="/images/sunglasses-category.jpg" alt="Sunglasses from the Gopi Opticals sun collection" fill priority sizes="(max-width: 760px) 100vw, 58vw" /><span>THE DAYLIGHT EDIT · VOL. 01</span><Link className="sun-hero-feature" href="/sunglasses/SUN-208"><span>THE FIRST PICK</span><strong>Afterglow</strong><small>See the frame ↗</small></Link><span className="sun-hero-image-number" aria-hidden="true">01</span></div>
        <div className="sun-hero-bottom"><span>MADE FOR BRIGHTER DAYS</span><span>01 — 08</span></div>
      </section>

      <div className="sun-marquee" aria-hidden="true"><div>SHADE YOUR WAY <i>✳</i> TAKE THE LONG WAY <i>✳</i> SHADE YOUR WAY <i>✳</i> TAKE THE LONG WAY <i>✳</i></div></div>

      <section className="sun-collection" id="sun-collection">
        <div className="sun-collection-heading"><div><p className="sun-eyebrow">THE SUNGLASS COLLECTION</p><h2>Pick your<br /><em>point of view.</em></h2></div><p>Eight demo frames. Plenty of ways to see the day differently.</p></div>
        <div className="sun-filters"><div className="sun-filter-summary"><span>THE EDIT</span><strong>{audience}</strong></div><div className="sun-filter-tools"><label><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label><button className={`sun-filter-toggle${filtersOpen ? " active" : ""}`} type="button" aria-expanded={filtersOpen} aria-controls="sun-filter-panel" onClick={() => setFiltersOpen((open) => !open)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10m-7 5h4" /></svg>Filter <span>{(audience !== "All shades" ? 1 : 0) + (shape !== "All shapes" ? 1 : 0) + (color !== "All colors" ? 1 : 0) + (priceBand !== "Any price" ? 1 : 0)}</span></button></div>
        </div>
        {filtersOpen && <div className="sun-filter-layer"><button className="sun-filter-backdrop" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} /><aside className="sun-filter-panel" id="sun-filter-panel" role="dialog" aria-modal="true" aria-labelledby="sun-filter-title" data-lenis-prevent><div className="sun-filter-panel-head"><div><p>THE GOPI OPTICALS EDIT</p><h2 id="sun-filter-title">Find your<br /><em>shade.</em></h2><span>{visibleProducts.length} frames to explore</span></div><button type="button" className="sun-filter-close" aria-label="Close filters" onClick={() => setFiltersOpen(false)}>×</button></div><section className="sun-filter-group"><h3>Shop for <span>01</span></h3><div className="sun-audience-options">{audiences.map((value, index) => <button key={value} type="button" className={audience === value ? "selected" : ""} onClick={() => setAudience(value)}><span>0{index + 1}</span>{value}<i>{audience === value ? "✓" : ""}</i></button>)}</div></section><section className="sun-filter-group"><h3>Frame shape <span>02</span></h3><select className="sun-panel-select" value={shape} onChange={(event) => setShape(event.target.value)}>{shapes.map((value) => <option key={value}>{value}</option>)}</select></section><section className="sun-filter-group"><h3>Frame color <span>03</span></h3><div className="sun-color-filter-list">{colors.map((value) => <button key={value} type="button" className={color === value ? "selected" : ""} onClick={() => setColor(value)}>{value}</button>)}</div></section><section className="sun-filter-group"><h3>Price <span>04</span></h3><div className="sun-price-filter-list">{priceBands.map((value) => <button key={value} type="button" className={priceBand === value ? "selected" : ""} onClick={() => setPriceBand(value)}>{value}</button>)}</div></section><div className="sun-filter-panel-actions"><button className="sun-filter-reset" type="button" onClick={() => { setColor("All colors"); setPriceBand("Any price"); setShape("All shapes"); setAudience("All shades"); }}>Reset filters</button><button className="sun-filter-apply" type="button" onClick={() => setFiltersOpen(false)}>View {visibleProducts.length} frames <span>↗</span></button></div></aside></div>}
        <div className="sun-results-line"><span>{visibleProducts.length} frames in the sun edit</span><span>Light, color, and a little point of view.</span></div>

        <div className="sun-product-grid">{visibleProducts.map((product, index) => <article className={`sun-product-card sun-product-card-${index % 4}`} key={product.id} style={{ "--sun-index": index }}><Link className="sun-product-image" href={`/sunglasses/${product.id}`} aria-label={`View ${product.name}`}><Image src={sunglassesImage(product, 900)} alt={`${product.name} sunglasses`} fill sizes="(max-width: 760px) 48vw, (max-width: 1100px) 32vw, 25vw" /><span className="sun-product-badge">{product.badge}</span><span className="sun-product-arrow" aria-hidden="true">↗</span></Link><button className={`sun-product-save${saved.includes(product.id) ? " saved" : ""}`} type="button" aria-label={saved.includes(product.id) ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={saved.includes(product.id)} onClick={() => toggleSaved(product.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z" /></svg></button><div className="sun-product-info"><p>{product.audience} / {product.shape}</p><div><Link href={`/sunglasses/${product.id}`}>{product.name}</Link><strong>{price(product.price)}</strong></div>{product.oldPrice && <del>{price(product.oldPrice)}</del>}<button className="sun-product-add" type="button" onClick={() => addToBag(product)}>{addedIds.includes(product.id) ? "Added to bag ✓" : "Add to bag"}</button></div></article>)}</div>        {!visibleProducts.length && <p className="sun-no-results">No frames in this edit yet. Try another shape.</p>}
      </section>
      <section className="sun-last-light"><div className="sun-last-copy"><p>THE LAST LIGHT EDIT / 2026</p><h2>Meet me<br />at golden hour.</h2><span>One more look before the sun goes down.</span><Link href="/sunglasses/SUN-208">Explore Afterglow <b>↗</b></Link></div><div className="sun-last-photo"><Image src={sunglassesImage(sunglassesProducts[7], 1400)} alt="Afterglow sunglasses from the Gopi Opticals collection" fill sizes="(max-width: 760px) 100vw, 54vw" /><span>AFTERGLOW / SUN 208</span></div><b className="sun-last-vertical">GOOD LIGHT · GOOD COMPANY</b></section>
    </main>
  );
}
