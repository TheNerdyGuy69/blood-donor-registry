import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams, Link } from "react-router-dom";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function EditDonor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    axios.get(`/api/donors/${id}`)
      .then((res) => {
        const d = res.data;
        setForm({
          name: d.name,
          age: d.age,
          bloodGroup: d.bloodGroup,
          city: d.city,
          phone: d.phone,
          lastDonationDate: d.lastDonationDate ? d.lastDonationDate.split("T")[0] : "",
        });
        setFetching(false);
      })
      .catch(() => { setError("Failed to load donor data."); setFetching(false); });
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.put(`/api/donors/${id}`, form);
      navigate("/donors");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update donor.");
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading">Loading donor data...</div>;
  if (!form) return <div className="page-wrapper"><div className="alert alert-error">{error || "Donor not found."}</div></div>;

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: "560px" }}>
        <Link to="/donors" style={{ color: "#6b7280", textDecoration: "none", fontSize: "0.85rem", display: "inline-flex", alignItems: "center", gap: "0.3rem", marginBottom: "1rem" }}>
          ← Back to Donors
        </Link>
        <h1 className="page-title">Edit Donor</h1>
        <p className="page-subtitle">Update donor information</p>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="card">
          <form onSubmit={handleSubmit}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 1rem" }}>
              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Age *</label>
                <input name="age" type="number" value={form.age} onChange={handleChange} min="18" max="65" required />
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
                <input name="city" value={form.city} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" value={form.phone} onChange={handleChange} required />
              </div>

              <div className="form-group" style={{ gridColumn: "1 / -1" }}>
                <label>Last Donation Date</label>
                <input name="lastDonationDate" type="date" value={form.lastDonationDate} onChange={handleChange} max={new Date().toISOString().split("T")[0]} />
              </div>
            </div>

            <div style={{ display: "flex", gap: "0.8rem", marginTop: "0.5rem" }}>
              <button type="submit" className="btn btn-success" disabled={loading}>
                {loading ? "Saving..." : "✅ Save Changes"}
              </button>
              <Link to="/donors" className="btn btn-outline">Cancel</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
