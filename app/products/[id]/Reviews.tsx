// app/products/[id]/Reviews.tsx
"use client";

import { useState } from "react";

interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
}

const REVIEWS_BY_PRODUCT: ReviewItem[] = [
  {
    id: "1",
    author: "Rohan K.",
    rating: 5,
    comment: "Great everyday feel and reliable build quality.",
  },
  {
    id: "2",
    author: "Neha S.",
    rating: 4,
    comment: "Lightweight, practical, and easy to pack for travel.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  const [minStars, setMinStars] = useState<number>(0);
  const filtered = REVIEWS_BY_PRODUCT.filter((r) => r.rating >= minStars);

  return (
    <section aria-label="Customer reviews" className="reviews-section">
      <h3>Customer Reviews — {productName}</h3>
      <div>
        <button type="button" onClick={() => setMinStars(0)}>
          All ({REVIEWS_BY_PRODUCT.length})
        </button>
        <button type="button" onClick={() => setMinStars(5)}>
          5★ Only
        </button>
      </div>
      <ul>
        {filtered.map((review) => (
          <li key={review.id}>
            <strong>{review.author}</strong> ({review.rating}/5): {review.comment}
          </li>
        ))}
      </ul>
    </section>
  );
}