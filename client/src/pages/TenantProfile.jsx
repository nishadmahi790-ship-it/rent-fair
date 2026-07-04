import { useState } from "react";

function TenantProfile() {
  const [profile, setProfile] = useState({
    location: "",
    budget: "",
    moveInDate: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "tenantProfile",
      JSON.stringify(profile)
    );

    alert("Profile Saved Successfully");
  };

  return (
    <div className="form-box">
      <h2 className="page-title">Tenant Profile</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="location"
          placeholder="Preferred Location"
          value={profile.location}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="budget"
          placeholder="Maximum Budget"
          value={profile.budget}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="moveInDate"
          value={profile.moveInDate}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          style={{ width: "100%" }}
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}

export default TenantProfile;