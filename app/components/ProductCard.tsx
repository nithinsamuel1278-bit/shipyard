// app/components/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 560px) 100vw, 230px"
          priority={priority}
        />
      </div>
      <div className="card-body">
        <span className="card-category">{product.category}</span>
        <h2 className="card-name">{product.name}</h2>
        <p className="card-tagline">{product.tagline}</p>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}