import { getProduct, products } from "../../data/products";
import { notFound } from "next/navigation";
import Link from "next/link";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetails({
  params,
}: ProductPageProps) {

  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-container">

      <Link href="/" className="back-link">
        ← Back to Products
      </Link>

      <div className="detail-card">

        <div className="detail-image-container">
          <img
            src={product.image}
            alt={product.name}
            className="detail-image"
          />
        </div>

        <div className="detail-info">

          <p className="product-category">
            {product.category}
          </p>

          <h1>{product.name}</h1>

          <p className="detail-rating">
            ⭐ {product.rating} / 5
          </p>

          <h2 className="detail-price">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          <p className="detail-description">
            {product.description}
          </p>

          <p className={product.inStock ? "stock available" : "stock unavailable"}>
            {product.inStock ? "Available in Stock" : "Currently Out of Stock"}
          </p>

          <Link href="/" className="continue-button">
            Continue Shopping
          </Link>

        </div>

      </div>

    </main>
  );
}