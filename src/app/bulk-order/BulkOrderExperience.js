"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const cartKey = "gopi-bulk-cart";
const readJson = (key, fallback) => {
  try { return JSON.parse(window.localStorage.getItem(key) || "null") || fallback; } catch { return fallback; }
};

export default function BulkOrderExperience() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [account, setAccount] = useState(null);
  const [contact, setContact] = useState({ name: "", email: "", phone: "", organization: "", message: "" });
  const [status, setStatus] = useState("");

  useEffect(() => {
    const storedItems = readJson(cartKey, {});
    setItems(Object.entries(storedItems).map(([key, item]) => ({ ...item, key, quantity: Math.max(1, Number(item.quantity) || 1) })));
    const storedAccount = readJson("gopi-account", null);
    setAccount(storedAccount);
    if (storedAccount) setContact((current) => ({ ...current, name: storedAccount.name || "", email: storedAccount.email || "", phone: storedAccount.phone || "" }));
  }, []);

  function saveItems(nextItems) {
    setItems(nextItems);
    window.localStorage.setItem(cartKey, JSON.stringify(Object.fromEntries(nextItems.map(({ key, ...item }) => [key, item]))));
  }

  function updateQuantity(key, value) {
    const quantity = value === "" ? "" : Math.max(1, Number(value) || 1);
    saveItems(items.map((item) => item.key === key ? { ...item, quantity } : item));
  }

  function removeItem(key) {
    saveItems(items.filter((item) => item.key !== key));
  }

  function startSignIn() {
    router.push("/account?returnTo=%2Fbulk-order");
  }

  function submit(event) {
    event.preventDefault();
    if (!account) return startSignIn();
    if (!items.length) return setStatus("Add at least one product to your inquiry.");
    const inquiry = {
      id: `BULK-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: { name: contact.name.trim(), email: contact.email.trim(), phone: contact.phone.trim(), organization: contact.organization.trim() },
      message: contact.message.trim(),
      items: items.map(({ id, kind, name, quantity }) => ({ id, kind, name, quantity: Math.max(1, Number(quantity) || 1) })),
    };
    const previous = readJson("gopi-bulk-inquiries", []);
    window.localStorage.setItem("gopi-bulk-inquiries", JSON.stringify([...(Array.isArray(previous) ? previous : []), inquiry]));
    if (contact.name.trim() && contact.email.trim() && contact.phone.trim()) {
      const updated = { ...account, name: contact.name.trim(), email: contact.email.trim().toLowerCase(), phone: contact.phone.trim() };
      window.localStorage.setItem("gopi-account", JSON.stringify(updated));
      setAccount(updated);
    }
    window.localStorage.removeItem(cartKey);
    setItems([]);
    setStatus(`Demo inquiry ${inquiry.id} saved on this device with your contact details and quantities.`);
  }

  return <main className="bulk-order-page">
    <div className="bulk-order-heading"><p>GOPI OPTICALS / TRADE & GROUP ORDERS</p><h1>Build your<br /><em>bulk inquiry.</em></h1><span>Choose frames and quantities. We’ll follow up with you about your selection.</span></div>
    <div className="bulk-order-layout">
      <section className="bulk-order-list" aria-label="Selected products">
        <header><h2>Selected products</h2><span>{items.length} {items.length === 1 ? "style" : "styles"}</span></header>
        {items.length ? items.map((item) => <article className="bulk-order-item" key={item.key}>
          <div className="bulk-order-image"><Image src={item.image} alt={item.name} fill sizes="120px" /></div>
          <div className="bulk-order-item-copy"><span>{item.kind === "sunglasses" ? "SUNGLASSES" : "EYEGLASSES"} / {item.id}</span><h3>{item.name}</h3><label className="bulk-order-quantity">Quantity<input type="number" min="1" step="1" inputMode="numeric" value={item.quantity} onChange={(event) => updateQuantity(item.key, event.target.value)} onBlur={() => item.quantity === "" && updateQuantity(item.key, 1)} aria-label={`Quantity for ${item.name}`} /></label></div>
          <button className="bulk-order-remove" type="button" onClick={() => removeItem(item.key)}>Remove</button>
        </article>) : <div className="bulk-order-empty"><h3>No products selected yet</h3><p>Add eyewear or sunglasses from a product page to start your inquiry.</p><div><Link href="/eyewear">Browse eyewear</Link><Link href="/sunglasses">Browse sunglasses</Link></div></div>}
        {items.length > 0 && <nav className="bulk-order-browse"><Link href="/eyewear">+ Add eyewear</Link><Link href="/sunglasses">+ Add sunglasses</Link></nav>}
      </section>
      <section className="bulk-order-contact">
        <p className="bulk-order-kicker">CONTACT DETAILS</p><h2>Where should we reach you?</h2>
        {!account ? <div className="bulk-order-login"><p>Sign in before sending your inquiry. Your name, email, and phone number will be included.</p><button type="button" onClick={startSignIn}>Sign in to continue <span>↗</span></button><small>You’ll return here after signing in.</small></div> : <form onSubmit={submit}>
          <label>Full name<input required autoComplete="name" value={contact.name} onChange={(event) => setContact({ ...contact, name: event.target.value })} /></label>
          <label>Email address<input required type="email" autoComplete="email" value={contact.email} onChange={(event) => setContact({ ...contact, email: event.target.value })} /></label>
          <label>Phone number<input required type="tel" autoComplete="tel" value={contact.phone} onChange={(event) => setContact({ ...contact, phone: event.target.value })} /></label>
          <label>Organization <span>(optional)</span><input autoComplete="organization" value={contact.organization} onChange={(event) => setContact({ ...contact, organization: event.target.value })} /></label>
          <label>Notes <span>(optional)</span><textarea rows="3" value={contact.message} onChange={(event) => setContact({ ...contact, message: event.target.value })} placeholder="Tell us about sizes, colors, or timing." /></label>
          <button className="bulk-order-submit" type="submit" disabled={!items.length}>Send inquiry <span>↗</span></button>
        </form>}
        {status && <p className="bulk-order-status" role="status">{status}</p>}
        <small className="bulk-order-note">Product names and quantities are included. Prices are not shown in this inquiry.</small>
      </section>
    </div>
  </main>;
}
