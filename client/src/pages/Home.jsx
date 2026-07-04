 import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, #4f46e5, #7c3aed, #9333ea)",
        color: "white",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <div>
        <h1
          style={{
            fontSize: "55px",
            marginBottom: "15px",
          }}
        >
          🏠 Rent Fair
        </h1>

        <h2 style={{ marginBottom: "15px" }}>
          Find Your Perfect Home & Flatmate
        </h2>

        <p
          style={{
            maxWidth: "650px",
            margin: "auto",
            lineHeight: "30px",
            fontSize: "18px",
          }}
        >
          Rent Fair helps students and working professionals discover
          affordable rental properties, trusted flatmates and comfortable
          homes in just a few clicks.
        </p>

        <div style={{ marginTop: "35px" }}>
          <Link to="/properties">
            <button
              style={{
                padding: "12px 30px",
                marginRight: "15px",
                border: "none",
                borderRadius: "8px",
                background: "#fff",
                color: "#4f46e5",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Browse Properties
            </button>
          </Link>

          <Link to="/add-property">
            <button
              style={{
                padding: "12px 30px",
                border: "2px solid white",
                borderRadius: "8px",
                background: "transparent",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Add Property
            </button>
          </Link>
        </div>

        <div
          style={{
            marginTop: "70px",
            display: "flex",
            justifyContent: "center",
            gap: "50px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2>🏘️ 100+</h2>
            <p>Properties</p>
          </div>

          <div>
            <h2>👨‍🎓 500+</h2>
            <p>Students</p>
          </div>

          <div>
            <h2>📍 15+</h2>
            <p>Cities</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;