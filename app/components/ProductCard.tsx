import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art">
        <Image
          src={product.image}
          alt={product.name}
          width={300}
          height={200}
          sizes="(max-width: 500px) 100vw, 50px"
          className="card-img"
        />
      </div>
      <div className="card-body">
        <h2 className="card-name">{product.name}</h2>
        <p className="card-description">{product.description}</p>
        <span className="card-price">₹{product.price}</span>
      </div>
    </Link>
  );
}