 import { useEffect, useState } from "react";
import api from "../services/api";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("");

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


  const profile = JSON.parse(
    localStorage.getItem("tenantProfile")
  );

  const calculateScore = (property) => {
    if (!profile) {
      return {
        score: 0,
        message: "Create Tenant Profile",
      };
    }

    let score = 0;

    if (
      property.location.toLowerCase() ===
      profile.location.toLowerCase()
    ) {
      score += 50;
    }

    if (property.rent <= Number(profile.budget)) {
      score += 50;
    }

    let message = "";

    if (score >= 90) {
      message = "Excellent Match";
    } else if (score >= 70) {
      message = "Good Match";
    } else if (score >= 40) {
      message = "Average Match";
    } else {
      message = "Poor Match";
    }

    return {
      score,
      message,
    };
  };

  const filteredProperties = properties.filter((property) => {
    const locationMatch = property.location
      .toLowerCase()
      .includes(search.toLowerCase());

    const budgetMatch =
      budget === "" ||
      property.rent <= Number(budget);

    return locationMatch && budgetMatch;
  });

  return (
    <div className="container">
      <h1 className="page-title">
        Available Properties
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
                <input
          type="text"
          placeholder="Search by Location"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ maxWidth: "250px" }}
        />

        <input
          type="number"
          placeholder="Maximum Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          style={{ maxWidth: "250px" }}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "20px",
        }}
      >
        {filteredProperties.length === 0 ? (
          <h2>No Properties Found</h2>
        ) : (
          filteredProperties.map((property) => {
            const compatibility =
              calculateScore(property);

            return (
              <div
                className="card"
                key={property._id}
              >
                <h2>{property.title}</h2>

                <p
                  style={{
                    marginTop: "10px",
                    lineHeight: "24px",
                  }}
                >
                  {property.description}
                </p>

                <hr
                  style={{
                    margin: "15px 0",
                    opacity: ".3",
                  }}
                />

                <p>
                  📍
                  <strong>
                    {" "}
                    {property.location}
                  </strong>
                </p>

                <p
                  style={{
                    marginTop: "10px",
                    color: "#60a5fa",
                    fontWeight: "bold",
                    fontSize: "20px",
                  }}
                >
                  ₹ {property.rent}/month
                </p>

                <div
                  style={{
                    marginTop: "18px",
                    padding: "12px",
                    background: "#334155",
                    borderRadius: "10px",
                  }}
                >
                  <h4>
                    Compatibility Score
                  </h4>

                  <h2
                    style={{
                      color: "#22c55e",
                    }}
                  >
                    {compatibility.score}%
                  </h2>

                  <p>
                    {compatibility.message}
                  </p>
                </div>

           <button
  style={{
    width: "100%",
    marginTop: "20px",
  }}
  onClick={() => alert("Interest Request Sent Successfully")}
>
  I'm Interested
</button>
                              </div>
            );
          })
        )}
      </div>

      <div
        style={{
          marginTop: "40px",
          textAlign: "center",
          color: "#94a3b8",
        }}
      >
        <p>
          💡 Tip: Create your Tenant Profile first to get a better
          compatibility score.
        </p>
      </div>
    </div>
  );
}

export default Properties;