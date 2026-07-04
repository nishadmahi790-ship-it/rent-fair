 import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "18px 40px",
      }}
    >
      <h2 style={{ color: "#60a5fa" }}>🏠 Rent Fair</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/properties">Properties</Link>

        <Link to="/add-property">Add Property</Link>

        <Link to="/tenant-profile">Tenant Profile</Link>

        <Link to="/login">Login</Link>
<Link to="/owner-dashboard">Dashboard</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;