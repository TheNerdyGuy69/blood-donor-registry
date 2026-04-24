import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const bgColors = {
  "A+": "#fee2e2", "A-": "#fecaca",
  "B+": "#dbeafe", "B-": "#bfdbfe",
  "AB+": "#d1fae5", "AB-": "#a7f3d0",
  "O+": "#fef3c7", "O-": "#fde68a",
};

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/api/donors/stats")
      .then((res) => { setStats(res.data); setLoading(false); })
      .catch(() => { setError("Failed to load stats"); setLoading(false); });
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="page-wrapper"><div className="alert alert-error">{error}</div></div>;

  const bloodGroupMap = {};
  stats.byBloodGroup.forEach((b) => { bloodGroupMap[b._id] = b.count; });

  return (
    <div className="page-wrapper">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Overview of the blood donor registry</p>

      {/* Total donors card */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <div className="card" style={{ borderLeft: "4px solid #c0392b", display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "2.5rem" }}>🩸</span>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#c0392b" }}>{stats.total}</div>
            <div style={{ color: "#6b7280", fontSize: "0.85rem", fontWeight: 500 }}>Total Donors</div>
          </div>
        </div>
        <div className="card" style={{ borderLeft: "4px solid #10b981", display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "2.5rem" }}>🏙️</span>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#10b981" }}>{stats.byCity.length}</div>
            <div style={{ color: "#6b7280", fontSize: "0.85rem", fontWeight: 500 }}>Cities Covered</div>
          </div>
        </div>
        <div className="card" style={{ borderLeft: "4px solid #f59e0b", display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontSize: "2.5rem" }}>🧬</span>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "#f59e0b" }}>{stats.byBloodGroup.length}</div>
            <div style={{ color: "#6b7280", fontSize: "0.85rem", fontWeight: 500 }}>Blood Groups</div>
          </div>
        </div>
      </div>

      {/* Blood group grid */}
      <div className="card" style={{ marginBottom: "1.5rem" }}>
        <h2 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1.2rem", color: "#1a1a2e" }}>
          Donors by Blood Group
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.8rem" }}>
          {BLOOD_GROUPS.map((bg) => (
            <div
              key={bg}
              style={{
                background: bgColors[bg] || "#f3f4f6",
                borderRadius: "10px",
                padding: "1rem",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "1.4rem", fontWeight: 800, fontFamily: "JetBrains Mono, monospace", color: "#1a1a2e" }}>
                {bg}
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 700, color: "#c0392b", marginTop: "0.3rem" }}>
                {bloodGroupMap[bg] || 0}
              </div>
              <div style={{ fontSize: "0.72rem", color: "#6b7280", marginTop: "0.2rem" }}>donors</div>
            </div>
          ))}
        </div>
      </div>

      {/* Top cities */}
      {stats.byCity.length > 0 && (
        <div className="card" style={{ marginBottom: "1.5rem" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "1rem", color: "#1a1a2e" }}>
            Top Cities
          </h2>
          {stats.byCity.map((c, i) => (
            <div key={c._id} style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "0.7rem" }}>
              <div style={{ width: "24px", height: "24px", background: "#1a1a2e", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 700 }}>
                {i + 1}
              </div>
              <span style={{ flex: 1, fontWeight: 500 }}>{c._id}</span>
              <div style={{ background: "#fee2e2", color: "#c0392b", borderRadius: "20px", padding: "0.15rem 0.7rem", fontSize: "0.8rem", fontWeight: 700 }}>
                {c.count} donors
              </div>
            </div>
          ))}
        </div>
      )}

      <Link to="/donors/add" className="btn btn-primary">
        + Register New Donor
      </Link>
    </div>
  );
}
