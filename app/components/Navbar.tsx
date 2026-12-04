import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: "#1a1a2e",
      color: "white"
    }}>
      <Link href="/" style={{ color: "white", textDecoration: "none", fontSize: "1.5rem", fontWeight: "bold" }}>
        ShipYard
      </Link>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
        <Link href="/products" style={{ color: "white", textDecoration: "none" }}>Products</Link>
      </div>
    </nav>
  );
}