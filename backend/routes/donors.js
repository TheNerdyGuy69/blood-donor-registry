const express = require("express");
const router = express.Router();
const Donor = require("../models/Donor");

// GET /api/donors/stats — dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const total = await Donor.countDocuments();
    const byBloodGroup = await Donor.aggregate([
      { $group: { _id: "$bloodGroup", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);
    const byCity = await Donor.aggregate([
      { $group: { _id: "$city", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);
    res.json({ total, byBloodGroup, byCity });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/donors — get all donors (with optional search)
router.get("/", async (req, res) => {
  try {
    const { bloodGroup, search } = req.query;
    let filter = {};

    if (bloodGroup && bloodGroup !== "All") {
      filter.bloodGroup = bloodGroup;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { city: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }

    const donors = await Donor.find(filter).sort({ createdAt: -1 });
    res.json(donors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/donors/:id — get single donor
router.get("/:id", async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);
    if (!donor) return res.status(404).json({ message: "Donor not found" });
    res.json(donor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/donors — create donor
router.post("/", async (req, res) => {
  try {
    const donor = new Donor(req.body);
    const saved = await donor.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/donors/:id — update donor
router.put("/:id", async (req, res) => {
  try {
    const updated = await Donor.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Donor not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/donors/:id — delete donor
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Donor.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Donor not found" });
    res.json({ message: "Donor deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
