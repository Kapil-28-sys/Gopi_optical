"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { eyewearProducts as products } from "./products";

const filterGroups = [
  { name: "Gender", key: "audience", options: ["Men", "Women", "Unisex"] },
  { name: "Shape & Style", key: "shape", options: ["Round", "Square", "Rectangle", "Aviator", "Cat eye", "Geometric"] },
  { name: "Age", key: "age", options: ["Adult"] },
  { name: "Frame Size", key: "size", options: ["Small", "Medium", "Large"] },
  { name: "Brand", key: "brand", options: ["Gopi Studio"] },
  { name: "Frame Color", key: "color", options: ["Black", "Tortoise", "Gold", "Blue", "Rose", "Silver", "Burgundy", "Green", "Honey", "Crystal"] },
  { name: "Frame Type", key: "frameType", options: ["Full rim", "Semi-rimless", "Rimless"] },
  { name: "Material", key: "material", options: ["Acetate", "Metal", "Stainless steel", "TR90"] },
  { name: "Weight", key: "weight", options: ["Lightweight", "Standard"] },
  { name: "Collection", key: "collection", options: ["Everyday", "Studio", "Signature"] },
];
const formatPrice = (price) => `₹${price.toLocaleString("en-IN")}`;
const emptyFilters = () => ({ values: {}, maxPrice: 5000 });

