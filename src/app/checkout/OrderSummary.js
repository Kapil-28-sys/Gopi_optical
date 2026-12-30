import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { formatPrice } from "../cart/useCart";
import Icon from "./Icon";
import styles from "./checkout.module.css";

function Thumbnail({ image }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={styles.thumbnail}>
      {!failed && <Image src={image} alt="" fill sizes="90px" onError={() => setFailed(true)} />}
    </div>
  );
}

export default function OrderSummary({ cart, reviewing }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const { items, itemCount, frameTotal, lensTotal, payable } = cart;

  return (
    <aside className={styles.summary} aria-label="Order summary">
      <section className={styles.card}>
        {!reviewing && (
          <button type="button" className={styles.toggle} aria-controls={detailsId}
            aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            <span>Order summary ({itemCount}) <Icon name="chevron" size={15} /></span>
            <strong>{formatPrice(payable)}</strong>
          </button>
        )}
        <div id={detailsId} className={styles.details} data-open={expanded || reviewing}>
          <div className={styles.summaryHeading}>
            <h2>Order summary</h2>
            <Link className={styles.edit} href="/cart">Edit cart</Link>
          </div>
          <ul className={styles.items}>
            {items.map(({ product, image, quantity, lens, subtotal }) => (
              <li key={product.id}>
                <Thumbnail image={image} />
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.color} · Qty {quantity}</p>
                  {lens && <p>{lens.lensName}{lens.frameSize && ` · ${lens.frameSize}`}</p>}
                  {reviewing && (lens?.rightPower || lens?.leftPower) && (
                    <p>R {lens.rightPower || "—"} / L {lens.leftPower || "—"}</p>
                  )}
                </div>
                <strong>{formatPrice(subtotal)}</strong>
              </li>
            ))}
          </ul>
          <dl className={styles.totals}>
            <div><dt>Frames ({itemCount})</dt><dd>{formatPrice(frameTotal)}</dd></div>
            <div><dt>Lenses</dt><dd>{lensTotal ? formatPrice(lensTotal) : "Included"}</dd></div>
            <div><dt>Delivery</dt><dd className={styles.free}>Free</dd></div>
            <div className={styles.total}>
              <dt>Total <small>Inclusive of taxes</small></dt>
              <dd>{formatPrice(payable)}</dd>
            </div>
          </dl>
        </div>
      </section>
      <ul className={styles.benefits}>
        <li><Icon name="truck" size={23} />Free delivery</li>
        <li><Icon name="exchange" size={22} />14-day exchange</li>
        <li><Icon name="warranty" size={23} />1-year warranty</li>
      </ul>
    </aside>
  );
}
