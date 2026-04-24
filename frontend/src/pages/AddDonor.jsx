import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const initialForm = {
  name: "", age: "", bloodGroup: "", city: "", phone: "", lastDonationDate: "",
};

export default function AddDonor() {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post("/api/donors", form);
      navigate("/donors");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add donor. Please check all fields.");
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: "560px" }}>
        <Link to="/donors" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", marginBottom: "1rem" }}>
          ← Back to Donors
        </Link>
        <h1 className="page-title">Register Donor</h1>
        <p className="page-subtitle">Add a new blood donor to the registry</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rajesh Kumar" required />
              </div>

              <div className="form-group">
                <label>Age *</label>
                <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="18–65" min="18" max="65" required />
              </div>

              <div className="form-group">
                <label>Blood Group *</label>
                <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} required>
                  <option value="">Select blood group</option>
                  {BLOOD_GROUPS.map((bg) => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>City *</label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="e.g. Pune" required />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="e.g. 9876543210" required />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Last Donation Date (optional)</label>
                <input name="lastDonationDate" type="date" value={form.lastDonationDate} onChange={handleChange} max={new Date().toISOString().split("T")[0]} />
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.5rem" }}>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Saving..." : "🩸 Register Donor"}
              </button>
              <Link to="/donors" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
