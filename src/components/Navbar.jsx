import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
      <Link to="/cart" style={{ marginRight: "15px" }}>Cart</Link>
      <Link to="/login">Login</Link>
    </nav>
  );
}
