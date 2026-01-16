import express from "express";
import Candidate from "../models/candidate.models.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

// Get all candidates
router.get("/", async (req, res) => {
  const data = await Candidate.find();
  res.json(data);
});

// Add candidate (admin only)
router.post("/", verifyToken, async (req, res) => {
  if (req.user.role !== "admin")
    return res.json({ success: false, message: "Admin only" });

  const c = await Candidate.create(req.body);
  res.json({ success: true, candidate: c });
});

// DELETE candidate (admin only)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.json({ success: false, message: "Admin only" });

    await Candidate.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Candidate deleted" });
  } catch (error) {
    res.json({ success: false, message: "Server error" });
  }
});

export default router;