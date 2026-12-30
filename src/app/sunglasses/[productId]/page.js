import { Suspense } from "react";
import { notFound } from "next/navigation";
import SunglassesProductDetail from "./SunglassesProductDetail";
import { sunglassesProducts } from "../products";

export function generateStaticParams() {
  return sunglassesProducts.map(({ id }) => ({ productId: id }));
}

export async function generateMetadata({ params }) {
  const { productId } = await params;
  const product = sunglassesProducts.find((item) => item.id.toLowerCase() === productId.toLowerCase());
  return { title: product ? `${product.name} Sunglasses | Gopi Opticals` : "Sunglasses | Gopi Opticals", description: product?.description || "Explore the Gopi Opticals sunglasses collection." };
}

export default async function SunglassesProductPage({ params }) {
  const { productId } = await params;
  const product = sunglassesProducts.find((item) => item.id.toLowerCase() === productId.toLowerCase());
  if (!product) notFound();
  return <Suspense fallback={<main className="sun-product-loading" aria-busy="true" />}><SunglassesProductDetail product={product} /></Suspense>;
}
