import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-link">
      <div className="product-card">

        <div className="product-image-container">
          <img
            src={product.image}
            alt={product.name}
            className="product-image"
          />
        </div>

        <div className="product-info">
          <p className="product-category">{product.category}</p>

          <h2>{product.name}</h2>

          <p className="product-description">
            {product.description}
          </p>

          <div className="product-bottom">
            <span className="product-price">
              ₹{product.price.toLocaleString("en-IN")}
            </span>

            <span className="product-rating">
              ⭐ {product.rating}
            </span>
          </div>

          <span className={product.inStock ? "stock available" : "stock unavailable"}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

      </div>
    </Link>
  );
}