"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { eyewearProducts } from "../eyewear/products";
import { sunglassesProducts, sunglassesImage } from "../sunglasses/products";

const key = "gopi-account";

export default function AccountExperience() {
  const [account, setAccount] = useState(null);
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [editOpen, setEditOpen] = useState(false);
  const [editPhoto, setEditPhoto] = useState("");
  const [editValues, setEditValues] = useState({ name: "", email: "", phone: "", address: "", city: "", state: "", postalCode: "" });

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      try {
        setAccount(JSON.parse(window.localStorage.getItem(key) || "null"));
        const saved = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]");
        setWishlist(Array.isArray(saved) ? saved : []);
        setLastOrder(JSON.parse(window.localStorage.getItem("gopi-last-demo-order") || "null"));
        setCartCount(Object.values(JSON.parse(window.localStorage.getItem("gopi-cart") || "{}")).reduce((sum, value) => sum + (Number(value) || 0), 0));
      } catch { setAccount(null); }
    }, 0);
    const updateWishlist = (event) => {
      const { productId, saved } = event.detail || {};
      setWishlist((current) => {
        const next = productId ? (saved ? [...new Set([...current, productId])] : current.filter((id) => id !== productId)) : current;
        if (!productId) {
          try { const stored = JSON.parse(window.localStorage.getItem("gopi-wishlist") || "[]"); return Array.isArray(stored) ? stored : []; } catch { return []; }
        }
        return next;
      });
    };
    const onStorage = (event) => {
      if (event.key !== "gopi-wishlist") return;
      try { const saved = JSON.parse(event.newValue || "[]"); setWishlist(Array.isArray(saved) ? saved : []); } catch { setWishlist([]); }
    };
    window.addEventListener("gopi:wishlist-change", updateWishlist);
    window.addEventListener("storage", onStorage);
    return () => { window.clearTimeout(hydrationTimer); window.removeEventListener("gopi:wishlist-change", updateWishlist); window.removeEventListener("storage", onStorage); };
  }, []);

  function removeSaved(id) {
    const next = wishlist.filter((savedId) => savedId !== id);
    window.localStorage.setItem("gopi-wishlist", JSON.stringify(next));
    setWishlist(next);
    window.dispatchEvent(new CustomEvent("gopi:wishlist-change", { detail: { productId: id, saved: false } }));
  }

  useEffect(() => {
    if (!account) return;
    const sections = ["overview", "orders", "saved", "details"].map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -65% 0px", threshold: [0, 0.2, 0.5] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [account]);

  useEffect(() => {
    if (!editOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") setEditOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [editOpen]);

  function submit(event) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return setError("Enter a valid email address to continue.");
    if (mode === "create" && !name.trim()) return setError("Add your name to create your account.");
    const next = { name: name.trim() || cleanEmail.split("@")[0], email: cleanEmail, joinedAt: new Date().toISOString() };
    window.localStorage.setItem(key, JSON.stringify(next));
    setAccount(next);
    setError("");
  }

  function signOut() {
    window.localStorage.removeItem(key);
    setAccount(null);
    setMode("signin");
  }

  function openEditor() {
    setEditValues({ name: account.name || "", email: account.email || "", phone: account.phone || "", address: account.address || "", city: account.city || "", state: account.state || "", postalCode: account.postalCode || "" });
    setEditPhoto(account.photo || "");
    setEditOpen(true);
  }

  function saveDetails(event) {
    event.preventDefault();
    const next = { ...account, ...editValues, photo: editPhoto, name: editValues.name.trim(), email: editValues.email.trim().toLowerCase() };
    if (!next.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email)) return;
    window.localStorage.setItem(key, JSON.stringify(next));
    setAccount(next);
    setEditOpen(false);
  }

  return <main className={`account-page${account ? " account-page-signed-in" : ""}`}>
    <div className="account-orbit account-orbit-one"/><div className="account-orbit account-orbit-two"/>
    <section className="account-card">
      <div className="account-visual"><span className="account-visual-mark">G</span><p>GOPI OPTICALS / MEMBER STUDIO</p><h1>See the<br/><em>good in</em><br/>everything.</h1><span className="account-visual-caption">A clearer point of view starts here.</span><div className="account-sun-disc"/></div>
      <div className="account-panel">
        {account ? <div className="account-dashboard account-enter">
          <aside className="account-side-nav"><span className="account-side-brand">Gopi<span>.</span></span><p>YOUR ACCOUNT</p><a className={activeSection === "overview" ? "current" : ""} aria-current={activeSection === "overview" ? "page" : undefined} href="#overview" onClick={() => setActiveSection("overview")}>Overview</a><a className={activeSection === "orders" ? "current" : ""} aria-current={activeSection === "orders" ? "page" : undefined} href="#orders" onClick={() => setActiveSection("orders")}>Orders</a><a className={activeSection === "saved" ? "current" : ""} aria-current={activeSection === "saved" ? "page" : undefined} href="#saved" onClick={() => setActiveSection("saved")}>Saved frames</a><a className={activeSection === "details" ? "current" : ""} aria-current={activeSection === "details" ? "page" : undefined} href="#details" onClick={() => setActiveSection("details")}>Personal details</a><div className="account-side-bottom"><Link href="/cart">Your bag ({cartCount})</Link><Link href="/eyewearglass">Eyeglasses</Link><Link href="/sunglasses">Sunglasses</Link><button className="account-signout" type="button" onClick={signOut}>Sign out <b>↗</b></button></div></aside>
          <div className="account-dashboard-main" id="overview">
          <section className="account-welcome"><div className="account-welcome-photo" style={account.photo ? { backgroundImage: `url(${account.photo})` } : undefined} aria-label={`${account.name}'s profile photo`} role="img"/><div><span>THE GOPI OPTICALS ACCOUNT</span><h1>Hello,<br/><em>{account.name}.</em></h1><p>Your frames, lenses and visits in one place.</p></div><Link href="/eyewearglass">Find your next frame <b>↗</b></Link></section>
          <section className="account-order-panel" id="orders"><h2>Latest order</h2>{lastOrder ? <><div className="account-order-product"><span className="account-order-glasses" aria-hidden="true">◯──◯</span><div><strong>Order {lastOrder.orderId}</strong><small>{new Date(lastOrder.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {lastOrder.payment}</small></div><b>{`₹${Number(lastOrder.total || 0).toLocaleString("en-IN")}`}</b></div><div className="account-order-steps"><span>Ordered</span><span>Preparing</span><span>Fitting</span><span>Ready</span></div><p className="account-demo-order-note">Demo order saved on this device. No store order was submitted.</p></> : <div className="account-order-empty"><span className="account-order-glasses" aria-hidden="true">◯──◯</span><p>Your first order will appear here.</p><Link href="/eyewearglass">Explore frames ↗</Link></div>}</section>
          <div className="account-dashboard-grid"><section className="account-section" id="details"><div className="account-section-heading"><h2>Your details</h2><span>PROFILE</span></div><div className="account-profile-row"><span>NAME</span><strong>{account.name}</strong></div><div className="account-profile-row"><span>EMAIL</span><strong>{account.email}</strong></div><div className="account-profile-row"><span>PHONE</span><strong>{account.phone || "Add a phone number"}</strong></div><div className="account-profile-row"><span>ADDRESS</span><strong>{[account.address, account.city, account.state, account.postalCode].filter(Boolean).join(", ") || "Add your delivery address"}</strong></div><button className="account-edit-details" type="button" onClick={openEditor}>{account.phone || account.address ? "Edit your details" : "Add your details"} <b>↗</b></button></section><section className="account-section account-home-trial"><div className="account-section-heading"><h2>Your Gopi edit</h2><span>DISCOVER</span></div><p>Find a frame that feels like it was made for you.</p><div><Link href="/eyewearglass">Shop eyeglasses ↗</Link><Link href="/sunglasses">Shop sunglasses ↗</Link></div></section></div>
          <section className="account-saved-section" id="saved"><div className="account-section-heading"><div><h2>Saved frames</h2><p>Your wishlist, gathered in one place.</p></div><span>{wishlist.length} SAVED</span></div>{wishlist.length ? <div className="account-saved-grid">{wishlist.map((id) => { const product = [...eyewearProducts, ...sunglassesProducts].find((item) => item.id === id); if (!product) return null; const image = product.category === "Eyeglasses" ? `https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.jpeg?auto=compress&cs=tinysrgb&w=700` : sunglassesImage(product, 700); return <article className="account-saved-item" key={id}><Link className="account-saved-link" href={product.category === "Eyeglasses" ? `/eyewearglass/${id}` : `/sunglasses/${id}`}><span><Image src={image} alt={product.name} fill sizes="(max-width: 700px) 80vw, 24vw" /></span><strong>{product.name}</strong><small>{product.shape} · ₹{product.price.toLocaleString("en-IN")}</small><b>View frame ↗</b></Link><button type="button" aria-label={`Remove ${product.name} from saved frames`} onClick={() => removeSaved(id)}>Remove</button></article>; })}</div> : <div className="account-saved-empty"><p>Frames you save while browsing will appear here.</p><Link href="/eyewearglass">Explore eyeglasses ↗</Link><Link href="/sunglasses">Explore sunglasses ↗</Link></div>}</section>
          </div>
        </div> : <div className="account-form-wrap account-enter">
          <span className="account-eyebrow">YOUR GOPI ACCOUNT</span><h2>{mode === "signin" ? <>A better view<br/>starts <em>with you.</em></> : <>Make room<br/>for <em>you.</em></>}</h2>
          <p className="account-copy">{mode === "signin" ? "Sign in to keep your details and favorite frames close." : "Create your account and keep your Gopi favorites in one place."}</p>
          <form className="account-form" onSubmit={submit}>
            {mode === "create" && <label>Your name<input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="How should we call you?" /></label>}
            <label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
            {error && <p className="account-error" role="alert">{error}</p>}
            <button type="submit" className="account-submit">{mode === "signin" ? "Continue to your account" : "Create account"}<span>↗</span></button>
          </form>
          <p className="account-mode-switch">{mode === "signin" ? "New to Gopi?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "signin" ? "create" : "signin"); setError(""); }}>{mode === "signin" ? "Create an account" : "Sign in"}</button></p>
          <p className="account-demo-note">Demo account · saved on this device</p>
        </div>}
      </div>
    </section>
    {editOpen && <div className="account-edit-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditOpen(false); }}><section className="account-edit-card" role="dialog" aria-modal="true" aria-labelledby="account-edit-title" data-lenis-prevent><div className="account-edit-heading"><div><span>YOUR GOPI PROFILE</span><h2 id="account-edit-title">Personal details</h2><p>Add the details you’d like to keep with your account.</p></div><button type="button" aria-label="Close profile editor" onClick={() => setEditOpen(false)}>×</button></div><form className="account-edit-form" onSubmit={saveDetails}><label className="account-photo-field">Profile photo<span className="account-photo-control"><span className="account-photo-preview" style={editPhoto ? { backgroundImage: `url(${editPhoto})` } : undefined}>{editPhoto ? "" : account.name.charAt(0).toUpperCase()}</span><span><strong>{editPhoto ? "Change photo" : "Add a photo"}</strong><small>Choose an image from this device</small></span><input type="file" accept="image/*" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (file.size > 2 * 1024 * 1024) { event.target.value = ""; return; } const reader = new FileReader(); reader.onload = () => setEditPhoto(typeof reader.result === "string" ? reader.result : ""); reader.readAsDataURL(file); }} /></span></label><label>Full name<input required autoComplete="name" value={editValues.name} onChange={(event) => setEditValues({ ...editValues, name: event.target.value })} /></label><label>Email address<input required type="email" autoComplete="email" value={editValues.email} onChange={(event) => setEditValues({ ...editValues, email: event.target.value })} /></label><label>Phone number<input type="tel" autoComplete="tel" value={editValues.phone} onChange={(event) => setEditValues({ ...editValues, phone: event.target.value })} placeholder="Optional" /></label><label className="account-edit-wide">Street address<input autoComplete="street-address" value={editValues.address} onChange={(event) => setEditValues({ ...editValues, address: event.target.value })} placeholder="House number and street" /></label><label>City<input autoComplete="address-level2" value={editValues.city} onChange={(event) => setEditValues({ ...editValues, city: event.target.value })} /></label><label>State<input autoComplete="address-level1" value={editValues.state} onChange={(event) => setEditValues({ ...editValues, state: event.target.value })} /></label><label>Postal code<input autoComplete="postal-code" inputMode="numeric" value={editValues.postalCode} onChange={(event) => setEditValues({ ...editValues, postalCode: event.target.value })} /></label><div className="account-edit-actions"><button type="button" onClick={() => setEditOpen(false)}>Cancel</button><button type="submit">Save details <span>↗</span></button></div></form></section></div>}
    <p className="account-footer-note">GOOD FRAMES. GOOD DAYS. GOPI OPTICALS.</p>
  </main>;
}
