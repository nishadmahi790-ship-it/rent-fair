 import { useEffect, useState } from "react";
import api from "../services/api";

function OwnerDashboard() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await api.get("/properties");
      setProperties(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Owner Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {properties.length === 0 ? (
          <h2>No Properties Added</h2>
        ) : (
          properties.map((property) => (
            <div className="card" key={property._id}>
              <h2>{property.title}</h2>

              <p>{property.description}</p>

              <p>📍 {property.location}</p>

              <p>₹ {property.rent}/month</p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                <button style={{ flex: 1 }}>
                  Mark Filled
                </button>

                <button style={{ flex: 1 }}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard;