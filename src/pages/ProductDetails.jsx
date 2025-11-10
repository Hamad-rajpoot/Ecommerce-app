import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.title}</h1>
      <img src={product.image} alt="" style={{ width: "200px" }} />
      <p style={{ width: "50%" }}>{product.description}</p>
      <h3>Price: ${product.price}</h3>

      <button style={{
        padding: "10px 20px",
        background: "darkgreen",
        color: "white",
        border: "none",
        marginTop: "10px",
        cursor: "pointer"
      }}>
        Add to Cart
      </button>
    </div>
  );
}
