import React from "react";
import { Link, useLocation } from "react-router-dom";

const navStyle = {
  background: "#1a1a2e",
  padding: "0 2rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  height: "62px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const logoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "0.6rem",
  textDecoration: "none",
  color: "white",
  fontWeight: 700,
  fontSize: "1.05rem",
  letterSpacing: "-0.01em",
};

const linkStyle = (active) => ({
  color: active ? "#e74c3c" : "rgba(255,255,255,0.65)",
  textDecoration: "none",
  fontWeight: 500,
  fontSize: "0.875rem",
  padding: "0.4rem 0.8rem",
  borderRadius: "6px",
  transition: "all 0.2s",
  background: active ? "rgba(231,76,60,0.1)" : "transparent",
});

export default function Navbar() {
  const location = useLocation();

  return (
    <nav style={navStyle}>
      <Link to="/" style={logoStyle}>
        <span style={{ fontSize: "1.4rem" }}>🩸</span>
        BloodRegistry
      </Link>
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <Link to="/" style={linkStyle(location.pathname === "/")}>
          Dashboard
        </Link>
        <Link to="/donors" style={linkStyle(location.pathname === "/donors")}>
          Donors
        </Link>
        <Link
          to="/donors/add"
          style={{
            ...linkStyle(false),
            background: "#c0392b",
            color: "white",
            marginLeft: "0.5rem",
          }}
        >
          + Add Donor
        </Link>
      </div>
    </nav>
  );
}
