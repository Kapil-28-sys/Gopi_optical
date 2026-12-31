"use client";

import { useRouter } from "next/navigation";

export default function BulkOrderButton({ product, kind, image }) {
  const router = useRouter();

  function addForInquiry() {
    const key = `${kind}:${product.id}`;
    let cart = {};
    try { cart = JSON.parse(window.localStorage.getItem("gopi-bulk-cart") || "{}"); } catch { cart = {}; }
    cart[key] = {
      id: product.id,
      kind,
      name: product.name,
      image,
      quantity: (Number(cart[key]?.quantity) || 0) + 1,
    };
    window.localStorage.setItem("gopi-bulk-cart", JSON.stringify(cart));
    router.push("/bulk-order");
  }

  return <button className="bulk-order-trigger" type="button" onClick={addForInquiry}>Add to bulk inquiry <span aria-hidden="true">↗</span></button>;
}
