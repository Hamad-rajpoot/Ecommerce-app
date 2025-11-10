import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Data Fetch
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response:", data);
        setProducts(data);
        setLoading(false);
      })
}, []);

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: "20px",
        marginTop: "20px"
      }}>
        {products.map((product) => (
          <div key={product.id} style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "5px"
          }}>
            <img src={product.image} alt={product.title} style={{ height: "150px", objectFit: "contain" }} />
            <h3 style={{ fontSize: "16px", margin: "10px 0" }}>{product.title}</h3>
            <p>💲 {product.price}</p>

            {/* Link to product detail page */}
            <Link to={`/product/${product.id}`}>
              <button style={{
                padding: "8px 12px",
                cursor: "pointer",
                background: "black",
                color: "white",
                border: "none",
                borderRadius: "4px"
              }}>
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
