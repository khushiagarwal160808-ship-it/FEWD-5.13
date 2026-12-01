// app/products/[id]/page.tsx
import dynamic from "next/dynamic";
import type { Metadata } from "next";
import { getProduct } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p>Loading reviews...</p>,
});

type ProductPageProps = {
  params: { id: string };
};

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = getProduct(params.id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "The requested product could not be found in ShipYard.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProduct(params.id);

  if (!product) {
    return <main>Product not found.</main>;
  }

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.tagline}</p>
      <p>${product.price}</p>
      <Reviews productName={product.name} />
    </main>
  );
}