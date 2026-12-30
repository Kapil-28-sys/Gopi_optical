"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { changeQuantity } from "../cart/useCart";
import { eyewearProducts } from "../eyewear/products";
import { sunglassesProducts, sunglassesImage } from "../sunglasses/products";

const navigation = ["Eyeglasses", "Sunglasses"];
const menuSections = ["Match my face", "Buying for", "By shape", "By brand", "Special powers"];
const sunglassAudience = ["Men", "Women", "Kids"];
const sunglassPortraitSets = {
  Men: ["2057212", "7302830", "8937082"],
  Women: ["2876795", "13234218.png", "14666102"],
  Kids: ["13198550", "838879", "15156513"],
};
const menuCards = [
  { title: "Men", image: "https://images.pexels.com/photos/17438096/pexels-photo-17438096.jpeg?auto=compress&cs=tinysrgb&w=1200", mobileImage: "/images/Full_Length_Models_No_BG/adult_man_brown_suit_clean.png", href: "/eyewearglass", note: "Sharp, everyday frames" },
  { title: "Women", image: "https://images.pexels.com/photos/11091754/pexels-photo-11091754.jpeg?auto=compress&cs=tinysrgb&w=900", mobileImage: "/images/Full_Length_Models_No_BG/adult_woman_mint_orange_clean.png", href: "/eyewearglass", note: "A little more point of view" },
  { title: "Kids", image: "https://images.pexels.com/photos/15857897/pexels-photo-15857897.jpeg?auto=compress&cs=tinysrgb&w=900", mobileImage: "/images/Full_Length_Models_No_BG/kid_boy_navy_clean.png", href: "/eyewearglass", note: "Made for their big days" },
];
const allProducts = [...eyewearProducts, ...sunglassesProducts];
const mobileCategories = [
  { title: "Eyewear", href: "/eyewearglass", items: [...menuSections.map((label) => ({ label, href: "/eyewearglass#collections" })), ...["Round", "Square", "Rectangle", "Aviator", "Cat eye"].map((label) => ({ label, href: "/eyewearglass#collections", shape: true }))] },
  { title: "Sunglasses", href: "/sunglasses", items: [...sunglassAudience.map((label) => ({ label, href: "/sunglasses" })), ...["Round", "Square", "Rectangle", "Aviator", "Cat eye", "Geometric"].map((label) => ({ label, href: "/sunglasses", shape: true }))] },
];
const productHref = (product) => product.category === "Eyeglasses" ? `/eyewearglass/${product.id}` : `/sunglasses/${product.id}`;
const productImage = (product, width = 180) => product.category === "Eyeglasses"
  ? `https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
  : sunglassesImage(product, width);
const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;
const menuImageSets = [
  [
    "https://images.pexels.com/photos/6894161/pexels-photo-6894161.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/3762812/pexels-photo-3762812.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/6299303/pexels-photo-6299303.jpeg?auto=compress&cs=tinysrgb&w=900",
  ],
  menuCards.map((card) => card.image),
  [
    "https://images.pexels.com/photos/26235938/pexels-photo-26235938.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/27353348/pexels-photo-27353348.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/29348783/pexels-photo-29348783.jpeg?auto=compress&cs=tinysrgb&w=900",
  ],
  [
    "https://images.pexels.com/photos/10002251/pexels-photo-10002251.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/2169528/pexels-photo-2169528.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/6075915/pexels-photo-6075915.jpeg?auto=compress&cs=tinysrgb&w=900",
  ],
  [
    "https://images.pexels.com/photos/27353349/pexels-photo-27353349.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "https://images.pexels.com/photos/28938434/pexels-photo-28938434.jpeg?auto=compress&cs=tinysrgb&w=900",
    "https://images.pexels.com/photos/25651729/pexels-photo-25651729.jpeg?auto=compress&cs=tinysrgb&w=900",
  ],
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [activeMenuSection, setActiveMenuSection] = useState(1);
  const [activeMenuCard, setActiveMenuCard] = useState(0);
  const [activeSunglassAudience, setActiveSunglassAudience] = useState("Men");
  const [activeSunglassShape, setActiveSunglassShape] = useState("");
  const [wishlistIds, setWishlistIds] = useState([]);
  const [cartItems, setCartItems] = useState({});
  const [mobilePanel, setMobilePanel] = useState(null);
  const [mobileSearch, setMobileSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [activeMobileTab, setActiveMobileTab] = useState("");
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0);
  const wishlistFilled = wishlistIds.length > 0;
  const savedProducts = wishlistIds.map((id) => allProducts.find((item) => item.id === id)).filter(Boolean);
  const bagProducts = Object.entries(cartItems).map(([id, quantity]) => ({ product: allProducts.find((item) => item.id === id), quantity })).filter((item) => item.product);
  const bagTotal = bagProducts.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const searchResults = mobileSearch.trim()
    ? allProducts.filter((product) => `${product.name} ${product.shape} ${product.audience} ${product.color}`.toLowerCase().includes(mobileSearch.trim().toLowerCase())).slice(0, 5)
    : [];

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
    try {
      const storedWishlist = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]");
      const storedCart = JSON.parse(window.localStorage.getItem("gopi-cart") || "{}");
      if (Array.isArray(storedWishlist)) setWishlistIds(storedWishlist.filter((id) => allProducts.some((item) => item.id === id)));
      if (storedCart && typeof storedCart === "object" && !Array.isArray(storedCart)) setCartItems(storedCart);
    } catch { /* Ignore malformed demo storage and keep an empty bag. */ }
    }, 0);
    const onWishlistChange = (event) => {
      const { productId, saved } = event.detail || {};
      if (!productId) return;
      setWishlistIds((current) => {
        const next = saved ? [...new Set([...current, productId])] : current.filter((id) => id !== productId);
        window.localStorage.setItem("gopi-wishlist", JSON.stringify(next));
        return next;
      });
    };
    window.addEventListener("gopi:wishlist-change", onWishlistChange);
    return () => { window.clearTimeout(hydrationTimer); window.removeEventListener("gopi:wishlist-change", onWishlistChange); };
  }, []);

  useEffect(() => {
    const onCartChange = (event) => {
      const { productId, count = 1 } = event.detail || {};
      if (!productId) {
        try { setCartItems(JSON.parse(window.localStorage.getItem("gopi-cart") || "{}")); } catch { setCartItems({}); }
        return;
      }
      setCartItems((current) => {
        const next = { ...current, [productId]: Math.max(0, (current[productId] || 0) + count) };
        if (next[productId] === 0) delete next[productId];
        window.localStorage.setItem("gopi-cart", JSON.stringify(next));
        return next;
      });
    };
    window.addEventListener("gopi:cart-change", onCartChange);
    return () => window.removeEventListener("gopi:cart-change", onCartChange);
  }, []);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    const closeOnOutsidePress = (event) => {
      if (!headerRef.current?.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setMobilePanel(null);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!mobileOpen && !mobilePanel) return;
    const previousRootOverflow = document.documentElement.style.overflow;
    const previousOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen, mobilePanel]);

  useEffect(() => {
    const routeTab = pathname === "/home" || pathname === "/" ? "home" : pathname.startsWith("/eyewear") || pathname.startsWith("/sunglasses") ? "shop" : "";
    const timer = window.setTimeout(() => setActiveMobileTab(routeTab), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const closeMobileDrawer = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
    if (activeMobileTab === "shop") setActiveMobileTab(pathname.startsWith("/eyewear") || pathname.startsWith("/sunglasses") ? "shop" : "");
  };
  const toggleMobileDrawer = () => {
    const nextOpen = !mobileOpen;
    setMobileOpen(nextOpen);
    setMobilePanel(null);
    setMobileExpanded(null);
    setActiveMobileTab(nextOpen ? "shop" : pathname.startsWith("/eyewear") || pathname.startsWith("/sunglasses") ? "shop" : "");
  };
  const openMobilePanel = (panel) => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setMobilePanel(panel);
    setActiveMobileTab(panel);
  };
  const closeMobilePanel = () => {
    setMobilePanel(null);
    setActiveMobileTab("");
  };
  const removeFromWishlist = (id) => {
    setWishlistIds((current) => {
      const next = current.filter((item) => item !== id);
      window.localStorage.setItem("gopi-wishlist", JSON.stringify(next));
      return next;
    });
  };
  const goToTryOn = () => {
    setActiveMobileTab("tryon");
    setMobileOpen(false);
    setMobilePanel(null);
    if (pathname === "/home" || pathname === "/") {
      document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.dispatchEvent(new CustomEvent("gopi:open-try-on"));
    } else router.push("/home#try-on");
  };

  return (
    <>
    <header ref={headerRef} className={`site-header${scrolled || pathname === "/checkout" || pathname === "/cart" ? " is-scrolled" : ""}`}>
      <Link className="brand image-brand" href="/" aria-label="Gopi Opticals home" onClick={closeMobileDrawer}>
        <Image className="brand-logo-light" src="/images/gopi_logo.png" alt="Gopi Opticals" width={537} height={292} priority />
        <Image className="brand-logo-dark" src="/images/gopi_logo.jpeg" alt="" width={225} height={225} priority />
      </Link>
      <button className={`mobile-menu-toggle${mobileOpen ? " is-open" : ""}`} type="button" aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation-drawer" onClick={toggleMobileDrawer}><span /><span /><span /></button>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => <div className={`nav-menu${openMenu === item ? " is-open" : ""}`} key={item} onMouseEnter={() => (item === "Eyeglasses" || item === "Sunglasses") && setOpenMenu(item)} onMouseLeave={() => (item === "Eyeglasses" || item === "Sunglasses") && setOpenMenu(null)}>
          {item === "Eyeglasses" ? <Link className="nav-menu-trigger" href="/eyewearglass" aria-expanded={openMenu === item} aria-controls="nav-mega-menu" onFocus={() => setOpenMenu(item)}>{item}<span className="nav-chevron" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1.5v7M2.7 5.8 6 9.1l3.3-3.3" /></svg></span></Link> : item === "Sunglasses" ? <Link className="nav-menu-trigger" href="/sunglasses" aria-expanded={openMenu === item} aria-controls="sunglasses-mega-menu" onFocus={() => setOpenMenu(item)} onClick={() => setOpenMenu(null)}>{item}<span className="nav-chevron" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M6 1.5v7M2.7 5.8 6 9.1l3.3-3.3" /></svg></span></Link> : <button className="nav-menu-trigger" type="button" onClick={() => { setOpenMenu(null); window.location.hash = "collections"; }}>{item}</button>}
          {item === "Eyeglasses" && openMenu === item && <div className="nav-mega-menu" id="nav-mega-menu">
            <div className="mega-panel">
              <div className="mega-tabs" role="tablist" aria-label="Explore eyeglasses" style={{ "--active-tab": activeMenuSection }}><span className="mega-tab-indicator" aria-hidden="true" />{menuSections.map((section, index) => <button key={section} type="button" role="tab" aria-selected={activeMenuSection === index} className={`mega-tab${activeMenuSection === index ? " active" : ""}`} onMouseEnter={() => setActiveMenuSection(index)} onFocus={() => setActiveMenuSection(index)} onClick={() => { setActiveMenuSection(index); setActiveMenuCard(0); }}>{section}</button>)}</div>
              <div className="mega-panel-cards" style={{ "--card-track-1": activeMenuCard === 0 ? "2fr" : "1fr", "--card-track-2": activeMenuCard === 1 ? "2fr" : "1fr", "--card-track-3": activeMenuCard === 2 ? "2fr" : "1fr" }}>{menuCards.map((card, index) => <a className={`mega-card mega-card-${index + 1}${activeMenuCard === index ? " selected" : ""}`} href={card.href} key={card.title} style={{ "--card-index": index }} aria-current={activeMenuCard === index ? "true" : undefined} onClick={(event) => { event.preventDefault(); setActiveMenuCard(index); }}><span className="mega-card-image"><Image key={`${activeMenuSection}-${index}`} className="mega-photo" src={menuImageSets[activeMenuSection][index]} alt="" fill sizes="(max-width: 760px) 42vw, 40vw" /></span><span className="mega-card-overlay"><strong>{activeMenuSection === 1 ? card.title : activeMenuSection === 2 ? ["Round", "Cat-eye", "Rectangle"][index] : activeMenuSection === 3 ? ["New arrivals", "Best sellers", "Our edit"][index] : activeMenuSection === 4 ? ["Single vision", "Progressive", "Blue light"][index] : ["Find your fit", "Discover styles", "Face shape guide"][index]}</strong><i aria-hidden="true">↗</i></span></a>)}</div>
              <div className="mega-shapes" aria-label="Popular frame shapes">{["Round", "Square", "Rectangle", "Aviator", "Cat eye"].map((shape) => <a href="#collections" key={shape} onClick={() => setOpenMenu(null)}><span className={`shape-icon shape-${shape.toLowerCase().replace(" ", "-")}`} aria-hidden="true"><i /><i /></span>{shape}</a>)}</div>
              <Link className="mega-catalog-link" href="/eyewearglass" onClick={() => setOpenMenu(null)}>Explore the full eyewear collection <span aria-hidden="true">↗</span></Link>
            </div>
            <button className="mega-close" type="button" aria-label="Close menu" onClick={() => setOpenMenu(null)}>×</button>
          </div>}
          {item === "Sunglasses" && openMenu === item && <div className="sunglasses-mega-menu" id="sunglasses-mega-menu">
            <div className="sunglasses-editorial" data-shape={activeSunglassShape}>
              <div className="sunglasses-audience" aria-label="Shop sunglasses by audience">{sunglassAudience.map((audience) => <button key={audience} type="button" className={activeSunglassAudience === audience ? "active" : ""} onMouseEnter={() => setActiveSunglassAudience(audience)} onFocus={() => setActiveSunglassAudience(audience)} onClick={() => setActiveSunglassAudience(audience)}>{audience}</button>)}</div>
              <div className="sunglasses-portraits">{sunglassPortraitSets[activeSunglassAudience].slice(0, 2).map((photoRef, index) => { const [photoId, extension = "jpeg"] = photoRef.split("."); return <Link className={`sunglass-orbit sunglass-orbit-${index + 1}`} href="/sunglasses" key={`${activeSunglassAudience}-${photoRef}`} onClick={() => setOpenMenu(null)}><Image src={`https://images.pexels.com/photos/${photoId}/pexels-photo-${photoId}.${extension}?auto=compress&cs=tinysrgb&w=1200`} alt={`${activeSunglassAudience} sunglasses style ${index + 1}`} fill sizes="(max-width: 760px) 46vw, 25vw" /></Link>; })}</div>
              <div className="sunglasses-shape-links">{["Round", "Square", "Rectangle", "Aviator", "Cat eye", "Geometric"].map((shape) => <Link key={shape} href="/sunglasses" className={activeSunglassShape === shape ? "active" : ""} onMouseEnter={() => setActiveSunglassShape(shape)} onFocus={() => setActiveSunglassShape(shape)} onClick={() => setOpenMenu(null)}>{shape}<span aria-hidden="true">↗</span></Link>)}</div>
              <Link className="sunglasses-shop-link" href="/sunglasses" onClick={() => setOpenMenu(null)}>Explore the sunglasses collection <span aria-hidden="true">↗</span></Link>
            </div>
          </div>}
        </div>)}
      </nav>
      <form className="search" role="search" action="/">
        <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg></button>
        <input aria-label="Search" placeholder="Search frames, styles..." />
      </form>
      <div className="header-actions">
        <Link href="/account" aria-label="Account"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.6-4 3-6 7.5-6s6.9 2 7.5 6"/></svg><small>Account</small></Link>
        <a href="#wishlist" className={wishlistFilled ? "wishlist-filled" : ""} aria-label="Wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z"/></svg><small>Wishlist</small></a>
          <Link href="/cart" className={cartCount ? "cart-has-items" : ""} aria-label="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><small>Cart</small>{cartCount > 0 && <span className="cart-count-badge" aria-label={`${cartCount} items in bag`}>{cartCount}</span>}</Link>
      </div>
    </header>
    {mobileOpen && <div className="mobile-drawer-layer">
      <button className="mobile-drawer-backdrop" type="button" aria-label="Close navigation menu" onClick={closeMobileDrawer} />
      <nav className="mobile-drawer" id="mobile-navigation-drawer" aria-label="Shop categories" data-lenis-prevent>
        <div className="mobile-sheet-grip" aria-hidden="true"><span /></div>
        <div className="mobile-drawer-heading"><div><span>SHOP GOPI</span><small>Choose a collection.</small></div><button type="button" aria-label="Close navigation menu" onClick={closeMobileDrawer}>×</button></div>
        <div className="mobile-drawer-categories">{mobileCategories.map((category) => <section className={`mobile-drawer-category${mobileExpanded === category.title ? " expanded" : ""}`} key={category.title}><div className="mobile-category-row"><Link href={category.href} onClick={closeMobileDrawer}>{category.title}</Link>{category.items.length > 0 ? <button type="button" aria-label={`${mobileExpanded === category.title ? "Hide" : "Show"} ${category.title} subcategories`} aria-expanded={mobileExpanded === category.title} onClick={() => setMobileExpanded((open) => open === category.title ? null : category.title)}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" /></svg></button> : <Link className="mobile-category-arrow" href={category.href} aria-label={`Browse ${category.title}`} onClick={closeMobileDrawer}>›</Link>}</div>{mobileExpanded === category.title && <div className="mobile-category-submenu">{category.items.map((item, index) => <Link className={item.shape ? "shape-link" : ""} key={`${item.label}-${index}`} href={item.href} onClick={closeMobileDrawer}>{item.label}<span aria-hidden="true">↗</span></Link>)}</div>}</section>)}</div>
      </nav>
    </div>}
    {mobilePanel && <div className="mobile-action-layer"><button className="mobile-action-backdrop" type="button" aria-label="Close panel" onClick={closeMobilePanel} /><section className="mobile-action-panel" role="dialog" aria-modal="true" aria-labelledby="mobile-action-title" data-lenis-prevent><header><div><p>GOPI OPTICALS</p><h2 id="mobile-action-title">{mobilePanel === "search" ? "Find your frame." : mobilePanel === "wishlist" ? "Saved for later." : mobilePanel === "cart" ? "Your cart." : mobilePanel === "more" ? "More to explore." : "Your account."}</h2></div><button type="button" aria-label="Close panel" onClick={closeMobilePanel}>×</button></header>
      {mobilePanel === "more" && <div className="mobile-action-content"><div className="mobile-more-links"><button type="button" onClick={() => setMobilePanel("search")}><span><small>01</small>Search frames</span><b>⌕</b></button><button type="button" onClick={() => setMobilePanel("account")}><span><small>02</small>Your account</span><b>↗</b></button><button type="button" onClick={goToTryOn}><span><small>03</small>Virtual try on</span><b>↗</b></button></div></div>}
      {mobilePanel === "search" && <div className="mobile-action-content"><label className="mobile-search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5" /></svg><input value={mobileSearch} onChange={(event) => setMobileSearch(event.target.value)} autoFocus placeholder="Try round, black, Coastline..." aria-label="Search frames" /><button type="button" aria-label="Clear search" onClick={() => setMobileSearch("")}>×</button></label>{mobileSearch.trim() ? <div className="mobile-action-results">{searchResults.length ? searchResults.map((product) => <Link href={productHref(product)} className="mobile-action-product" key={product.id} onClick={closeMobilePanel}><Image src={productImage(product)} alt="" width={56} height={56} /><span><small>{product.category || "Sunglasses"} / {product.shape}</small><strong>{product.name}</strong></span><b>{formatPrice(product.price)}</b></Link>) : <p className="mobile-action-empty">No frames match that search. Try a shape or color.</p>}</div> : <div className="mobile-search-suggestions"><span>POPULAR RIGHT NOW</span><button type="button" onClick={() => setMobileSearch("Round")}>Round</button><button type="button" onClick={() => setMobileSearch("Black")}>Black</button><button type="button" onClick={() => setMobileSearch("Cat eye")}>Cat eye</button></div>}</div>}
      {mobilePanel === "account" && <div className="mobile-action-content"><div className="mobile-account-welcome"><span>YOUR GOPI ACCOUNT</span><h3>Welcome to Gopi.</h3><p>Sign in or create an account to keep your details and saved frames together.</p></div><div className="mobile-account-links"><Link href="/account" onClick={closeMobilePanel}>Go to account <b>↗</b></Link><button type="button" onClick={() => { setMobilePanel("wishlist"); setActiveMobileTab("wishlist"); }}>Open wishlist <span>{savedProducts.length}</span></button><button type="button" onClick={() => { setMobilePanel("cart"); setActiveMobileTab("cart"); }}>View your bag <span>{cartCount}</span></button><Link href="/eyewearglass" onClick={closeMobilePanel}>Explore eyewear <b>↗</b></Link><Link href="/sunglasses" onClick={closeMobilePanel}>Explore sunglasses <b>↗</b></Link></div></div>}
      {mobilePanel === "wishlist" && <div className="mobile-action-content">{savedProducts.length ? <div className="mobile-action-results">{savedProducts.map((product) => <div className="mobile-action-product" key={product.id}><Link href={productHref(product)} onClick={closeMobilePanel}><Image src={productImage(product)} alt="" width={56} height={56} /><span><small>{product.category || "Sunglasses"} / {product.shape}</small><strong>{product.name}</strong></span><b>{formatPrice(product.price)}</b></Link><button type="button" aria-label={`Remove ${product.name} from wishlist`} onClick={() => removeFromWishlist(product.id)}>×</button></div>)}</div> : <div className="mobile-action-empty"><span className="mobile-empty-heart">♡</span><h3>No saved frames yet</h3><p>Tap the heart on a frame to keep it here.</p><Link href="/eyewearglass" onClick={closeMobilePanel}>Find a frame <b>↗</b></Link></div>}</div>}
      {mobilePanel === "cart" && <div className="mobile-action-content">{bagProducts.length ? <><div className="mobile-action-results">{bagProducts.map(({ product, quantity }) => <div className="mobile-action-product" key={product.id}><Link href={productHref(product)} onClick={closeMobilePanel}><Image src={productImage(product)} alt="" width={56} height={56} /><span><small>{product.category || "Sunglasses"} / {product.shape}</small><strong>{product.name}</strong><i>{formatPrice(product.price)} each</i></span></Link><div className="mobile-quantity-control"><button type="button" aria-label={`Remove one ${product.name}`} onClick={() => changeQuantity(product.id, -1)}>−</button><b>{quantity}</b><button type="button" aria-label={`Add one ${product.name}`} onClick={() => changeQuantity(product.id, 1)}>+</button></div></div>)}</div><div className="mobile-bag-total"><span>Frame subtotal</span><strong>{formatPrice(bagTotal)}</strong></div><Link className="mobile-panel-cta" href="/cart" onClick={closeMobilePanel}>View cart <b>↗</b></Link><Link className="mobile-continue-shopping" href="/eyewearglass" onClick={closeMobilePanel}>Continue shopping</Link></> : <div className="mobile-action-empty"><span className="mobile-empty-bag">⌑</span><h3>Your bag is waiting</h3><p>Add a frame and it will show up here.</p><Link href="/eyewearglass" onClick={closeMobilePanel}>Explore frames <b>↗</b></Link></div>}</div>}
    </section></div>}
    {pathname !== "/checkout" && <nav className="mobile-tab-bar" aria-label="Quick actions">
      <Link href="/home" className={activeMobileTab === "home" ? "active" : ""} aria-current={activeMobileTab === "home" ? "page" : undefined} onClick={() => { setMobileOpen(false); setMobilePanel(null); }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" /></svg><span>Home</span></Link>
      <button type="button" className={activeMobileTab === "shop" ? "active" : ""} aria-expanded={mobileOpen} aria-controls="mobile-navigation-drawer" onClick={toggleMobileDrawer}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 10.5h3l1.2 5a3 3 0 0 0 2.9 2.3h2.1v-6.2H8.4a2.5 2.5 0 0 0-2.3 1.5M22 10.5h-3l-1.2 5a3 3 0 0 1-2.9 2.3h-2.1v-6.2h2.8a2.5 2.5 0 0 1 2.3 1.5M11.2 11.6h1.6" /></svg><span>Shop</span></button>
      <button type="button" className={`mobile-wishlist-tab${wishlistFilled ? " wishlist-filled" : ""}${activeMobileTab === "wishlist" ? " active" : ""}`} aria-expanded={mobilePanel === "wishlist"} onClick={() => openMobilePanel("wishlist")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z" /></svg><span>Wishlist</span>{wishlistIds.length > 0 && <b className="mobile-wishlist-count">{wishlistIds.length}</b>}</button>
      <button type="button" className={`mobile-cart-tab${cartCount ? " cart-has-items" : ""}${activeMobileTab === "cart" ? " active" : ""}`} aria-expanded={mobilePanel === "cart"} onClick={() => openMobilePanel("cart")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1" /></svg>{cartCount > 0 && <b className="mobile-cart-count">{cartCount}</b>}<span>Cart</span></button>
      <button type="button" className={activeMobileTab === "more" ? "active" : ""} aria-expanded={mobilePanel === "more"} onClick={() => openMobilePanel("more")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/></svg><span>More</span></button>
    </nav>}
    </>
  );
}
