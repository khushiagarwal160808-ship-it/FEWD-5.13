import { products } from "./data/products";
import ProductCard from "./components/ProductCard";

export default function Home() {
  return (
    <main className="container">

      <section className="hero">
        <p className="hero-label">WELCOME TO SHIPYARD</p>

        <h1>
          Discover Products
          <br />
          Made for You.
        </h1>

        <p>
          Explore our collection of carefully selected products
          designed to make everyday life better.
        </p>
      </section>

      <section className="catalog">

        <div className="section-heading">
          <div>
            <p className="hero-label">OUR COLLECTION</p>
            <h2>Featured Products</h2>
          </div>

          <span>{products.length} Products</span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </section>

    </main>
  );
}