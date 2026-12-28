"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navigation = ["Eyeglasses", "Sunglasses", "Contact Lenses"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand image-brand" href="/" aria-label="Gopi Opticals home">
        <Image src="/images/gopi_logo.jpg" alt="Gopi Opticals" width={170} height={52} priority />
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => <a href="#collections" key={item}>{item}</a>)}
      </nav>
      <form className="search" role="search" action="/">
        <button type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg></button>
        <input aria-label="Search" placeholder="Search frames, styles..." />
      </form>
      <div className="header-actions">
        <a href="#account" aria-label="Account"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c.6-4 3-6 7.5-6s6.9 2 7.5 6"/></svg><small>Account</small></a>
        <a href="#wishlist" aria-label="Wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.8c0 5-8.5 10-8.5 10s-8.5-5-8.5-10a4.4 4.4 0 0 1 8.5-1.5 4.4 4.4 0 0 1 8.5 1.5Z"/></svg><small>Wishlist</small></a>
        <a href="#cart" aria-label="Cart"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><small>Cart</small></a>
      </div>
    </header>
  );
}
