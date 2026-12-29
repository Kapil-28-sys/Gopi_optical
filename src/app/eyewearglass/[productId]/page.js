import { Suspense } from "react";
import { notFound } from "next/navigation";
import EyewearProductDetail from "./EyewearProductDetail";
import { eyewearProducts } from "../../eyewear/products";

export function generateStaticParams() {
  return eyewearProducts.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }) {
  const { productId } = await params;
  const product = eyewearProducts.find((item) => item.id.toLowerCase() === productId.toLowerCase());
  return {
    title: product ? `${product.name} | Gopi Opticals` : "Eyewear frame | Gopi Opticals",
    description: product?.description || "Explore optical frames from Gopi Opticals.",
  };
}

function ProductDetails({ params }) {
  return params.then(({ productId }) => {
    const product = eyewearProducts.find((item) => item.id.toLowerCase() === productId.toLowerCase());
    if (!product) notFound();
    return <EyewearProductDetail product={product} />;
  });
}

export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<main className="eyewear-detail-page" aria-busy="true" />}>
      <ProductDetails params={params} />
    </Suspense>
  );
}
