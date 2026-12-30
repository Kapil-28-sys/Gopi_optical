"use client";

import { useSyncExternalStore } from "react";
import { eyewearProducts } from "../eyewear/products";
import { sunglassesImage, sunglassesProducts } from "../sunglasses/products";

const catalog = [...eyewearProducts, ...sunglassesProducts];
const cartKey = "gopi-cart";
const lensKey = "gopi-cart-lens-details";

export const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

function read(key) {
  try {
    return window.localStorage.getItem(key) || "{}";
  } catch {
    return "{}";
  }
}

function parse(value) {
  try {
    const data = JSON.parse(value);
    return data && typeof data === "object" && !Array.isArray(data) ? data : {};
  } catch {
    return {};
  }
}

function subscribe(refresh) {
  window.addEventListener("gopi:cart-change", refresh);
  window.addEventListener("storage", refresh);
  return () => {
    window.removeEventListener("gopi:cart-change", refresh);
    window.removeEventListener("storage", refresh);
  };
}

// Keep snapshots as stable strings until React detects a storage change.
const getCart = () => read(cartKey);
const getLenses = () => read(lensKey);
const serverSnapshot = () => null;

export function useCart() {
  const rawCart = useSyncExternalStore(subscribe, getCart, serverSnapshot);
  const rawLenses = useSyncExternalStore(subscribe, getLenses, serverSnapshot);
  const lenses = parse(rawLenses);
  const items = [];
  let itemCount = 0;
  let frameTotal = 0;
  let lensTotal = 0;

  for (const [id, count] of Object.entries(parse(rawCart))) {
    const product = catalog.find((item) => item.id === id);
    const quantity = Number(count);
    if (!product || !Number.isSafeInteger(quantity) || quantity < 1) continue;
    const lens = lenses[id];
    const lensPrice = Number(lens?.lensPrice) || 0;
    const image = product.category === "Eyeglasses"
      ? `https://images.pexels.com/photos/${product.image}/pexels-photo-${product.image}.jpeg?auto=compress&cs=tinysrgb&w=700`
      : sunglassesImage(product, 700);
    items.push({ product, image, lens, quantity, subtotal: (product.price + lensPrice) * quantity });
    itemCount += quantity;
    frameTotal += product.price * quantity;
    lensTotal += lensPrice * quantity;
  }

  return { ready: rawCart !== null, items, itemCount, frameTotal, lensTotal, payable: frameTotal + lensTotal };
}

function saveCart(cart, lenses) {
  window.localStorage.setItem(cartKey, JSON.stringify(cart));
  window.localStorage.setItem(lensKey, JSON.stringify(lenses));
  window.dispatchEvent(new CustomEvent("gopi:cart-change", { detail: {} }));
}

export function changeQuantity(id, amount) {
  const cart = parse(getCart());
  const lenses = parse(getLenses());
  cart[id] = (Number(cart[id]) || 0) + amount;
  if (cart[id] <= 0) {
    delete cart[id];
    delete lenses[id];
  }
  saveCart(cart, lenses);
}

export function clearCart() {
  saveCart({}, {});
}
