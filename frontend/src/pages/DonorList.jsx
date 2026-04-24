import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BLOOD_GROUPS = ["All", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

export default function DonorList() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [bloodGroup, setBloodGroup] = useState("All");
  const [message, setMessage] = useState({ type: "", text: "" });

  const fetchDonors = () => {
    setLoading(true);
    axios
      .get("/api/donors", { params: { search, bloodGroup } })
      .then((res) => { setDonors(res.data); setLoading(false); })
      .catch(() => { setLoading(false); });
  };

  useEffect(() => { fetchDonors(); }, [search, bloodGroup]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete donor "${name}"? This cannot be undone.`)) return;
    try {
      await axios.delete(`/api/donors/${id}`);
      setMessage({ type: "success", text: `${name} deleted successfully.` });
      fetchDonors();
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch {
      setMessage({ type: "error", text: "Failed to delete donor." });
    }
  };

  const formatDate = (date) => {
    if (!date) return "—";
    return new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="page-wrapper">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 className="page-title">Donor List</h1>
          <p className="page-subtitle">{donors.length} donor{donors.length !== 1 ? "s" : ""} found</p>
        </div>
        <Link to="/donors/add" className="btn btn-primary">+ Add Donor</Link>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`}>{message.text}</div>
      )}

      {/* Search & Filter */}
      <div className="card" style={{ marginBottom: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
        <input
          type="text"
          placeholder="🔍  Search by name, city, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, minWidth: "220px", padding: "0.65rem 1rem", border: "1.5px solid #e5e7eb", borderRadius: "8px", fontFamily: "Sora, sans-serif", fontSize: "0.875rem" }}
        />
        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
          style={{ padding: "0.65rem 1rem", border: "1.5px solid #e5e7eb", borderRadius: "8px", fontFamily: "Sora, sans-serif", fontSize: "0.875rem", background: "white" }}
        >
          {BLOOD_GROUPS.map((bg) => (
            <option key={bg} value={bg}>{bg === "All" ? "All Blood Groups" : bg}</option>
          ))}
        </select>
        {(search || bloodGroup !== "All") && (
          <button className="btn btn-outline" onClick={() => { setSearch(""); setBloodGroup("All"); }}>
            Clear
          </button>
        )}
      </div>

      {loading ? (
        <div className="loading">Loading donors...</div>
      ) : donors.length === 0 ? (
        <div className="empty-state">
          <div className="icon">🩸</div>
          <p>No donors found. Try a different search or add a new donor.</p>
          <br />
          <Link to="/donors/add" className="btn btn-primary">+ Add Donor</Link>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Blood Group</th>
                <th>Age</th>
                <th>City</th>
                <th>Phone</th>
                <th>Last Donated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor, i) => (
                <tr key={donor._id}>
                  <td style={{ color: "#6b7280", fontFamily: "JetBrains Mono, monospace", fontSize: "0.8rem" }}>{i + 1}</td>
                  <td style={{ fontWeight: 600 }}>{donor.name}</td>
                  <td><span className="badge">{donor.bloodGroup}</span></td>
                  <td>{donor.age}</td>
                  <td>{donor.city}</td>
                  <td style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.82rem" }}>{donor.phone}</td>
                  <td style={{ color: "#6b7280" }}>{formatDate(donor.lastDonationDate)}</td>
                  <td>
                    <div style={{ display: "flex", gap: "0.4rem" }}>
                      <Link to={`/donors/edit/${donor._id}`} className="btn btn-outline" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }}>
                        ✏️ Edit
                      </Link>
                      <button className="btn btn-danger" style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }} onClick={() => handleDelete(donor._id, donor.name)}>
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