export default function EyewearPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const [expandedFilter, setExpandedFilter] = useState("Price");
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]");
        if (Array.isArray(stored)) setFavorites(stored);
      } catch { /* Keep the demo list empty when storage cannot be read. */ }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!filtersOpen && !selectedProduct) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setFiltersOpen(false);
        setSelectedProduct(null);
      }
    };
    const oldOverflow = document.body.style.overflow;
    const oldRootOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.documentElement.style.overflow = oldRootOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [filtersOpen, selectedProduct]);

  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesQuery = !normalizedQuery || [product.name, product.category, product.audience, product.shape, product.brand, product.color].some((value) => value.toLowerCase().includes(normalizedQuery));
      const matchesPrice = product.price <= appliedFilters.maxPrice;
      const matchesOptions = Object.entries(appliedFilters.values).every(([key, values]) => !values.length || values.includes(key === "age" ? "Adult" : product[key]));
      return matchesQuery && matchesPrice && matchesOptions;
    });
    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [appliedFilters, query, sort]);

  const toggleFavorite = (id) => setFavorites((current) => {
    const saved = !current.includes(id);
    const next = saved ? [...current, id] : current.filter((item) => item !== id);
    window.dispatchEvent(new CustomEvent("gopi:wishlist-change", { detail: { saved, productId: id } }));
    return next;
  });
  const addToBag = (product) => {
    setCartCount((count) => count + 1);
    window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: { count: 1, productId: product.id } }));
  };
  const activeFilterCount = Object.values(appliedFilters.values).reduce((total, values) => total + values.length, 0) + (appliedFilters.maxPrice < 5000 ? 1 : 0);
  const toggleDraftValue = (key, value) => setDraftFilters((current) => {
    const existing = current.values[key] || [];
    const values = existing.includes(value) ? existing.filter((item) => item !== value) : [...existing, value];
    return { ...current, values: { ...current.values, [key]: values } };
  });

  return (
    <main className="eyewear-page">
      <section className="eyewear-intro">
        <div className="eyewear-intro-copy">
          <p className="eyewear-kicker">GOPI OPTICALS / THE FULL FRAME EDIT</p>
          <h1>Find your<br /><em>point of view.</em></h1>
          <p className="eyewear-intro-text">A considered collection of optical frames, shapes, and everyday essentials.</p>
        </div>
        <div className="eyewear-intro-aside"><span>DEMO COLLECTION</span><strong>12</strong><small>styles to explore</small></div>
      </section>

      <section className="eyewear-catalog" aria-label="Eyewear products">
        <div className="eyewear-toolbar">
          <div className="eyewear-toolbar-label"><span>OPTICAL FRAMES</span><b>{visibleProducts.length} / {products.length}</b></div>
          <div className="eyewear-tools"><label className="eyewear-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search frames, shape, brand" aria-label="Search eyewear" /></label><button className={`eyewear-filter-trigger${activeFilterCount ? " has-filters" : ""}`} type="button" onClick={() => { setDraftFilters({ values: Object.fromEntries(Object.entries(appliedFilters.values).map(([key, values]) => [key, [...values]])), maxPrice: appliedFilters.maxPrice }); setFiltersOpen(true); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10m-7 6h4"/><circle cx="8" cy="6" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="10" cy="18" r="1.5"/></svg>Filters{activeFilterCount > 0 && <b>{activeFilterCount}</b>}</button><label className="eyewear-sort"><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></label></div>
        </div>
        <div className="eyewear-results-line"><p>{visibleProducts.length} frames in the edit</p><span>Made for the way you see it.</span></div>
        {visibleProducts.length ? <div className="eyewear-grid">{visibleProducts.map((product, index) => <article className="eyewear-product" key={product.id} style={{ "--product-index": index }}>
          <div className="eyewear-product-photo"><Image src={`https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.jpeg?auto=compress&cs=tinysrgb&w=900`} alt={`${product.name} ${product.category.toLowerCase()}`} fill sizes="(max-width: 700px) 48vw, (max-width: 1100px) 32vw, 25vw" /><button className="eyewear-photo-open" type="button" aria-label={`View ${product.name}`} onClick={() => { setSelectedProduct(product); setNotice(""); }} /><span className="eyewear-product-badge">{product.badge}</span><button className={`eyewear-favorite${favorites.includes(product.id) ? " is-favorite" : ""}`} type="button" aria-label={`${favorites.includes(product.id) ? "Remove" : "Add"} ${product.name} ${favorites.includes(product.id) ? "from" : "to"} wishlist`} aria-pressed={favorites.includes(product.id)} onClick={() => toggleFavorite(product.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z"/></svg></button><button className="eyewear-quick-view" type="button" onClick={() => { setSelectedProduct(product); setNotice(""); }}>Quick view <span>↗</span></button></div>
          <div className="eyewear-product-info"><p className="eyewear-product-meta">{product.brand} <span>/</span> {product.audience}</p><div className="eyewear-product-title-row"><h2><a href={`/eyewearglass/${product.id}`}>{product.name}</a></h2><p>{formatPrice(product.price)}</p></div><p className="eyewear-product-detail">{product.shape} · {product.color} · {product.material}</p><div className="eyewear-product-actions"><a className="eyewear-product-open" href={`/eyewearglass/${product.id}`}>View details <span aria-hidden="true">↗</span></a><button className="eyewear-product-add" type="button" onClick={() => addToBag(product)}>Add to bag</button></div></div>
        </article>)}</div> : <div className="eyewear-empty"><span>NO FRAMES FOUND</span><h2>Try another search.</h2><button type="button" onClick={() => { setQuery(""); setAppliedFilters(emptyFilters()); setDraftFilters(emptyFilters()); }}>Reset filters</button></div>}
      </section>

      {filtersOpen && <div className="eyewear-filter-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setFiltersOpen(false)}><aside className="eyewear-filter-drawer" role="dialog" aria-modal="true" aria-labelledby="eyewear-filter-title" data-lenis-prevent><header className="eyewear-filter-header"><div><p>REFINE THE EDIT</p><h2 id="eyewear-filter-title">Filters</h2></div><button type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)}>×</button></header><div className="eyewear-filter-scroll"><section className={`eyewear-filter-section${expandedFilter === "Price" ? " expanded" : ""}`}><button type="button" className="eyewear-filter-section-title" aria-expanded={expandedFilter === "Price"} onClick={() => setExpandedFilter(expandedFilter === "Price" ? "" : "Price")}>Price <span /></button>{expandedFilter === "Price" && <div className="eyewear-filter-section-body eyewear-price-filter"><div><span>₹0</span><strong>Up to {formatPrice(draftFilters.maxPrice)}</strong><span>₹5,000</span></div><input type="range" min="500" max="5000" step="100" value={draftFilters.maxPrice} onChange={(event) => setDraftFilters((current) => ({ ...current, maxPrice: Number(event.target.value) }))} aria-label="Maximum price" /></div>}</section>{filterGroups.map((group) => <section className={`eyewear-filter-section${expandedFilter === group.name ? " expanded" : ""}`} key={group.name}><button type="button" className="eyewear-filter-section-title" aria-expanded={expandedFilter === group.name} onClick={() => setExpandedFilter(expandedFilter === group.name ? "" : group.name)}>{group.name}<span /></button>{expandedFilter === group.name && <div className={`eyewear-filter-section-body${group.name === "Frame Color" ? " eyewear-color-options" : ""}`}>{group.options.map((option) => <label className="eyewear-filter-option" key={option}><input type="checkbox" checked={(draftFilters.values[group.key] || []).includes(option)} onChange={() => toggleDraftValue(group.key, option)} /><span className="eyewear-checkmark" />{option}</label>)}</div>}</section>)}</div><footer className="eyewear-filter-actions"><button type="button" className="eyewear-filter-apply" onClick={() => { setAppliedFilters(draftFilters); setFiltersOpen(false); }}>Apply filters <span>{Object.values(draftFilters.values).reduce((total, values) => total + values.length, 0) + (draftFilters.maxPrice < 5000 ? 1 : 0)}</span></button><button type="button" className="eyewear-filter-reset" onClick={() => { const reset = emptyFilters(); setDraftFilters(reset); setAppliedFilters(reset); }}>Reset</button></footer></aside></div>}

      {selectedProduct && <div className="eyewear-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProduct(null)}><section className="eyewear-modal" role="dialog" aria-modal="true" aria-labelledby="eyewear-modal-title" data-lenis-prevent><button className="eyewear-modal-close" type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}>×</button><div className="eyewear-modal-photo"><Image src={`https://images.pexels.com/photos/${selectedProduct.image}/pexels-photo-${selectedProduct.image}.jpeg?auto=compress&cs=tinysrgb&w=1200`} alt={`${selectedProduct.name} product`} fill sizes="(max-width: 700px) 90vw, 48vw" /></div><div className="eyewear-modal-copy"><p className="eyewear-kicker">{selectedProduct.brand} / {selectedProduct.id}</p><h2 id="eyewear-modal-title">{selectedProduct.name}</h2><p className="eyewear-modal-price">{formatPrice(selectedProduct.price)} {selectedProduct.oldPrice && <del>{formatPrice(selectedProduct.oldPrice)}</del>}</p><p className="eyewear-modal-description">{selectedProduct.description}</p><dl><div><dt>Shape</dt><dd>{selectedProduct.shape}</dd></div><div><dt>Color</dt><dd>{selectedProduct.color}</dd></div><div><dt>Material</dt><dd>{selectedProduct.material}</dd></div><div><dt>Fit</dt><dd>{selectedProduct.audience}</dd></div></dl><button className="eyewear-add-button" type="button" onClick={() => { setCartCount((count) => count + 1); window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: { count: 1, productId: selectedProduct.id } })); setNotice(`${selectedProduct.name} added to your demo bag.`); }}>{notice ? "Added to demo bag ✓" : "Add to bag · " + formatPrice(selectedProduct.price)}</button><p className="eyewear-demo-note">{notice || "Demo product details · prescription options can be selected in store."}</p></div></section></div>}
      <div className="eyewear-bag-count" aria-live="polite">Demo bag <b>{cartCount}</b></div>
    </main>
  );
}
