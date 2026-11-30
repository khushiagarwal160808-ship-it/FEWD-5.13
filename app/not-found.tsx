import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">

      <h1>404</h1>

      <h2>Product Not Found!</h2>

      <p>
        Sorry, the product you are looking for does not exist.
      </p>

      <Link href="/" className="continue-button">
        Back to Homepage
      </Link>

    </main>
  );
}