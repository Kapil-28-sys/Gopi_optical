"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { clearCart, formatPrice, useCart } from "../cart/useCart";
import { AddressFields, ContactFields, PaymentFields, Review, deliveryAddress, payments, validateField } from "./CheckoutFields";
import Icon from "./Icon";
import OrderSummary from "./OrderSummary";
import styles from "./checkout.module.css";

const steps = [
  { label: "Contact", title: "Contact details", help: "How can we reach you about your order?", action: "Continue to delivery" },
  { label: "Delivery", title: "Delivery address", help: "Where should we send your frames?", action: "Continue to payment" },
  { label: "Payment", title: "Payment method", help: "Choose a payment option for this demo order.", action: "Review order" },
  { label: "Review", title: "Review your order", help: "Check your frames, delivery address and payment choice.", action: "Confirm demo order" },
];

const initialAddress = {
  name: "", phone: "", email: "", house: "", road: "", landmark: "", pincode: "", label: "Home",
};

function readCheckout() {
  try {
    return JSON.parse(window.localStorage.getItem("gopi-checkout-details")) || {};
  } catch {
    return {};
  }
}

function Progress({ current, goTo }) {
  return (
    <nav aria-label="Checkout progress">
      <ol className={styles.progress}>
        {steps.map(({ label }, index) => {
          const done = index < current;
          const content = (
            <>
              <span aria-hidden="true">{done ? <Icon name="check" size={16} /> : index + 1}</span>
              {label}
            </>
          );
          return (
            <li key={label} aria-current={current === index ? "step" : undefined}>
              {done
                ? <button type="button" onClick={() => goTo(index)} aria-label={`Edit ${label}`}>{content}</button>
                : <span>{content}</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function CheckoutForm({ cart, onComplete }) {
  const [saved] = useState(readCheckout);
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState(saved.contactMode === "email" || saved.contact?.includes("@") ? "email" : "phone");
  const [contacts, setContacts] = useState({ phone: "", email: "", [mode]: saved.contact || "" });
  const [address, setAddress] = useState({ ...initialAddress, ...saved.address });
  const [payment, setPayment] = useState(payments.some(({ name }) => name === saved.payment) ? saved.payment : "UPI");
  const [errors, setErrors] = useState({});
  const [guest, setGuest] = useState(false);
  const heading = useRef(null);
  const current = steps[step];

  function goTo(index) {
    setStep(index);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "instant" });
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }

  function update(name, value) {
    if (step === 0) setContacts({ ...contacts, [name]: value });
    else setAddress({ ...address, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  }

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const invalid = {};
    for (const input of form.querySelectorAll("input:not([type=radio])")) {
      const message = validateField(input.name, input.value, !input.required);
      if (message) invalid[input.name] = message;
    }
    const firstInvalid = Object.keys(invalid)[0];
    if (firstInvalid) {
      setErrors(invalid);
      form.elements.namedItem(firstInvalid).focus();
      return;
    }

    const contact = contacts[mode].trim();
    if (step === 0) {
      setGuest(false);
      setAddress({ ...address, [mode]: contact });
      goTo(1);
      return;
    }

    try {
      if (step < 3) {
        const details = { address, contact: guest ? "" : contact, contactMode: mode, payment };
        window.localStorage.setItem("gopi-checkout-details", JSON.stringify(details));
        goTo(step + 1);
      } else {
        const order = {
          orderId: `GO-${String(Date.now()).slice(-7)}`,
          address, payment, total: cart.payable, createdAt: new Date().toISOString(),
        };
        window.localStorage.setItem("gopi-last-demo-order", JSON.stringify(order));
        clearCart();
        onComplete(order);
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    } catch {
      setErrors({ form: "We couldn’t save your demo order. Check that browser storage is enabled and try again." });
    }
  }

  return (
    <div className={styles.container}>
      {step === 0
        ? <Link className={styles.back} href="/cart"><Icon name="back" size={16} /> Back to cart</Link>
        : <button className={styles.back} type="button" onClick={() => goTo(step - 1)}>
            <Icon name="back" size={16} /> Back to {steps[step - 1].label.toLowerCase()}
          </button>}
      <div className={styles.heading}>
        <h1>Checkout<span>.</span></h1>
        <Progress current={step} goTo={goTo} />
      </div>

      <div className={styles.layout}>
        <form key={step} className={`${styles.form} ${styles.card}`} onSubmit={submit} noValidate>
          <h2 tabIndex={-1} ref={heading}>{current.title}</h2>
          <p className={styles.help}>{current.help}</p>

          {step === 0 && <ContactFields mode={mode} contact={contacts[mode]} onChange={update}
            onModeChange={(method) => { setMode(method); setErrors({}); }} error={errors[mode]} />}
          {step === 1 && <AddressFields address={address} onChange={update} errors={errors} />}
          {step === 2 && <PaymentFields payment={payment} onChange={setPayment} />}
          {step === 3 && <Review address={address} payment={payment} goTo={goTo} />}

          {errors.form && <p className={styles.error} role="alert">{errors.form}</p>}
          {step >= 2 && (
            <p className={styles.hint}><Icon name="info" size={16} />
              {step === 2 ? "No payment details are needed." : "This demo saves your order on this device only. No payment or store order will be processed."}
            </p>
          )}
          <button className={styles.primary} type="submit">
            {current.action}{step === 3 && ` · ${formatPrice(cart.payable)}`} <Icon name="arrow" size={20} />
          </button>
          {step === 0 && (
            <>
              <div className={styles.or}>or</div>
              <button className={styles.secondary} type="button" onClick={() => { setGuest(true); goTo(1); }}>
                Checkout as guest
              </button>
              <p className={styles.hint}><Icon name="info" size={16} /> Demo checkout. No OTP or payment required.</p>
            </>
          )}
        </form>
        <OrderSummary cart={cart} reviewing={step === 3} />
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <section className={styles.empty}>
      <div className={styles.art} aria-hidden="true">
        <Image src="/images/contact-3d-eyeglasses.png" alt="" fill sizes="(max-width: 560px) 75vw, 360px" loading="eager" />
      </div>
      <p className={styles.kicker}>Gopi Opticals / Checkout</p>
      <h1>Your cart is empty<span>.</span></h1>
      <p className={styles.help}>Choose a pair of frames to begin checkout.</p>
      <div className={styles.links}>
        <Link className={styles.primary} href="/eyewearglass">Shop eyeglasses <Icon name="arrow" /></Link>
        <Link className={styles.secondary} href="/sunglasses">Shop sunglasses <Icon name="arrow" /></Link>
      </div>
    </section>
  );
}

function Confirmation({ order }) {
  const { orderId, address, payment, total } = order;
  return (
    <section className={styles.confirmation} role="status">
      <div className={styles.tick}><Icon name="check" size={32} /></div>
      <p className={styles.kicker}>Demo order confirmed</p>
      <h1>Thank you, {address.name}<span>.</span></h1>
      <p className={styles.help}>Order <strong>{orderId}</strong> was saved in this browser. No payment was taken or order sent to the store.</p>
      <dl className={`${styles.totals} ${styles.card}`}>
        <div><dt>Delivery address</dt><dd>{deliveryAddress(address)}</dd></div>
        <div><dt>Payment method</dt><dd>{payment}</dd></div>
        <div className={styles.total}><dt>Order total</dt><dd>{formatPrice(total)}</dd></div>
      </dl>
      <Link href="/eyewearglass" className={styles.primary}>Continue shopping <Icon name="arrow" /></Link>
    </section>
  );
}

export default function Checkout() {
  const cart = useCart();
  const [order, setOrder] = useState(null);

  // Next keeps inactive routes mounted. A new checkout should never show an old receipt.
  useLayoutEffect(() => () => setOrder(null), []);

  return (
    <main className={styles.page} aria-busy={!cart.ready}>
      {!cart.ready ? <p role="status" className="sr-only">Loading checkout…</p>
        : cart.itemCount ? <CheckoutForm cart={cart} onComplete={setOrder} />
        : order ? <Confirmation order={order} />
        : <EmptyCart />}
    </main>
  );
}
