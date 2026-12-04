import { notFound } from "next/navigation";
import { products } from "../../data/products";
import Image from "next/image";
import { Suspense } from "react";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}) {
  const product = products.find((p) => p.id === params.id);
  if (!product) {
    return {
      title: "Product not found | ShipYard",
    };
  }
  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "3rem",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <Image
          src={`/${product.image}`} 
          alt={product.name}
          width={600}
          height={600}
          style={{ width: "100%", height: "auto", borderRadius: "12px" }}
          priority 
        />
        <div>
          <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{product.name}</h1>
          <p style={{ fontSize: "1.5rem", color: "#16a34a", fontWeight: "bold", marginBottom: "1rem" }}>
            ${product.price}
          </p>
          <p style={{ fontSize: "1.1rem", color: "#555", lineHeight: "1.6", marginBottom: "1.5rem" }}>
            {product.description}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: "6px",
              fontSize: "1rem",
              cursor: "pointer"
            }}>
              Add to Cart
            </button>
            <button style={{
              padding: "0.75rem 2rem",
              backgroundColor: "#f3f4f6",
              color: "#333",
              border: "1px solid #ddd",
              borderRadius: "6px",
              fontSize: "1rem",
              cursor: "pointer"
            }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews productId={product.id} />
      </Suspense>
    </div>
  );
}

async function Reviews({ productId }: { productId: string }) {
  const ReviewsClient = (await import("./Reviews")).default;
  return <ReviewsClient productId={productId} />;
}