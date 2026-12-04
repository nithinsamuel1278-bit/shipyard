// app/products/[id]/Reviews.tsx
"use client";

import { useState } from "react";

const sampleReviews = [
  { name: "Aisha", rating: 5, text: "Exactly what I hoped for. Great quality." },
  { name: "Ravi", rating: 4, text: "Solid build and good value for the price." },
  { name: "Maya", rating: 5, text: "Arrived fast and works perfectly." },
  { name: "Leo", rating: 3, text: "Good overall, but I expected a bit more." },
];

export default function Reviews({ productId }: { productId: string }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? sampleReviews : sampleReviews.slice(0, 2);
  const average =
    sampleReviews.reduce((sum, r) => sum + r.rating, 0) / sampleReviews.length;

  return (
    <section className="reviews" data-product={productId}>
      <h2 className="reviews-title">
        Reviews <span className="reviews-avg">★ {average.toFixed(1)}</span>
      </h2>
      <ul className="reviews-list">
        {visible.map((r) => (
          <li key={r.name} className="review">
            <strong>{r.name}</strong>
            <span className="review-stars">{"★".repeat(r.rating)}</span>
            <p>{r.text}</p>
          </li>
        ))}
      </ul>
      <button className="reviews-btn" onClick={() => setShowAll(!showAll)}>
        {showAll ? "Show fewer" : "Show all reviews"}
      </button>
    </section>
  );
}