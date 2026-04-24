import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import DonorList from "./pages/DonorList";
import AddDonor from "./pages/AddDonor";
import EditDonor from "./pages/EditDonor";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/donors" element={<DonorList />} />
        <Route path="/donors/add" element={<AddDonor />} />
        <Route path="/donors/edit/:id" element={<EditDonor />} />
      </Routes>
    </Router>
  );
}

export default App;
