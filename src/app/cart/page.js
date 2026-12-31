"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { changeQuantity, formatPrice, useCart } from "./useCart";

export default function CartPage() {
  const router = useRouter();
  const { ready, items, itemCount, frameTotal, lensTotal, payable } = useCart();

  if (!ready) return <main className="cart-page" aria-busy="true" />;

  return (
    <main className="cart-page">
      <section className="cart-heading"><p className="cart-eyebrow">GOPI OPTICALS / YOUR SELECTION</p><h1>Your cart<span>.</span></h1><p>{itemCount ? `${itemCount} ${itemCount === 1 ? "item" : "items"} selected for a clearer day.` : "A good frame is waiting to be chosen."}</p></section>
      {items.length ? <div className="cart-layout">
        <section className="cart-items" aria-label="Items in your cart">
          {items.map(({ product, image, quantity, lens, subtotal }) => {
            const isSun = product.id.startsWith("SUN-");
            return <article className="cart-item" key={product.id}>
              <div className="cart-item-image"><Image src={image} alt={product.name} fill sizes="(max-width: 760px) 36vw, 220px" /></div>
              <div className="cart-item-content">
                <div className="cart-item-top"><div><p className="cart-item-brand">{product.brand || "Gopi Opticals"}</p><h2>{product.name}</h2><p className="cart-item-description">{product.color} Â· {product.shape} frame</p></div><strong className="cart-item-price">{formatPrice(subtotal)}</strong></div>
                {lens && <div className="cart-lens-detail"><span className="cart-lens-dot" /><div><strong>{lens.lensName}</strong><small>{lens.powerType}{lens.frameSize ? ` Â· ${lens.frameSize} fit` : ""}</small>{(lens.rightPower || lens.leftPower) && <small>R {lens.rightPower || "â€”"} / L {lens.leftPower || "â€”"}</small>}</div><b>{lens.lensPrice ? `+${formatPrice(lens.lensPrice)}` : "Included"}</b></div>}
                <div className="cart-item-bottom"><div className="cart-quantity" aria-label={`Quantity ${quantity}`}><button type="button" aria-label="Decrease quantity" onClick={() => changeQuantity(product.id, -1)}>âˆ’</button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => changeQuantity(product.id, 1)}>+</button></div><button className="cart-remove" type="button" onClick={() => changeQuantity(product.id, -quantity)}>Remove</button><Link href={isSun ? "/sunglasses" : `/eyewear/${product.id}`}>Edit selection</Link></div>
              </div>
            </article>;
          })}
        </section>
        <aside className="cart-summary"><div className="cart-summary-heading"><h2>Bill details</h2><span>Secure checkout</span></div><div className="cart-summary-card"><div><span>Frame total</span><b>{formatPrice(frameTotal)}</b></div><div><span>Lens total</span><b>{lensTotal ? formatPrice(lensTotal) : "Included"}</b></div><div><span>Delivery</span><b className="cart-free">Complimentary</b></div><div className="cart-summary-total"><span>Total payable</span><b>{formatPrice(payable)}</b></div><p className="cart-summary-note">Final lens fitting and prescription details can be confirmed with our team.</p><button type="button" onClick={() => router.push("/checkout")}>Proceed to checkout <span>â†’</span></button></div><div className="cart-assurance"><span>â—‡</span><p><strong>A little more peace of mind</strong><small>Easy returns Â· 14 day exchange Â· 365 day warranty</small></p></div></aside>
      </div> : <section className="cart-empty"><div className="cart-empty-mark">â—¯</div><h2>Your cart is taking a breather.</h2><p>Find a frame you love, then choose the lenses that feel right.</p><Link href="/eyewear">Explore eyeglasses <span>â†’</span></Link></section>}
    </main>
  );
}
